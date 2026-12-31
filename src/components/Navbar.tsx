import { useState } from 'react';
import { LayoutGrid, LogOut, Menu, X } from 'lucide-react';
import { ActiveSession, PageRoute } from '../types/portfolio';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  displayName: string;
  session: ActiveSession | null;
  onSignOut: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'resume', label: 'Resume' },
  { route: 'biodata', label: 'Bio-data' },
  { route: 'contact', label: 'Contact' },
];

export function Navbar({
  currentRoute,
  onNavigate,
  displayName,
  session,
  onSignOut,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-primary border-b border-light-secondary/40 shadow-[0_2px_14px_-4px_rgba(101,0,79,0.28)] no-print">
      <div className="max-w-[1200px] mx-auto px-6 h-18 flex items-center justify-between gap-8 bg-light-primary">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-headline text-lg font-extrabold tracking-tight text-white hover:text-soft-pink-accent transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
        >
          {displayName}
        </button>

        {/* Zone 2: 4 single-line text nav links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`nav-link after:!bg-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'is-active text-white' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Frame Selection button & primary auth action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('frames')}
            aria-current={currentRoute === 'frames' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              currentRoute === 'frames'
                ? 'bg-white text-light-primary border border-white'
                : 'bg-white/15 text-white border border-white/35 hover:bg-white/25'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Frame Selection</span>
          </button>

          {session ? (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white border border-white/35 text-xs font-semibold hover:bg-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={`Signed in as ${session.email}`}
            >
              <span>{session.firstName} · Sign Out</span>
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('login')}
              className={`inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                currentRoute === 'login' || currentRoute === 'register'
                  ? 'bg-light-secondary text-white border border-white/25'
                  : 'bg-white text-light-primary hover:bg-soft-pink'
              }`}
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`py-2.5 px-3 rounded-md text-left text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary-container text-light-primary'
                      : 'text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('frames')}
              className={`py-2.5 px-3 rounded-md text-left text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
                currentRoute === 'frames'
                  ? 'bg-light-primary-container text-light-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>Frame Selection</span>
            </button>
            <div className="pt-2 mt-1 border-t border-light-outline-variant">
              {session ? (
                <button
                  type="button"
                  onClick={() => {
                    onSignOut();
                    setMobileOpen(false);
                  }}
                  className="w-full py-2.5 px-3 rounded-md text-left text-sm font-semibold text-light-primary hover:bg-light-primary-container transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Sign Out ({session.firstName})</span>
                  <LogOut className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleNav('login')}
                    className="flex-1 py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold text-center cursor-pointer"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('register')}
                    className="flex-1 py-2.5 px-4 rounded-full border border-light-primary text-light-primary text-sm font-semibold text-center cursor-pointer"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
