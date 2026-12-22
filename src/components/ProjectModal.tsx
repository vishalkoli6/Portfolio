import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { CONTACT_INFO, ProjectItem } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#242424]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E8E2D8] bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#78866B]">{project.category}</p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#242424]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8E2D8] bg-[#F8F5EF] text-[#242424] transition-colors hover:border-[#78866B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E8E2D8]">
          <ProjectPreview project={project} />
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-[#242424]/90">
          {project.description}
        </p>

        <div className="mt-5">
          <h4 className="font-display text-sm font-semibold text-[#242424]">
            Key Learning Highlights
          </h4>
          <ul className="mt-2.5 space-y-2 text-sm text-[#5C5C5C]">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#78866B]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C5C5C]">
          <span className="text-[#242424]">Stack:</span>
          {project.tags.map((tag, index) => (
            <span key={tag} className="inline-flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">·</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E2D8] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#344A38] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#27382A]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>
            ) : (
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E8E2D8] bg-[#F8F5EF] px-4 py-2 text-sm font-medium text-[#242424] transition-colors hover:border-[#78866B]"
              >
                <Github className="h-4 w-4 text-[#344A38]" aria-hidden="true" />
                <span>GitHub Profile (Repo Pending)</span>
              </a>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E8E2D8] bg-white px-4 py-2 text-sm font-semibold text-[#242424] transition-colors hover:border-[#78866B]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            ) : (
              <span className="text-xs text-[#5C5C5C]">
                {project.githubUrl
                  ? 'Live demo not published yet'
                  : 'Live demo & screenshot link placeholder'}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#5C5C5C] hover:text-[#242424]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
