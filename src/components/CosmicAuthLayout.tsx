import { ReactNode } from 'react';
import { PageRoute } from '../types/portfolio';

interface CosmicAuthLayoutProps {
  mode: 'login' | 'register';
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

export function CosmicAuthLayout({ mode, onNavigate, children }: CosmicAuthLayoutProps) {
  const isLogin = mode === 'login';

  return (
    <div className="relative flex-1 flex items-center justify-center bg-[linear-gradient(135deg,#fff5f8_0%,#ffecf1_50%,#f2f2f4_100%)] py-6 px-3 sm:py-10 sm:px-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden lg:block absolute -top-24 -right-24 w-96 h-96 rounded-full bg-light-primary/10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-light-secondary/10 pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1160px] rounded-2xl overflow-hidden bg-light-surface shadow-[0_24px_64px_-20px_rgba(101,0,79,0.18)] border border-soft-pink-border grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[620px]">
        {/* Left Visual Panel using Uploaded Photo */}
        <aside className="lg:col-span-7 relative overflow-hidden bg-[#f9a6ba] min-h-[280px] sm:min-h-[340px] lg:min-h-full flex flex-col justify-between p-6 sm:p-10">
          <img
            src="./assets/aistudio/image_1575e3f5.png"
            alt="Smiling woman working on a laptop against a pink studio background"
            className="absolute inset-0 w-full h-full object-cover object-[center_22%] pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(101,0,79,0.18)_0%,rgba(165,0,101,0.06)_48%,rgba(101,0,79,0.82)_100%)] pointer-events-none"
          />

          {/* Top Left Brand Wordmark */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/88 backdrop-blur-sm shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="w-7 h-7 rounded-md bg-light-primary text-white font-headline text-xs font-extrabold inline-flex items-center justify-center">
                CV
              </span>
              <span className="font-headline text-base font-extrabold tracking-tight text-light-on-surface">
                Portfolio<span className="text-light-primary">Portal</span>
              </span>
            </button>
          </div>

          {/* Bottom Left Bold Headline */}
          <div className="relative z-10 flex flex-col gap-2 pt-20 lg:pt-0">
            <p className="font-headline text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold uppercase leading-[1.08] tracking-wide text-white max-w-[14ch] drop-shadow-sm">
              {isLogin ? 'YOUR FUTURE STARTS HERE' : 'CREATE YOUR SPACE'}
            </p>
            <span className="text-xs font-medium tracking-wide text-soft-pink">
              Personal Resume &amp; Bio-data Workspace
            </span>
          </div>
        </aside>

        {/* Right Light Form Panel */}
        <section className="lg:col-span-5 bg-light-surface text-light-on-surface p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
          {/* Top-right mode switcher */}
          <div className="flex items-center justify-end gap-2.5 text-xs font-semibold">
            <span className="text-light-on-surface-variant">
              {isLogin ? 'New User?' : 'Already have an account?'}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(isLogin ? 'register' : 'login')}
              className="text-light-primary uppercase tracking-wider hover:text-light-secondary transition-colors cursor-pointer"
            >
              {isLogin ? 'SIGN UP' : 'SIGN IN'}
            </button>
          </div>

          {/* Main form content */}
          <div className="flex flex-col gap-5 my-auto">{children}</div>

          {/* Subtle panel footer */}
          <div className="flex items-center justify-between gap-2 text-[11px] text-light-on-surface-variant pt-2 border-t border-light-outline-variant">
            <span>Secure local session</span>
            <span className="uppercase tracking-wide">© 2026 Portfolio Portal</span>
          </div>
        </section>
      </div>
    </div>
  );
}
