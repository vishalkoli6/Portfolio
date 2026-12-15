import { useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  Braces,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Monitor,
  Palette,
  Presentation,
  Table2,
  Terminal,
} from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';

const SKILL_EASE = [0.16, 1, 0.3, 1] as const;

export function SkillsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const filterOptions = ['All', ...SKILL_GROUPS.map((g) => g.category)];

  const scrollToSlide = (targetIndex: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const total = SKILL_GROUPS.length;
    const clamped = ((targetIndex % total) + total) % total;
    const slideEl = container.children[clamped] as HTMLElement | undefined;
    if (slideEl) {
      container.scrollTo({
        left: slideEl.offsetLeft,
        behavior: 'smooth',
      });
      setActiveSlide(clamped);
    }
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container || container.clientWidth === 0) return;
    const children = Array.from(container.children) as HTMLElement[];
    let closestIndex = 0;
    let minDistance = Infinity;
    for (let i = 0; i < children.length; i++) {
      const distance = Math.abs(children[i].offsetLeft - container.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    }
    if (closestIndex !== activeSlide) {
      setActiveSlide(closestIndex);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Web Development':
        return Code2;
      case 'Programming':
        return Terminal;
      case 'Productivity Tools':
        return FileSpreadsheet;
      default:
        return Monitor;
    }
  };

  const getSkillIcon = (skillName: string) => {
    switch (skillName) {
      case 'HTML':
        return FileCode2;
      case 'CSS':
        return Palette;
      case 'JavaScript':
        return Braces;
      case 'Python':
        return Terminal;
      case 'MS Word':
        return FileText;
      case 'MS Excel':
        return Table2;
      case 'MS PowerPoint':
        return Presentation;
      default:
        return Cpu;
    }
  };

  const renderGroupCard = (group: SkillGroup, index: number) => {
    const CategoryIcon = getCategoryIcon(group.category);

    return (
      <motion.article
        key={group.category}
        initial={{ opacity: 0.85, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.32, delay: index * 0.05, ease: SKILL_EASE }}
        className="rounded-xl border border-[#E8E2D8] bg-[#F8F5EF] p-4 sm:p-5 transition-colors duration-200 hover:border-[#78866B]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E8E2D8] pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#344A38]">
              <CategoryIcon className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="font-display text-base font-bold text-[#242424]">
              {group.category}
            </h3>
          </div>

          <span className="font-mono text-xs font-medium text-[#78866B] tabular-nums whitespace-nowrap">
            0{index + 1}
          </span>
        </div>

        <ul className="mt-1 divide-y divide-[#E8E2D8]">
          {group.items.map((skill) => {
            const SkillIcon = getSkillIcon(skill.name);
            const isIntermediate = skill.level === 'Intermediate';
            const isHovered = hoveredSkill === skill.name;
            const fillScale = isIntermediate ? 0.68 : 0.36;

            return (
              <li
                key={skill.name}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="flex items-center justify-between gap-3 py-2.5 last:pb-0.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                      isHovered
                        ? 'border-[#344A38] bg-[#344A38] text-white'
                        : 'border-[#E8E2D8] bg-white text-[#344A38]'
                    }`}
                  >
                    <SkillIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  <span className="truncate font-display text-sm font-semibold text-[#242424]">
                    {skill.name}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span
                    className={`text-xs font-semibold ${
                      isIntermediate ? 'text-[#344A38]' : 'text-[#78866B]'
                    }`}
                  >
                    {skill.level}
                  </span>

                  <div
                    className="relative h-1.5 w-14 overflow-hidden rounded-sm bg-[#E8E2D8]"
                    aria-label={`${skill.name} proficiency: ${skill.level}`}
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: fillScale }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.55, ease: SKILL_EASE }}
                      style={{ transformOrigin: 'left center' }}
                      className={`h-full w-full will-change-transform ${
                        isIntermediate ? 'bg-[#344A38]' : 'bg-[#78866B]'
                      }`}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </motion.article>
    );
  };

  const visibleGroups =
    selectedFilter === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === selectedFilter);

  const leftColumnGroups = visibleGroups.slice(0, 2);
  const rightColumnGroups = visibleGroups.slice(2);

  return (
    <MotionConfig reducedMotion="user">
      <section id="skills" className="border-y border-[#E8E2D8] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#78866B]">Capabilities</p>
              <h2
                className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242424]"
                style={{ textWrap: 'balance' }}
              >
                My Technical Skills
              </h2>
            </div>

            {/* Interactive Skill Group Filter */}
            <div
              role="tablist"
              aria-label="Filter skill categories"
              className="inline-flex w-fit max-w-full self-start lg:self-auto items-center gap-0.5 sm:gap-1 overflow-x-auto rounded-full border border-[#e5e7eb] bg-[#f3f4f6] p-[3px] sm:p-[4px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filterOptions.map((option) => {
                const isActive = selectedFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedFilter(option)}
                    className={`rounded-full px-2.5 py-1 sm:px-[13px] sm:py-[5px] text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
                      isActive
                        ? 'bg-[#111827] text-white'
                        : 'bg-transparent text-[#374151] hover:bg-[#111827] hover:text-white'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedFilter === 'All' ? (
            <>
              {/* Mobile & Smaller Screens: Manual CSS Scroll-Snap Horizontal Carousel */}
              <div className="mt-6 md:hidden">
                <div
                  ref={carouselRef}
                  onScroll={handleCarouselScroll}
                  role="region"
                  aria-label="Technical skills carousel"
                  className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {SKILL_GROUPS.map((group, idx) => (
                    <div
                      key={group.category}
                      className="w-full shrink-0 snap-center snap-always"
                    >
                      {renderGroupCard(group, idx)}
                    </div>
                  ))}
                </div>

                {/* Manual Carousel Navigation Controls */}
                <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E8E2D8] pt-3.5">
                  <div
                    className="flex items-center gap-1.5"
                    role="group"
                    aria-label="Skill card pagination"
                  >
                    {SKILL_GROUPS.map((group, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={group.category}
                          type="button"
                          onClick={() => scrollToSlide(idx)}
                          aria-label={`Show ${group.category} skills (${idx + 1} of ${SKILL_GROUPS.length})`}
                          aria-current={isActive ? 'true' : undefined}
                          className="flex min-h-[32px] items-center px-1 py-2 cursor-pointer"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-200 ${
                              isActive
                                ? 'w-6 bg-[#111827]'
                                : 'w-2 bg-[#E8E2D8] hover:bg-[#78866B]'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-1.5 font-mono text-xs text-[#5C5C5C] tabular-nums">
                      {activeSlide + 1} / {SKILL_GROUPS.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeSlide - 1)}
                      aria-label="Previous skill category"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f3f4f6] text-[#374151] transition-colors duration-200 hover:border-[#111827] hover:bg-[#111827] hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeSlide + 1)}
                      aria-label="Next skill category"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f3f4f6] text-[#374151] transition-colors duration-200 hover:border-[#111827] hover:bg-[#111827] hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Desktop: Balanced Compact Two-Column Grid */}
              <div className="mt-6 hidden grid-cols-2 items-start gap-4 md:grid">
                <div className="space-y-4">
                  {leftColumnGroups.map((group, idx) => renderGroupCard(group, idx))}
                </div>
                <div className="space-y-4">
                  {rightColumnGroups.map((group, idx) =>
                    renderGroupCard(group, idx + 2)
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="mt-6 max-w-2xl">
              {visibleGroups.map((group) =>
                renderGroupCard(
                  group,
                  SKILL_GROUPS.findIndex((g) => g.category === group.category)
                )
              )}
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}
