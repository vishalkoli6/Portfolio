import { useState } from 'react';
import { Code2, Layers, ShoppingBag } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  project: ProjectItem;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageUrl && !imgFailed) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.title} preview`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  switch (project.previewType) {
    case 'calculator':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full items-center justify-center bg-gradient-to-tr from-[#0a0a0a] to-[#3a4452] p-4"
        >
          <div className="w-44 rounded-2xl border border-[#717377] bg-transparent p-3 shadow-[0_6px_20px_rgba(113,115,119,0.45)]">
            <div className="mb-2.5 px-1.5 py-1.5 text-right font-serif text-xl font-medium text-white tabular-nums">
              0
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center font-serif text-[10px]">
              {[
                { label: 'AC', type: 'num' },
                { label: 'DEL', type: 'num' },
                { label: '%', type: 'num' },
                { label: '/', type: 'op' },
                { label: '7', type: 'num' },
                { label: '8', type: 'num' },
                { label: '9', type: 'num' },
                { label: '*', type: 'op' },
                { label: '4', type: 'num' },
                { label: '5', type: 'num' },
                { label: '6', type: 'num' },
                { label: '-', type: 'op' },
                { label: '1', type: 'num' },
                { label: '2', type: 'num' },
                { label: '3', type: 'num' },
                { label: '+', type: 'op' },
                { label: '00', type: 'num' },
                { label: '0', type: 'num' },
                { label: '.', type: 'num' },
                { label: '=', type: 'eq' },
              ].map((key) => (
                <span
                  key={key.label}
                  className={`flex h-7 items-center justify-center rounded-lg shadow-[-4px_-4px_8px_rgba(255,255,255,0.08)] ${
                    key.type === 'eq'
                      ? 'bg-[#fb7c14] font-semibold text-white'
                      : key.type === 'op'
                        ? 'text-cyan-300'
                        : 'text-white'
                  }`}
                >
                  {key.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case 'login':
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7eaef] to-[#b5c6e0] p-4"
        >
          <div className="w-full max-w-[186px] rounded-lg bg-white px-4 py-3.5 shadow-[0_12px_28px_-14px_rgba(36,36,36,0.28)]">
            <p className="text-center text-sm font-bold text-[#5851e3]">Login</p>
            <div className="mt-2.5 space-y-1.5">
              <div className="rounded bg-[#a3a3a3]/20 px-2.5 py-1.5 text-[9px] text-[#767676]">
                Username
              </div>
              <div className="rounded bg-[#a3a3a3]/20 px-2.5 py-1.5 text-[9px] text-[#767676]">
                Password
              </div>
            </div>
            <p className="mt-1 text-[8px] text-[#767676]">Forgot Password</p>
            <div className="mt-2 rounded-md bg-[#5851e3] py-1.5 text-center text-[10px] font-bold text-white">
              Login
            </div>
            <div className="mt-2 flex items-center justify-center gap-2">
              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#1877f2] text-[8px] font-bold text-white">
                f
              </span>
              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#1da1f2] text-[8px] font-bold text-white">
                t
              </span>
              <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[8px] font-bold text-[#ea4335]">
                G
              </span>
            </div>
            <p className="mt-1.5 text-center text-[8px] text-[#767676]">
              Not a member?{' '}
              <span className="font-bold text-[#5851e3]">Sign Up</span>
            </p>
          </div>
        </div>
      );

    case 'shopping':
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-[#F2EDE3] p-5"
        >
          <div className="w-full max-w-[250px] overflow-hidden rounded-xl border border-[#E8E2D8] bg-white shadow-[0_14px_30px_-18px_rgba(36,36,36,0.28)]">
            <div className="flex items-center justify-between border-b border-[#E8E2D8] bg-[#F8F5EF]/70 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#78866B]" />
                <span className="font-display text-[11px] font-bold text-[#242424]">
                  Shop UI
                </span>
              </div>
              <ShoppingBag className="h-3.5 w-3.5 text-[#344A38]" />
            </div>
            <div className="p-3">
              <div className="rounded-lg bg-[#344A38] p-2.5 text-white">
                <div className="h-1.5 w-14 rounded bg-[#A3B18A]" />
                <div className="mt-1.5 h-2.5 w-28 rounded bg-white/90" />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="rounded-md border border-[#E8E2D8] p-1.5">
                    <div className="aspect-square rounded bg-[#F2EDE3]" />
                    <div className="mt-1.5 h-1.5 w-9 rounded bg-[#242424]/75" />
                    <div className="mt-1 h-1.5 w-6 rounded bg-[#78866B]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'upcoming':
    default:
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[#F2EDE3] p-6 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E8E2D8] bg-white text-[#344A38] shadow-sm">
            {project.category === 'Other' ? (
              <Layers className="h-5 w-5" />
            ) : (
              <Code2 className="h-5 w-5" />
            )}
          </div>
          <p className="font-display text-sm font-semibold text-[#242424]">
            Next Build in Progress
          </p>
          <p className="max-w-[24ch] text-xs text-[#5C5C5C]">
            Slot ready for upcoming screenshots and live project links
          </p>
        </div>
      );
  }
}
