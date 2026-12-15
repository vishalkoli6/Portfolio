import { ArrowUp, Github, Instagram, Linkedin } from 'lucide-react';
import { CONTACT_INFO, PROFILE_CONFIG } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Goals', href: '#goals' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E8E2D8] bg-[#F8F5EF] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-[#242424]">
              {PROFILE_CONFIG.displayName}
            </p>
            <p className="mt-1 text-sm text-[#5C5C5C]">
              Designed &amp; Built by Vishal
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5C5C5C] transition-colors hover:text-[#242424]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vishal on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#242424] transition-colors hover:border-[#78866B] hover:text-[#344A38]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vishal on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#242424] transition-colors hover:border-[#78866B] hover:text-[#344A38]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vishal on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#242424] transition-colors hover:border-[#78866B] hover:text-[#344A38]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E8E2D8] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#5C5C5C] tabular-nums">
            &copy; {currentYear} Vishal. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E8E2D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#242424] transition-colors hover:border-[#78866B] hover:text-[#344A38]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
