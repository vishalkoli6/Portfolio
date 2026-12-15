import { BookOpen, Download, FileText, Sun, Target, Zap } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE_CONFIG } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  const hasDirectPdf = Boolean(PROFILE_CONFIG.resumePdfUrl.trim());

  return (
    <section id="about" className="border-y border-[#E8E2D8] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#78866B]">{ABOUT_CONTENT.subheading}</p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
            style={{ textWrap: 'balance' }}
          >
            {ABOUT_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Bio */}
          <div className="lg:col-span-7">
            <div className="max-w-[65ch] space-y-4 text-[15.5px] leading-[1.75] text-[#242424]/90">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-center">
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
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#344A38] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#27382A]"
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

          {/* Personal Highlights — Monochrome Editorial Bento Layout */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-sm font-semibold text-[#5C5C5C]">
              Personal Highlights
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-[12px] sm:gap-3.5">
              {ABOUT_CONTENT.highlights.map((item, idx) => {
                const isFeatured = idx === 0;
                const isBottomWide = idx === 3;
                const cardNumber = `0${idx + 1}`;
                const TraitIcon =
                  idx === 0 ? Zap : idx === 1 ? Target : idx === 2 ? Sun : BookOpen;

                return (
                  <div
                    key={item.title}
                    className={`group relative overflow-hidden rounded-xl sm:rounded-2xl border p-[14px] sm:p-5 transition-all duration-200 ${
                      isFeatured || isBottomWide ? 'sm:col-span-2' : ''
                    } ${
                      isFeatured
                        ? 'border-[#141413] bg-[#141413] text-white shadow-[0_20px_44px_-24px_rgba(20,20,19,0.55)] hover:-translate-y-0.5'
                        : 'border-[#E8E2D8] bg-[#F5F3EE] text-[#141413] hover:-translate-y-0.5 hover:border-[#141413]/35'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`hidden sm:block pointer-events-none absolute -top-2 right-4 select-none font-display text-6xl font-extrabold leading-none tracking-tighter tabular-nums ${
                        isFeatured ? 'text-white/[0.07]' : 'text-[#141413]/[0.05]'
                      }`}
                    >
                      {cardNumber}
                    </span>

                    <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-3">
                      <span
                        className={`flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl border transition-colors duration-200 ${
                          isFeatured
                            ? 'border-white/15 bg-white/10 text-white'
                            : 'border-[#E8E2D8] bg-white text-[#141413] group-hover:border-[#141413]/25'
                        }`}
                      >
                        <TraitIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>

                      <span
                        className={`font-mono text-[11px] font-medium tabular-nums ${
                          isFeatured ? 'text-white/65 sm:text-white/55' : 'text-[#78866B]'
                        }`}
                      >
                        {cardNumber}
                      </span>
                    </div>

                    <div className="relative z-10 mt-2.5 sm:mt-4">
                      <h4
                        className={`font-display text-sm sm:text-base font-bold tracking-tight ${
                          isFeatured ? 'text-white' : 'text-[#141413]'
                        }`}
                      >
                        {item.title}
                      </h4>
                      <p
                        className={`mt-1 sm:mt-1.5 text-xs sm:text-sm leading-snug sm:leading-relaxed ${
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
        </div>
      </div>
    </section>
  );
}
