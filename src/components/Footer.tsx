import { PageRoute } from '../types/portfolio';

interface FooterProps {
  displayName: string;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ displayName, onNavigate }: FooterProps) {
  const links: { route: PageRoute; label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'resume', label: 'Resume' },
    { route: 'biodata', label: 'Bio-data' },
    { route: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-light-secondary text-light-on-secondary border-t-4 border-light-primary no-print">
      <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-soft-pink text-center sm:text-left">
          © 2026 {displayName} · Personal Resume &amp; Bio-data Portfolio
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
          {links.map((link) => (
            <button
              key={link.route}
              type="button"
              onClick={() => onNavigate(link.route)}
              className="hover:text-soft-pink-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
