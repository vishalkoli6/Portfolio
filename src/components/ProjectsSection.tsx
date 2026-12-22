import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_LIST,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';
import { ProjectModal } from './ProjectModal';
import { CarouselDock } from './CarouselDock';

const SLIDE_EASE = [0.16, 1, 0.3, 1] as const;

function useVisibleCardsCount(): number {
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  });

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    window.addEventListener('resize', updateCount, { passive: true });
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  return visibleCount;
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [categoryDirection, setCategoryDirection] = useState<number>(1);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const prevCategoryIdxRef = useRef<number>(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const visibleCount = useVisibleCardsCount();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') {
      return PROJECTS_LIST;
    }
    return PROJECTS_LIST.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const totalStops = Math.max(1, filteredProjects.length - visibleCount + 1);
  const clampedSlideIndex = Math.min(slideIndex, totalStops - 1);

  const handleSelectCategory = (category: ProjectCategory) => {
    const nextIdx = PROJECT_CATEGORIES.indexOf(category);
    const prevIdx = prevCategoryIdxRef.current;
    setCategoryDirection(nextIdx >= prevIdx ? 1 : -1);
    prevCategoryIdxRef.current = nextIdx;
    setSelectedCategory(category);
    setSlideIndex(0);
  };

  const scrollToStop = (targetIndex: number) => {
    const container = trackRef.current;
    if (!container) return;
    const clamped = ((targetIndex % totalStops) + totalStops) % totalStops;
    const cards = container.firstElementChild?.children;
    const cardEl = cards?.[clamped] as HTMLElement | undefined;
    if (cardEl) {
      container.scrollTo({
        left: cardEl.offsetLeft,
        behavior: 'smooth',
      });
      setSlideIndex(clamped);
    }
  };

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container || container.clientWidth === 0) return;
    const cards = container.firstElementChild?.children;
    if (!cards || cards.length === 0) return;
    let closestIndex = 0;
    let minDistance = Infinity;
    const maxStop = Math.min(cards.length, totalStops);
    for (let i = 0; i < maxStop; i++) {
      const cardEl = cards[i] as HTMLElement;
      const distance = Math.abs(cardEl.offsetLeft - container.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    }
    if (closestIndex !== clampedSlideIndex) {
      setSlideIndex(closestIndex);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="bg-[#F8F5EF] py-14 sm:py-20 overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#78866B]">Selected Practice</p>
              <h2
                className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                Some Things I&apos;ve Built
              </h2>
            </div>

            {/* Interactive Category Filter Pill Capsule */}
            <div
              role="tablist"
              aria-label="Filter projects by technology"
              className="inline-flex w-fit max-w-full self-start lg:self-auto items-center gap-0.5 sm:gap-1 overflow-x-auto rounded-full border border-[#e5e7eb] bg-[#f3f4f6] p-[3px] sm:p-[4px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(category)}
                    className={`rounded-full px-2.5 py-1 sm:px-[13px] sm:py-[5px] text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#111827] text-white'
                        : 'bg-transparent text-[#374151] hover:bg-[#111827] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Smooth Horizontal Sliding Project Track */}
          <div className="mt-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                ref={trackRef}
                onScroll={handleTrackScroll}
                key={selectedCategory}
                initial={{ opacity: 0, x: categoryDirection * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: categoryDirection * -32 }}
                transition={{ duration: 0.28, ease: SLIDE_EASE }}
                className="overflow-x-auto snap-x snap-mandatory scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div className="relative flex gap-6">
                  {filteredProjects.map((project, idx) => (
                    <article
                      key={project.id}
                      className="group flex w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[#E8E2D8] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#344A38] hover:shadow-[0_20px_44px_-24px_rgba(36,36,36,0.18)]"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E8E2D8] text-left focus-visible:outline-none"
                        aria-label={`Open preview for ${project.title}`}
                      >
                        <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                          <ProjectPreview project={project} />
                        </div>
                        <span
                          aria-hidden="true"
                          className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-[#E8E2D8] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#242424] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
                        >
                          <span>Preview</span>
                          <ArrowUpRight className="h-3 w-3 text-[#344A38]" />
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#78866B]">
                              {project.category}
                            </span>
                            <span className="font-mono text-[#5C5C5C] tabular-nums">
                              0{idx + 1}
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-lg font-bold text-[#242424] transition-colors group-hover:text-[#344A38]">
                            {project.title}
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#5C5C5C]">
                            {project.description}
                          </p>

                          {/* Clean unboxed technology tags */}
                          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5C5C5C]">
                            {project.tags.map((tag, index) => (
                              <span key={tag} className="inline-flex items-center gap-2">
                                {index > 0 && <span aria-hidden="true">·</span>}
                                <span>{tag}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E8E2D8] pt-4 text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 text-[#344A38] transition-colors hover:text-[#242424]"
                          >
                            <span>Inspect Project</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          <div className="flex items-center gap-3 text-[#5C5C5C] whitespace-nowrap">
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#344A38] hover:text-[#242424]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Live</span>
                              </a>
                            )}
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-[#242424]"
                              >
                                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>GitHub</span>
                              </a>
                            ) : (
                              !project.demoUrl && (
                                <button
                                  type="button"
                                  onClick={() => setActiveProject(project)}
                                  className="hover:text-[#242424]"
                                >
                                  Links Pending
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <CarouselDock
              className="mt-7"
              total={totalStops}
              activeIndex={clampedSlideIndex}
              onPrev={() => scrollToStop(clampedSlideIndex - 1)}
              onNext={() => scrollToStop(clampedSlideIndex + 1)}
              onSelect={scrollToStop}
              prevLabel="Previous project slide"
              nextLabel="Next project slide"
              groupLabel="Projects carousel navigation"
              getDotLabel={(idx) => `Show project slide ${idx + 1} of ${totalStops}`}
            />
          </div>
        </div>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </section>
    </MotionConfig>
  );
}
