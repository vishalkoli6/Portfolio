import { useState } from 'react';
import { ArrowRight, Briefcase, User } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-10 md:items-center">
          {/* Left Side: Editorial Typography & CTAs */}
          <div className="md:col-span-7 lg:col-span-6 flex flex-col justify-center">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#344A38]">
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#78866B]" aria-hidden="true" />
                <span>{PROFILE_CONFIG.availability}</span>
              </span>
              <span className="text-[#E8E2D8]" aria-hidden="true">
                /
              </span>
              <span className="text-[#5C5C5C]">{PROFILE_CONFIG.location}</span>
            </div>

            <p className="mb-2 text-sm font-semibold tracking-wide text-[#78866B]">
              Hello, I&apos;m
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-[#242424] leading-[1.04]"
              style={{
                fontSize: 'clamp(3rem, 5.8vw, 4.75rem)',
                textWrap: 'balance',
              }}
            >
              VISHAL
            </h1>

            <p className="mt-4 font-display text-[clamp(0.6rem,2.95vw,0.875rem)] sm:text-xl font-semibold tracking-[-0.02em] sm:tracking-normal whitespace-nowrap sm:whitespace-normal text-[#344A38]">
              Student | Aspiring Developer | Technology Enthusiast
            </p>

            <p className="mt-5 max-w-[58ch] text-base sm:text-[17px] leading-[1.7] text-[#5C5C5C]">
              {PROFILE_CONFIG.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#344A38] px-7 py-3 text-center text-sm font-semibold text-white transition-all duration-150 hover:bg-[#27382A] whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#E8E2D8] bg-white px-7 py-3 text-center text-sm font-semibold text-[#242424] transition-colors duration-150 hover:border-[#78866B] hover:text-[#344A38] whitespace-nowrap shrink-0"
              >
                Let&apos;s Connect
              </a>
            </div>
          </div>

          {/* Right Side: Circular Profile Portrait */}
          <div className="md:col-span-5 lg:col-span-6 flex items-center justify-center md:justify-end">
            <figure className="aspect-square w-[min(86vw,340px)] md:w-[300px] lg:w-[420px] xl:w-[460px] shrink-0 rounded-full border border-[#E8E2D8] bg-white p-2 shadow-[0_20px_50px_-24px_rgba(36,36,36,0.14)]">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#F8F5EF]">
                {!imageFailed && PROFILE_CONFIG.profileImageUrl ? (
                  <img
                    src={PROFILE_CONFIG.profileImageUrl}
                    alt="Portrait of Vishal"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-[50%_35%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F2EDE3] p-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E8E2D8] bg-white text-[#78866B]">
                      <User className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-semibold text-[#242424]">
                      {PROFILE_CONFIG.displayName}
                    </p>
                    <p className="text-xs text-[#5C5C5C]">
                      Profile portrait placeholder
                    </p>
                  </div>
                )}
              </div>
            </figure>
          </div>
        </div>

        {/* Full-Width Key Highlights Strip Below Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-y border-[#E8E2D8] py-6 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#5C5C5C]">Bachelor of Commerce</p>
            <p className="mt-1 font-display text-base font-semibold text-[#242424] tabular-nums">
              DU SOL · 2024–2027
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5C5C5C]">COPA Qualification</p>
            <p className="mt-1 font-display text-base font-semibold text-[#242424] tabular-nums">
              86.67% · Govt. ITI
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5C5C5C]">Computer Engineering</p>
            <p className="mt-1 font-display text-base font-semibold text-[#242424] tabular-nums">
              AI Tools · 2026–2029
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5C5C5C]">Core Focus</p>
            <p className="mt-1 font-display text-base font-semibold text-[#242424]">
              Web &amp; Python Basics
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
