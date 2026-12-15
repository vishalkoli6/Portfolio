import { useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  Braces,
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
import { CarouselDock } from './CarouselDock';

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
        className="group rounded-xl border border-[#E8E2D8] bg-[#F8F5EF] p-4 pb-2.5 sm:p-5 sm:pb-3 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#344A38]/45 hover:shadow-[0_12px_26px_-18px_rgba(36,36,36,0.2)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E8E2D8] pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#344A38] transition-colors duration-200 group-hover:border-[#344A38]/30">
              <CategoryIcon className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="font-display text-base font-bold text-[#242424]">
              {group.category}
            </h3>
          </div>

          <span className="inline-flex items-center rounded-full border border-[#E8E2D8] bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-[#6E7A62] tabular-nums whitespace-nowrap transition-colors duration-200 group-hover:border-[#344A38]/30 group-hover:text-[#344A38]">
            0{index + 1}
          </span>
        </div>

        <ul className="divide-y divide-[#E8E2D8]">
          {group.items.map((skill) => {
            const SkillIcon = getSkillIcon(skill.name);
            const isIntermediate = skill.level === 'Intermediate';
            const isHovered = hoveredSkill === skill.name;
            const fillScale = isIntermediate ? 0.78 : 0.32;

            return (
              <li
                key={skill.name}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="flex items-center justify-between gap-3 py-2.5"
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
                    className={`text-xs sm:min-w-[76px] sm:text-right ${
                      isIntermediate
                        ? 'font-semibold text-[#344A38]'
                        : 'font-medium text-[#706B63]'
                    }`}
                  >
                    {skill.level}
                  </span>

                  <div
                    className="relative h-2 w-14 sm:w-16 overflow-hidden rounded-full border border-[#DDD5C7] bg-[#EAE4D7]"
                    aria-label={`${skill.name} proficiency: ${skill.level}`}
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: fillScale }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.55, ease: SKILL_EASE }}
                      style={{ transformOrigin: 'left center' }}
                      className={`h-full w-full rounded-full will-change-transform ${
                        isIntermediate ? 'bg-[#344A38]' : 'bg-[#9E978A]'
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
                    onClick={() => {
                      setSelectedFilter(option);
                      setActiveSlide(0);
                    }}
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

                <CarouselDock
                  className="mt-5"
                  total={SKILL_GROUPS.length}
                  activeIndex={activeSlide}
                  onPrev={() => scrollToSlide(activeSlide - 1)}
                  onNext={() => scrollToSlide(activeSlide + 1)}
                  onSelect={scrollToSlide}
                  prevLabel="Previous skill category"
                  nextLabel="Next skill category"
                  groupLabel="Skill carousel navigation"
                  getDotLabel={(idx) =>
                    `Show ${SKILL_GROUPS[idx]?.category ?? 'skill'} (${idx + 1} of ${SKILL_GROUPS.length})`
                  }
                />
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
