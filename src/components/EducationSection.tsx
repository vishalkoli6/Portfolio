import { useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Award, CheckCircle2, Clock, Cpu, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

const TIMELINE_EASE = [0.16, 1, 0.3, 1] as const;

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Chronological progression from 2024 -> 2025 -> 2026
  const timelineItems = [...EDUCATION_LIST].reverse();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const getIcon = (id: string) => {
    if (id === 'copa-iti') return Award;
    if (id === 'diploma-ai') return Cpu;
    return GraduationCap;
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="education" className="bg-[#F8F5EF] py-12 sm:py-16 overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#78866B]">Academic Background</p>
              <h2
                className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Education
              </h2>
            </div>

            <p className="font-mono text-xs text-[#5C5C5C] tabular-nums whitespace-nowrap">
              2024 — 2029 Progression
            </p>
          </div>

          {/* Vertical Timeline Container */}
          <div ref={timelineRef} className="relative mt-8">
            {/* Background Spine Track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-5 w-[2px] -translate-x-1/2 bg-[#E8E2D8] md:left-1/2"
            />

            {/* Scroll-Animated Active Spine Line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothProgress, transformOrigin: 'top center' }}
              className="absolute top-2 bottom-2 left-5 w-[2px] -translate-x-1/2 bg-[#344A38] md:left-1/2 will-change-transform"
            />

            <ol className="relative space-y-6 md:space-y-8">
              {timelineItems.map((edu, index) => {
                const Icon = getIcon(edu.id);
                const isCompleted = edu.status === 'Completed';
                const isLeftDesktop = index % 2 === 0;
                const isFocused = activeId === edu.id;

                return (
                  <motion.li
                    key={edu.id}
                    initial={{ opacity: 0.75, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: TIMELINE_EASE,
                    }}
                    onMouseEnter={() => setActiveId(edu.id)}
                    onMouseLeave={() => setActiveId(null)}
                    className="relative pl-14 md:grid md:grid-cols-2 md:items-center md:gap-8 md:pl-0"
                  >
                    {/* Timeline Node Button on Spine */}
                    <motion.button
                      type="button"
                      onClick={() =>
                        setActiveId((prev) => (prev === edu.id ? null : edu.id))
                      }
                      aria-label={`Highlight ${edu.degree}`}
                      initial={{ scale: 0.85 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.06 + 0.04,
                        ease: TIMELINE_EASE,
                      }}
                      className={`absolute top-5 left-5 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border transition-colors duration-200 md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
                        isFocused || isCompleted
                          ? 'border-[#344A38] bg-[#344A38] text-white shadow-sm'
                          : 'border-[#78866B] bg-white text-[#344A38] hover:border-[#344A38]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </motion.button>

                    {/* Desktop Opposite Year / Milestone Marker */}
                    <div
                      className={`hidden md:flex flex-col ${
                        isLeftDesktop
                          ? 'md:col-start-2 md:items-start md:pl-3 text-left'
                          : 'md:col-start-1 md:row-start-1 md:items-end md:pr-3 text-right'
                      }`}
                    >
                      <span className="font-mono text-xl font-bold tracking-tight text-[#344A38] tabular-nums whitespace-nowrap">
                        {edu.duration}
                      </span>
                      <span className="mt-0.5 text-xs font-medium text-[#5C5C5C] whitespace-nowrap">
                        Step 0{index + 1} · {edu.status}
                      </span>
                    </div>

                    {/* Education Card */}
                    <article
                      className={`rounded-xl border bg-white p-5 transition-all duration-200 ${
                        isLeftDesktop
                          ? 'md:col-start-1 md:row-start-1 md:mr-3'
                          : 'md:col-start-2 md:ml-3'
                      } ${
                        isFocused
                          ? 'border-[#344A38] -translate-y-0.5 shadow-[0_14px_34px_-22px_rgba(36,36,36,0.22)]'
                          : 'border-[#E8E2D8] hover:-translate-y-0.5 hover:border-[#78866B]'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-3 md:hidden">
                        <span className="font-mono text-xs font-semibold text-[#344A38] tabular-nums">
                          {edu.duration}
                        </span>
                        <span className="font-mono text-xs text-[#78866B] tabular-nums">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-[#242424]">
                        {edu.degree}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#5C5C5C]">
                        {edu.institution}
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C5C]">
                        {edu.details}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E2D8] pt-3 text-xs">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            isCompleted ? 'text-[#344A38]' : 'text-[#78866B]'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{edu.status}</span>
                        </span>

                        {edu.achievement && (
                          <span className="font-mono font-semibold text-[#242424] tabular-nums">
                            {edu.achievement}
                          </span>
                        )}
                      </div>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
