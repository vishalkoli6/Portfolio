import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2 } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_LIST,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';
import { ProjectModal } from './ProjectModal';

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
  const touchStartXRef = useRef<number | null>(null);
  const visibleCount = useVisibleCardsCount();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') {
      return PROJECTS_LIST;
    }
    return PROJECTS_LIST.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const maxSlideIndex = Math.max(0, filteredProjects.length - visibleCount);
  const clampedSlideIndex = Math.min(slideIndex, maxSlideIndex);

  const handleSelectCategory = (category: ProjectCategory) => {
    const nextIdx = PROJECT_CATEGORIES.indexOf(category);
    const prevIdx = prevCategoryIdxRef.current;
    setCategoryDirection(nextIdx >= prevIdx ? 1 : -1);
    prevCategoryIdxRef.current = nextIdx;
    setSelectedCategory(category);
    setSlideIndex(0);
  };

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxSlideIndex : prev - 1));
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev >= maxSlideIndex ? 0 : prev + 1));
  };

  const totalStops = maxSlideIndex + 1;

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
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#e5e7eb] bg-[#f3f4f6] p-[4px]"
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
                    className={`rounded-full px-[14px] py-[6px] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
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
                key={selectedCategory}
                initial={{ opacity: 0, x: categoryDirection * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: categoryDirection * -32 }}
                transition={{ duration: 0.28, ease: SLIDE_EASE }}
                className="overflow-hidden py-1"
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartXRef.current === null || totalStops <= 1) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                  const delta = touchStartXRef.current - endX;
                  touchStartXRef.current = null;
                  if (Math.abs(delta) > 40) {
                    if (delta > 0) handleNextSlide();
                    else handlePrevSlide();
                  }
                }}
              >
                <div
                  style={{
                    transform: `translateX(calc(-${clampedSlideIndex} * (100% + 1.5rem) / ${visibleCount}))`,
                    transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="flex gap-6 will-change-transform"
                >
                  {filteredProjects.map((project, idx) => (
                    <article
                      key={project.id}
                      style={{
                        flex: `0 0 calc((100% - ${(visibleCount - 1) * 1.5}rem) / ${visibleCount})`,
                      }}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#E8E2D8] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#344A38] hover:shadow-[0_20px_44px_-24px_rgba(36,36,36,0.18)]"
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

                          <div className="flex items-center gap-3 text-[#5C5C5C]">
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
                              <button
                                type="button"
                                onClick={() => setActiveProject(project)}
                                className="hover:text-[#242424]"
                              >
                                Links Pending
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Navigation Controls & Progress Indicators */}
            {totalStops > 1 && (
              <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E8E2D8] pt-5">
                <div
                  className="flex items-center gap-2"
                  role="group"
                  aria-label="Project slide indicators"
                >
                  {Array.from({ length: totalStops }).map((_, idx) => {
                    const isActive = idx === clampedSlideIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Show project slide ${idx + 1} of ${totalStops}`}
                        aria-current={isActive ? 'true' : undefined}
                        className="flex min-h-[32px] items-center px-1 py-2"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-200 ${
                            isActive ? 'w-7 bg-[#344A38]' : 'w-2.5 bg-[#E8E2D8] hover:bg-[#78866B]'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 font-mono text-xs text-[#5C5C5C] tabular-nums">
                    {clampedSlideIndex + 1} / {totalStops}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous project slide"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#242424] transition-colors hover:border-[#344A38] hover:bg-[#344A38] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next project slide"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#242424] transition-colors hover:border-[#344A38] hover:bg-[#344A38] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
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
