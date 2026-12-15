import {
  Award,
  BookOpen,
  Compass,
  Download,
  FileText,
  GraduationCap,
  Sun,
  Target,
  Zap,
} from 'lucide-react';
import { ABOUT_CONTENT, PROFILE_CONFIG } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenResume: () => void;
}

const BIO_HIGHLIGHTS = [
  'Mangolpuri, Delhi',
  'Bachelor of Commerce',
  'Diploma in Computer Engineering (AI Tools)',
  'web development and programming',
  'MS Office',
];

const CORE_FOCUS_TAGS = [
  'Web Development',
  'Programming',
  'AI Tools',
  'MS Office',
  'Practical Projects',
  'Business',
];

function renderHighlightedParagraph(text: string) {
  const escaped = BIO_HIGHLIGHTS.map((term) =>
    term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(pattern);

  return parts.map((part, i) =>
    BIO_HIGHLIGHTS.includes(part) ? (
      <strong key={i} className="font-normal sm:font-semibold sm:text-[#242424]">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  const hasDirectPdf = Boolean(PROFILE_CONFIG.resumePdfUrl.trim());

  return (
    <section id="about" className="border-y border-[#E8E2D8] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#78866B] sm:inline-flex sm:items-center sm:rounded-full sm:border sm:border-[#E8E2D8] sm:bg-[#F8F5EF] sm:px-3.5 sm:py-1 sm:text-xs sm:text-[#344A38]">
            {ABOUT_CONTENT.subheading}
          </p>
          <h2
            className="mt-2 sm:mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
            style={{ textWrap: 'balance' }}
          >
            {ABOUT_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-12">
          {/* Left Column: Narrative Bio & Resume CTA */}
          <div className="md:col-span-7">
            <div className="max-w-[65ch] space-y-4 text-[15.5px] leading-[1.75] text-[#242424]/90">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{renderHighlightedParagraph(paragraph)}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4 text-center md:text-left">
              {hasDirectPdf ? (
                <a
                  href={PROFILE_CONFIG.resumePdfUrl}
                  download="Vishal_Resume.pdf"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#344A38] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#27382A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#344A38] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#27382A] cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View &amp; Download Resume</span>
                </button>
              )}
              <span className="text-xs text-[#5C5C5C]">
                Updated profile summary ready to view or save as PDF
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-5">
            {/* Mobile Only: Compact 2x2 Personal Highlights Grid */}
            <div className="sm:hidden">
              <h3 className="font-display text-sm font-semibold text-[#5C5C5C]">
                Personal Highlights
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-[12px]">
                {ABOUT_CONTENT.highlights.map((item, idx) => {
                  const isFeatured = idx === 0;
                  const cardNumber = `0${idx + 1}`;
                  const TraitIcon =
                    idx === 0 ? Zap : idx === 1 ? Target : idx === 2 ? Sun : BookOpen;

                  return (
                    <div
                      key={item.title}
                      className={`group relative overflow-hidden rounded-xl border p-[14px] transition-all duration-200 ${
                        isFeatured
                          ? 'border-[#141413] bg-[#141413] text-white shadow-[0_20px_44px_-24px_rgba(20,20,19,0.55)]'
                          : 'border-[#E8E2D8] bg-[#F5F3EE] text-[#141413]'
                      }`}
                    >
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                            isFeatured
                              ? 'border-white/15 bg-white/10 text-white'
                              : 'border-[#E8E2D8] bg-white text-[#141413]'
                          }`}
                        >
                          <TraitIcon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </span>

                        <span
                          className={`font-mono text-[11px] font-medium tabular-nums ${
                            isFeatured ? 'text-white/65' : 'text-[#78866B]'
                          }`}
                        >
                          {cardNumber}
                        </span>
                      </div>

                      <div className="relative z-10 mt-2.5">
                        <h4
                          className={`font-display text-sm font-bold tracking-tight ${
                            isFeatured ? 'text-white' : 'text-[#141413]'
                          }`}
                        >
                          {item.title}
                        </h4>
                        <p
                          className={`mt-1 text-xs leading-snug ${
                            isFeatured ? 'text-white/75' : 'text-[#5C5C5C]'
                          }`}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tablet & Desktop: Compact Stack of 3 Editorial Bento Cards */}
            <div className="hidden sm:flex sm:flex-col sm:gap-4">
              {/* 1. Academic Highlight */}
              <article className="rounded-2xl border border-[#E8E2D8] bg-[#F8F5EF] p-5 transition-colors duration-200 hover:border-[#78866B]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#344A38]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#78866B]">
                      Academic Highlight
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#E8E2D8] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#344A38]">
                    Completed
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-extrabold tracking-tight text-[#242424] tabular-nums">
                    86.67%
                  </span>
                  <span className="text-xs font-medium text-[#78866B]">Marks</span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#5C5C5C]">
                  COPA Course, Government ITI Mangolpuri
                </p>
              </article>

              {/* 2. Dual Track Education */}
              <article className="rounded-2xl border border-[#E8E2D8] bg-[#F8F5EF] p-5 transition-colors duration-200 hover:border-[#78866B]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#344A38]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#78866B]">
                      Dual Track Education
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#78866B]">
                    Pursuing
                  </span>
                </div>

                <div className="mt-3.5 divide-y divide-[#E8E2D8]">
                  <div className="pb-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[#242424]">
                        B.Com (DU SOL)
                      </p>
                      <span className="font-mono text-[11px] text-[#78866B] tabular-nums shrink-0">
                        2024–2027
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5C5C5C]">
                      Delhi University School of Open Learning
                    </p>
                  </div>

                  <div className="pt-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[#242424]">
                        Diploma in Computer Engineering (AI Tools)
                      </p>
                      <span className="font-mono text-[11px] text-[#78866B] tabular-nums shrink-0">
                        2026–2029
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5C5C5C]">
                      Computer Engineering &amp; AI Fundamentals
                    </p>
                  </div>
                </div>
              </article>

              {/* 3. Core Focus */}
              <article className="rounded-2xl border border-[#E8E2D8] bg-[#F8F5EF] p-5 transition-colors duration-200 hover:border-[#78866B]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#344A38]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#78866B]">
                    Core Focus
                  </h3>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {CORE_FOCUS_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E8E2D8] bg-white px-3 py-1 text-xs font-medium text-[#242424] transition-colors duration-150 hover:border-[#344A38] hover:text-[#344A38]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
