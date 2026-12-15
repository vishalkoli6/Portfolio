import { MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Code, FileText, Layout, Terminal } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectServiceInquiry: (subject: string) => void;
}

const SERVICE_EASE = [0.16, 1, 0.3, 1] as const;

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'basic-web-dev':
        return Code;
      case 'basic-python':
        return Terminal;
      case 'ms-office':
        return FileText;
      default:
        return Layout;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="border-y border-[#E8E2D8] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#78866B]">Foundational Services</p>
              <h2
                className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                What I Can Help With
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#5C5C5C]">
              Honest, beginner-friendly assistance suited for simple websites, practice scripts, and everyday office documentation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_LIST.map((service, idx) => {
              const Icon = getServiceIcon(service.id);

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0.85, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: SERVICE_EASE }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8E2D8] bg-[#F8F5EF] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#344A38]/75 hover:bg-white hover:shadow-[0_24px_48px_-24px_rgba(52,74,56,0.22)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#344A38] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8E2D8] bg-white text-[#344A38] shadow-xs transition-all duration-200 group-hover:border-[#344A38] group-hover:bg-[#344A38] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-[#E8E2D8] bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#78866B] tabular-nums transition-colors duration-200 group-hover:border-[#344A38]/30 group-hover:text-[#344A38]">
                        {service.number}
                      </span>
                    </div>

                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-[#78866B]">
                      {service.levelNote}
                    </p>

                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#242424] transition-colors duration-200 group-hover:text-[#344A38]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C5C]">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#E8E2D8]/80 pt-3.5 text-xs text-[#374151]">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#78866B] transition-colors duration-200 group-hover:bg-[#344A38]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#E8E2D8] pt-4 text-xs">
                    <span className="font-medium text-[#5C5C5C]">
                      Beginner Friendly
                    </span>

                    <a
                      href="#contact"
                      onClick={() => onSelectServiceInquiry(`Inquiry: ${service.title}`)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e5e7eb] bg-white px-3.5 py-1.5 font-semibold text-[#111827] transition-all duration-200 group-hover:border-[#111827] group-hover:bg-[#111827] group-hover:text-white"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* High-Contrast Forest Green Discussion CTA */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[28px] sm:rounded-full bg-[#344A38] px-7 py-6 text-center text-white sm:flex-row sm:items-center sm:px-9 sm:py-5 sm:text-left">
            <div>
              <p className="text-xs font-medium text-[#D6DFC8]">
                Open for internships, freelance basics &amp; learning collaborations
              </p>
              <p className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                Have a project in mind? Let&apos;s discuss!
              </p>
            </div>
            <a
              href="#contact"
              onClick={() => onSelectServiceInquiry('Project or Collaboration Inquiry')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 self-center sm:self-auto rounded-full bg-[#F8F5EF] px-6 py-2.5 text-sm font-semibold text-[#242424] transition-colors hover:bg-white whitespace-nowrap shrink-0"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4 text-[#344A38]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
