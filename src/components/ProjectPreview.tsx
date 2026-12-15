import { useState } from 'react';
import { Code2, Layers, ShoppingBag } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  project: ProjectItem;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageUrl && !imgFailed) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.title} preview`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  switch (project.previewType) {
    case 'calculator':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full items-center justify-center bg-[#F2EDE3] p-5"
        >
          <div className="w-48 rounded-xl border border-[#E8E2D8] bg-white p-3.5 shadow-[0_14px_30px_-18px_rgba(36,36,36,0.28)]">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E8E2D8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#E8E2D8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#E8E2D8]" />
              </div>
              <span className="font-mono text-[9px] text-[#78866B]">CALC</span>
            </div>
            <div className="rounded-lg border border-[#E8E2D8]/80 bg-[#F8F5EF] px-2.5 py-2 text-right font-mono text-sm font-semibold text-[#242424] tabular-nums">
              248 + 52
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center font-mono text-[11px] font-medium">
              {['7', '8', '9', '/', '4', '5', '6', '×', '1', '2', '3', '-'].map((key) => (
                <span
                  key={key}
                  className={`rounded-md py-1.5 ${
                    ['/', '×', '-'].includes(key)
                      ? 'bg-[#EAE4D8] font-semibold text-[#344A38]'
                      : 'bg-[#F8F5EF] text-[#242424]'
                  }`}
                >
                  {key}
                </span>
              ))}
              <span className="rounded-md bg-[#F8F5EF] py-1.5 text-[#242424]">0</span>
              <span className="rounded-md bg-[#F8F5EF] py-1.5 text-[#242424]">.</span>
              <span className="col-span-2 rounded-md bg-[#344A38] py-1.5 font-semibold text-white">
                =
              </span>
            </div>
          </div>
        </div>
      );

    case 'shopping':
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-[#F2EDE3] p-5"
        >
          <div className="w-full max-w-[250px] overflow-hidden rounded-xl border border-[#E8E2D8] bg-white shadow-[0_14px_30px_-18px_rgba(36,36,36,0.28)]">
            <div className="flex items-center justify-between border-b border-[#E8E2D8] bg-[#F8F5EF]/70 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#78866B]" />
                <span className="font-display text-[11px] font-bold text-[#242424]">
                  Shop UI
                </span>
              </div>
              <ShoppingBag className="h-3.5 w-3.5 text-[#344A38]" />
            </div>
            <div className="p-3">
              <div className="rounded-lg bg-[#344A38] p-2.5 text-white">
                <div className="h-1.5 w-14 rounded bg-[#A3B18A]" />
                <div className="mt-1.5 h-2.5 w-28 rounded bg-white/90" />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="rounded-md border border-[#E8E2D8] p-1.5">
                    <div className="aspect-square rounded bg-[#F2EDE3]" />
                    <div className="mt-1.5 h-1.5 w-9 rounded bg-[#242424]/75" />
                    <div className="mt-1 h-1.5 w-6 rounded bg-[#78866B]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'guessing':
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-[#242424] p-5"
        >
          <div className="w-full max-w-[250px] overflow-hidden rounded-xl border border-white/12 bg-[#171717] shadow-lg">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <span className="font-mono text-[10px] text-[#9BB08D]">guess_game.py</span>
            </div>
            <div className="p-3.5 font-mono text-[11px] leading-relaxed text-[#F8F5EF]">
              <p className="text-[#E8E2D8]/80">Guess a number (1-100): 42</p>
              <p className="text-[#D4C8B8]">Hint: Try a higher number</p>
              <p className="mt-1.5 text-[#E8E2D8]/80">Guess a number (1-100): 68</p>
              <p className="mt-1.5 font-semibold text-[#9BB08D]">Correct in 2 tries.</p>
            </div>
          </div>
        </div>
      );

    case 'atm':
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-[#242424] p-5"
        >
          <div className="w-full max-w-[250px] overflow-hidden rounded-xl border border-white/12 bg-[#171717] shadow-lg">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <span className="font-mono text-[10px] text-[#9BB08D]">atm_system.py</span>
            </div>
            <div className="p-3.5 font-mono text-[11px] leading-relaxed text-[#F8F5EF]">
              <div className="space-y-1 text-[#E8E2D8]/85">
                <p>1. Check Balance</p>
                <p>2. Deposit Amount</p>
                <p>3. Withdraw Amount</p>
              </div>
              <div className="mt-2.5 border-t border-white/10 pt-2 font-semibold text-[#9BB08D] tabular-nums">
                Balance: INR 5,000.00
              </div>
            </div>
          </div>
        </div>
      );

    case 'dice':
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-[#F2EDE3] p-5"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-3.5">
              {/* Die 1 (showing 3) */}
              <div className="grid h-14 w-14 -rotate-3 grid-cols-3 grid-rows-3 place-items-center rounded-xl border border-[#E8E2D8] bg-white p-2 shadow-[0_10px_22px_-12px_rgba(36,36,36,0.3)]">
                <span className="h-2 w-2 rounded-full bg-[#242424]" />
                <span />
                <span />
                <span />
                <span className="h-2 w-2 rounded-full bg-[#242424]" />
                <span />
                <span />
                <span />
                <span className="h-2 w-2 rounded-full bg-[#242424]" />
              </div>
              {/* Die 2 (showing 5) */}
              <div className="grid h-14 w-14 rotate-3 grid-cols-3 grid-rows-3 place-items-center rounded-xl border border-[#344A38]/25 bg-[#344A38] p-2 shadow-[0_10px_22px_-12px_rgba(36,36,36,0.35)]">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span />
                <span className="h-2 w-2 rounded-full bg-white" />
                <span />
                <span className="h-2 w-2 rounded-full bg-white" />
                <span />
                <span className="h-2 w-2 rounded-full bg-white" />
                <span />
                <span className="h-2 w-2 rounded-full bg-white" />
              </div>
            </div>
            <span className="font-mono text-[11px] font-medium text-[#5C5C5C]">
              Roll Again (y/n)
            </span>
          </div>
        </div>
      );

    case 'upcoming':
    default:
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[#F2EDE3] p-6 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E8E2D8] bg-white text-[#344A38] shadow-sm">
            {project.category === 'Other' ? (
              <Layers className="h-5 w-5" />
            ) : (
              <Code2 className="h-5 w-5" />
            )}
          </div>
          <p className="font-display text-sm font-semibold text-[#242424]">
            Next Build in Progress
          </p>
          <p className="max-w-[24ch] text-xs text-[#5C5C5C]">
            Slot ready for upcoming screenshots and live project links
          </p>
        </div>
      );
  }
}
