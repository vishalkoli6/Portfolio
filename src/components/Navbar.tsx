import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const PRIMARY_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Goals', href: '#goals' },
];

const MOBILE_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Career Goals', href: '#goals' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollMarker = window.scrollY + 120;
      let currentActive = '';

      for (const link of PRIMARY_NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el instanceof HTMLElement) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollMarker >= top && scrollMarker < top + height) {
            currentActive = link.href;
            break;
          }
        }
      }

      setActiveHref(currentActive);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#E8E2D8]'
          : 'bg-[#F8F5EF] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-[22px] font-bold tracking-tight text-[#242424] whitespace-nowrap shrink-0"
        >
          VISHAL
        </a>

        {/* Zone 2: Unified capsule containing the 5 navigation items */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-[#e5e7eb] bg-[#f3f4f6] p-[4px]"
        >
          {PRIMARY_NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-[14px] py-[6px] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#111827] text-[#ffffff]'
                    : 'bg-transparent text-[#374151] hover:bg-[#111827] hover:text-[#ffffff]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#344A38] px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#27382A] whitespace-nowrap shrink-0"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#E8E2D8] bg-white text-[#242424] transition-colors hover:border-[#78866B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden border-b border-[#E8E2D8] bg-[#FFFFFF] transition-all duration-200 ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col px-5 py-4">
          {MOBILE_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center border-b border-[#E8E2D8]/60 text-base font-medium text-[#242424] last:border-b-0 hover:text-[#344A38]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
