import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import zlib from 'zlib';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'messages.json');

interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface StoredInquiry extends ContactPayload {
  id: string;
  receivedAt: string;
}

// Simple in-memory rate limit: max 5 requests per 10 minutes per IP
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function validateContactInput(body: unknown): {
  valid: boolean;
  error?: string;
  data?: ContactPayload;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Invalid request body.' };
  }

  const raw = body as Record<string, unknown>;
  const fullName = typeof raw.fullName === 'string' ? raw.fullName.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const subject = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 120) {
    return { valid: false, error: 'Please enter your full name (2–120 characters).' };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email) || email.length > 180) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (subject.length < 2 || subject.length > 160) {
    return { valid: false, error: 'Please provide a clear subject (2–160 characters).' };
  }

  if (message.length < 10 || message.length > 2500) {
    return { valid: false, error: 'Please write a message between 10 and 2500 characters.' };
  }

  return {
    valid: true,
    data: { fullName, email, subject, message },
  };
}

async function saveInquiry(entry: StoredInquiry): Promise<void> {
  // Enforce path confinement before writing
  if (!MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path.');
  }

  await fs.mkdir(DATA_DIR, { recursive: true });

  let existing: StoredInquiry[] = [];
  try {
    const content = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed: unknown = JSON.parse(content);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  // Keep most recent 200 entries to prevent unbounded file growth
  const updated = [entry, ...existing].slice(0, 200);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(updated, null, 2), 'utf8');
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes or email directly.',
      });
      return;
    }

    const validation = validateContactInput(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        error: validation.error || 'Please check your form details.',
      });
      return;
    }

    const inquiry: StoredInquiry = {
      id: crypto.randomUUID(),
      ...validation.data,
      receivedAt: new Date().toISOString(),
    };

    try {
      await saveInquiry(inquiry);
      res.status(201).json({
        ok: true,
        id: inquiry.id,
        receivedAt: inquiry.receivedAt,
        message: 'Your inquiry has been received and saved.',
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'Unable to record your message right now. Please reach out via email directly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const computeCrc32 = (buf: Buffer): number => {
      let crc = 0xffffffff;
      for (let i = 0; i < buf.length; i++) {
        crc ^= buf[i];
        for (let bit = 0; bit < 8; bit++) {
          crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
        }
      }
      return (crc ^ 0xffffffff) >>> 0;
    };

    const collectProjectFiles = async (dir: string, relBase = ''): Promise<string[]> => {
      const excludedRootDirs = new Set([
        'node_modules',
        'dist',
        'build',
        'data',
        '.git',
        'coverage',
      ]);
      const entries = await fs.readdir(dir, { withFileTypes: true });
      entries.sort((a, b) => a.name.localeCompare(b.name));
      const files: string[] = [];

      for (const entry of entries) {
        if (entry.name.startsWith('.env') && entry.name !== '.env.example') continue;
        if (entry.name === '.DS_Store' || entry.name.endsWith('.log')) continue;

        const fullPath = path.resolve(dir, entry.name);
        if (!fullPath.startsWith(__dirname + path.sep)) continue;

        const relPath = relBase ? `${relBase}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
          if (!relBase && excludedRootDirs.has(entry.name)) continue;
          if (entry.name === '.git') continue;
          files.push(...(await collectProjectFiles(fullPath, relPath)));
        } else if (entry.isFile()) {
          files.push(relPath);
        }
      }
      return files;
    };

    const buildProjectZipBuffer = async (): Promise<Buffer> => {
      const filePaths = await collectProjectFiles(__dirname);
      const localParts: Buffer[] = [];
      const centralParts: Buffer[] = [];
      let offset = 0;

      for (const relPath of filePaths) {
        const fullPath = path.resolve(__dirname, relPath);
        if (!fullPath.startsWith(__dirname + path.sep)) continue;

        const rawData = await fs.readFile(fullPath);
        const compressedData = zlib.deflateRawSync(rawData);
        const crc = computeCrc32(rawData);
        const nameBuf = Buffer.from(relPath, 'utf8');

        const localHeader = Buffer.alloc(30);
        localHeader.writeUInt32LE(0x04034b50, 0);
        localHeader.writeUInt16LE(20, 4);
        localHeader.writeUInt16LE(0x0800, 6);
        localHeader.writeUInt16LE(8, 8);
        localHeader.writeUInt16LE(0, 10);
        localHeader.writeUInt16LE(0, 12);
        localHeader.writeUInt32LE(crc, 14);
        localHeader.writeUInt32LE(compressedData.length, 18);
        localHeader.writeUInt32LE(rawData.length, 22);
        localHeader.writeUInt16LE(nameBuf.length, 26);
        localHeader.writeUInt16LE(0, 28);

        localParts.push(localHeader, nameBuf, compressedData);

        const centralHeader = Buffer.alloc(46);
        centralHeader.writeUInt32LE(0x02014b50, 0);
        centralHeader.writeUInt16LE(20, 4);
        centralHeader.writeUInt16LE(20, 6);
        centralHeader.writeUInt16LE(0x0800, 8);
        centralHeader.writeUInt16LE(8, 10);
        centralHeader.writeUInt16LE(0, 12);
        centralHeader.writeUInt16LE(0, 14);
        centralHeader.writeUInt32LE(crc, 16);
        centralHeader.writeUInt32LE(compressedData.length, 20);
        centralHeader.writeUInt32LE(rawData.length, 24);
        centralHeader.writeUInt16LE(nameBuf.length, 28);
        centralHeader.writeUInt16LE(0, 30);
        centralHeader.writeUInt16LE(0, 32);
        centralHeader.writeUInt16LE(0, 34);
        centralHeader.writeUInt16LE(0, 36);
        centralHeader.writeUInt32LE(0, 38);
        centralHeader.writeUInt32LE(offset, 42);

        centralParts.push(centralHeader, nameBuf);
        offset += localHeader.length + nameBuf.length + compressedData.length;
      }

      const centralDir = Buffer.concat(centralParts);
      const endRecord = Buffer.alloc(22);
      endRecord.writeUInt32LE(0x06054b50, 0);
      endRecord.writeUInt16LE(0, 4);
      endRecord.writeUInt16LE(0, 6);
      endRecord.writeUInt16LE(filePaths.length, 8);
      endRecord.writeUInt16LE(filePaths.length, 10);
      endRecord.writeUInt32LE(centralDir.length, 12);
      endRecord.writeUInt32LE(offset, 16);
      endRecord.writeUInt16LE(0, 20);

      return Buffer.concat([...localParts, centralDir, endRecord]);
    };

    app.get('/api/download-zip', async (_req, res) => {
      try {
        const zipBuffer = await buildProjectZipBuffer();
        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Disposition', 'attachment; filename="Portfolio_Vishal.zip"');
        res.setHeader('Content-Length', String(zipBuffer.length));
        res.send(zipBuffer);
      } catch {
        res.status(500).send('Unable to generate ZIP archive.');
      }
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
