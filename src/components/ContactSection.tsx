import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_FORM_CONFIG, CONTACT_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'mailto_ready' | 'error'>('idle');
  const [serverFeedback, setServerFeedback] = useState('');
  const [lastSubmittedMailto, setLastSubmittedMailto] = useState('');
  const [lastFormattedCopy, setLastFormattedCopy] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
    }
  }, [prefilledSubject]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (trimmedSubject.length < 2) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please write at least 10 characters in your message.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');
    setServerFeedback('');
    setCopied(false);

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      payload.subject
    )}&body=${encodeURIComponent(
      `From: ${payload.fullName} (${payload.email})\n\n${payload.message}`
    )}`;

    const formattedCopy = `To: ${CONTACT_INFO.email}\nSubject: ${payload.subject}\nFrom: ${payload.fullName} (${payload.email})\n\n${payload.message}`;

    const endpoint = CONTACT_FORM_CONFIG.endpoint.trim();

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          setLastSubmittedMailto(mailtoHref);
          setLastFormattedCopy(formattedCopy);
          setStatus('success');
          setServerFeedback('Thank you! Your message has been sent.');
          setFullName('');
          setEmail('');
          setSubject('');
          setMessage('');
          setErrors({});
          return;
        }
      } catch {
        // Fall through to email handoff below if external endpoint is unreachable
      }
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        // Static hosting (e.g. GitHub Pages) has no /api/contact backend
        setLastSubmittedMailto(mailtoHref);
        setLastFormattedCopy(formattedCopy);
        setStatus('mailto_ready');
        setServerFeedback(
          'Your message is ready to send via your email app, or copy it to paste directly.'
        );
        return;
      }

      const data: { ok?: boolean; error?: string; message?: string } =
        await response.json();

      if (!response.ok || !data.ok) {
        if (response.status === 404 || response.status === 405) {
          setLastSubmittedMailto(mailtoHref);
          setLastFormattedCopy(formattedCopy);
          setStatus('mailto_ready');
          setServerFeedback(
            'Your message is ready to send via your email app, or copy it to paste directly.'
          );
          return;
        }
        setStatus('error');
        setServerFeedback(
          data.error ||
            'Unable to record your message right now. Please email directly.'
        );
        return;
      }

      setLastSubmittedMailto(mailtoHref);
      setLastFormattedCopy(formattedCopy);
      setStatus('success');
      setServerFeedback(
        'Your inquiry has been saved on the portfolio server. You can also send a direct email copy below if urgent.'
      );
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setErrors({});
    } catch {
      setLastSubmittedMailto(mailtoHref);
      setLastFormattedCopy(formattedCopy);
      setStatus('mailto_ready');
      setServerFeedback(
        'Your message is ready to send via your email app, or copy it to paste directly.'
      );
    }
  };

  const handleCopyMessage = async () => {
    if (!lastFormattedCopy) return;
    try {
      await navigator.clipboard.writeText(lastFormattedCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      value: CONTACT_INFO.phoneDisplay,
      href: CONTACT_INFO.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: 'Instagram',
      value: CONTACT_INFO.instagramHandle,
      href: CONTACT_INFO.instagramUrl,
      icon: Instagram,
      external: true,
    },
    {
      label: 'GitHub',
      value: `github.com/${CONTACT_INFO.githubHandle}`,
      href: CONTACT_INFO.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: CONTACT_INFO.linkedinLabel,
      href: CONTACT_INFO.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="border-t border-[#E8E2D8] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#78866B]">Get in Touch</p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C5C5C]">
            I&apos;m always open to learning opportunities, internships, collaborations, and interesting projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E8E2D8] bg-[#F8F5EF] p-6">
              <h3 className="font-display text-base font-bold text-[#242424]">
                Direct Channels
              </h3>
              <p className="mt-1 text-sm text-[#5C5C5C]">
                Click any link below to reach out directly.
              </p>

              <ul className="mt-5 divide-y divide-[#E8E2D8]">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="group flex min-h-[52px] items-center justify-between gap-3 py-3 transition-colors hover:text-[#344A38]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#344A38] transition-colors group-hover:border-[#78866B]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#5C5C5C]">
                              {item.label}
                            </p>
                            <p className="truncate text-sm font-semibold text-[#242424] group-hover:text-[#344A38]">
                              {item.value}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#5C5C5C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#344A38]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#E8E2D8] bg-[#F8F5EF] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-medium text-[#242424]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 w-full rounded-lg border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#777777] focus:border-[#344A38] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#242424]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-lg border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#777777] focus:border-[#344A38] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#242424]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity, collaboration, or question"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full rounded-lg border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#777777] focus:border-[#344A38] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#242424]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#777777] focus:border-[#344A38] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                    {errors.message}
                  </p>
                )}
              </div>

              {(status === 'success' || status === 'mailto_ready') && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-[#78866B] bg-white p-4 text-sm text-[#242424]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#344A38]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-[#344A38]">
                        {status === 'success' ? 'Message Recorded' : 'Ready to Send via Email'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C5C5C]">
                        {serverFeedback}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {lastSubmittedMailto && (
                          <a
                            href={lastSubmittedMailto}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#344A38] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#27382A]"
                          >
                            <span>Open Email App</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {lastFormattedCopy && (
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#E8E2D8] bg-[#F8F5EF] px-3 py-1.5 text-xs font-semibold text-[#242424] transition-colors hover:border-[#78866B]"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#344A38]" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-[#5C5C5C]" aria-hidden="true" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-[#9F2D20]/40 bg-white p-4 text-sm text-[#9F2D20]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p className="text-xs font-medium leading-relaxed">{serverFeedback}</p>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#344A38] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#27382A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <span className="text-xs text-[#5C5C5C]">
                  Or email directly at{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-medium text-[#344A38] underline underline-offset-2"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
