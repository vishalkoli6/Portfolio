import { MotionConfig, motion } from 'motion/react';
import { ArrowRight, Compass, TrendingUp } from 'lucide-react';
import { CAREER_GOALS } from '../data/portfolioData';

const GOALS_EASE = [0.16, 1, 0.3, 1] as const;

export function CareerGoalsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="goals" className="bg-[#F8F5EF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#78866B]">Future Direction</p>
              <h2
                className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Where I&apos;m Heading
              </h2>
            </div>

            <p className="text-xs font-medium text-[#5C5C5C]">
              Steady daily growth toward technical mastery &amp; entrepreneurship
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Short-Term Goals: Crisp White Editorial Card */}
            <motion.div
              initial={{ opacity: 0.85, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, ease: GOALS_EASE }}
              className="flex flex-col justify-between rounded-xl border border-[#E8E2D8] bg-white p-6 sm:p-8 shadow-[0_16px_38px_-26px_rgba(36,36,36,0.16)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#E8E2D8] pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E8E2D8] bg-[#F8F5EF] text-[#344A38]">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#242424]">
                        Short-Term Goals
                      </h3>
                      <p className="text-xs text-[#5C5C5C]">
                        Immediate learning &amp; internship focus
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-semibold text-[#78866B] tabular-nums">
                    01–05
                  </span>
                </div>

                <ol className="mt-2 divide-y divide-[#E8E2D8]">
                  {CAREER_GOALS.shortTerm.map((goal, idx) => (
                    <li
                      key={goal}
                      className="group flex items-center justify-between gap-4 py-3.5 transition-transform duration-150 hover:translate-x-1"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#78866B] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-[#242424]">
                          {goal}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#78866B] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>

            {/* Long-Term Goals: Rich Deep Forest Green Editorial Card */}
            <motion.div
              initial={{ opacity: 0.85, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.08, ease: GOALS_EASE }}
              className="flex flex-col justify-between rounded-xl border border-[#344A38] bg-[#344A38] p-6 sm:p-8 text-white shadow-[0_18px_42px_-24px_rgba(36,36,36,0.35)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[#F8F5EF]">
                      <TrendingUp className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        Long-Term Goals
                      </h3>
                      <p className="text-xs text-[#D6DFC8]">
                        Career growth &amp; entrepreneurship vision
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-semibold text-[#D6DFC8] tabular-nums">
                    01–04
                  </span>
                </div>

                <ol className="mt-2 divide-y divide-white/15">
                  {CAREER_GOALS.longTerm.map((goal, idx) => (
                    <li
                      key={goal}
                      className="group flex items-center justify-between gap-4 py-3.5 transition-transform duration-150 hover:translate-x-1"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#D6DFC8] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-[#F8F5EF]">
                          {goal}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#D6DFC8] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4 text-xs text-[#D6DFC8]">
                Combining B.Com business fundamentals with Computer Engineering &amp; AI Tools
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
