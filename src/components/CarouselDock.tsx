import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CarouselDockProps {
  total: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  prevLabel: string;
  nextLabel: string;
  groupLabel: string;
  getDotLabel?: (index: number) => string;
  className?: string;
}

const DOCK_EASE = [0.16, 1, 0.3, 1] as const;

export function CarouselDock({
  total,
  activeIndex,
  onPrev,
  onNext,
  onSelect,
  prevLabel,
  nextLabel,
  groupLabel,
  getDotLabel,
  className = '',
}: CarouselDockProps) {
  if (total <= 1) return null;

  const paddedCurrent = String(activeIndex + 1).padStart(2, '0');
  const paddedTotal = String(total).padStart(2, '0');

  return (
    <div className={`flex justify-center ${className}`}>
      <div
        role="group"
        aria-label={groupLabel}
        className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-[#E8E2D8] bg-[#FAF8F4]/95 p-1.5 backdrop-blur-sm shadow-[0_14px_32px_-16px_rgba(36,36,36,0.2)]"
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label={prevLabel}
          className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E2D8] bg-white text-[#242424] transition-colors duration-200 hover:border-[#344A38] hover:bg-[#344A38] hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <span className="h-4 w-px shrink-0 bg-[#E8E2D8]" aria-hidden="true" />

        <div className="flex items-center gap-2 px-1">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }).map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelect(idx)}
                  aria-label={
                    getDotLabel
                      ? getDotLabel(idx)
                      : `Go to slide ${idx + 1} of ${total}`
                  }
                  aria-current={isActive ? 'true' : undefined}
                  className="flex min-h-[28px] items-center px-0.5 py-1.5 cursor-pointer"
                >
                  <motion.span
                    initial={false}
                    animate={{ width: isActive ? 24 : 8 }}
                    transition={{ duration: 0.28, ease: DOCK_EASE }}
                    className={`block h-1.5 rounded-full transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#344A38]'
                        : 'bg-[#CFCAC0] hover:bg-[#9CA3AF]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="pl-1 font-mono text-xs font-semibold tabular-nums whitespace-nowrap">
            <span className="text-[#242424]">{paddedCurrent}</span>
            <span className="text-[#78866B]"> / {paddedTotal}</span>
          </span>
        </div>

        <span className="h-4 w-px shrink-0 bg-[#E8E2D8]" aria-hidden="true" />

        <button
          type="button"
          onClick={onNext}
          aria-label={nextLabel}
          className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E2D8] bg-white text-[#242424] transition-colors duration-200 hover:border-[#344A38] hover:bg-[#344A38] hover:text-white cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
