import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CAREER_GOALS,
  CONTACT_INFO,
  EDUCATION_LIST,
  PROFILE_CONFIG,
  PROJECTS_LIST,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#242424]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E8E2D8] bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E2D8] pb-4">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-lg font-bold text-[#242424]"
            >
              Resume Summary — {PROFILE_CONFIG.displayName}
            </h3>
            <p className="text-xs text-[#5C5C5C]">
              Print or choose &ldquo;Save as PDF&rdquo; from your browser print dialog
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#344A38] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27382A]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Save as PDF / Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2D8] bg-[#F8F5EF] text-[#242424] hover:border-[#78866B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div id="printable-resume" className="mt-6 space-y-6 text-sm text-[#242424]">
          <header className="border-b border-[#E8E2D8] pb-4">
            <h1 className="font-display text-2xl font-bold text-[#242424]">
              {PROFILE_CONFIG.displayName}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#344A38]">
              {PROFILE_CONFIG.tagline}
            </p>
            <p className="mt-2 text-xs text-[#5C5C5C]">
              {PROFILE_CONFIG.location} · {CONTACT_INFO.email} · {CONTACT_INFO.phoneDisplay}
            </p>
          </header>

          <section>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#78866B]">
              Education
            </h2>
            <div className="mt-2.5 space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#242424]">{edu.degree}</p>
                    <p className="text-xs text-[#5C5C5C]">
                      {edu.institution}
                      {edu.achievement ? ` · ${edu.achievement}` : ''}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-[#5C5C5C] tabular-nums">
                    {edu.duration} · {edu.status}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#78866B]">
              Technical Skills
            </h2>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category}>
                  <p className="font-semibold text-[#242424]">{group.category}</p>
                  <p className="text-xs text-[#5C5C5C]">
                    {group.items.map((item) => `${item.name} (${item.level})`).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#78866B]">
              Practice Projects
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#5C5C5C]">
              {PROJECTS_LIST.filter((p) => !p.isUpcoming).map((project) => (
                <li key={project.id}>
                  <span className="font-semibold text-[#242424]">{project.title}:</span>{' '}
                  {project.description}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#78866B]">
              Career Objective
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#5C5C5C]">
              Seeking an entry-level internship to apply foundational HTML, CSS, JavaScript, Python, and MS Office skills while gaining practical industry experience. Short-term focus: {CAREER_GOALS.shortTerm.slice(0, 3).join(' ')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
