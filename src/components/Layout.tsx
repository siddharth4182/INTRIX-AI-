import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { navigate, type Route } from '@/lib/router';

export function Navbar({ active }: { active: Route }) {
  const links: { route: Route; label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'designer', label: 'AI Designer' },
    { route: 'styles', label: 'Explore Styles' },
    { route: 'budget', label: 'Budget Planner' },
    { route: 'store', label: 'Furniture' },
    { route: 'assistant', label: 'AI Assistant' },
    { route: 'projects', label: 'My Projects' },
    { route: 'about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-charcoal-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left"
          aria-label="INTRIX AI home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 font-display text-lg font-bold text-charcoal-950">
            IA
          </span>
          <span className="font-display text-sm font-semibold leading-tight sm:text-base">
            INTRIX <span className="text-gradient-gold">AI</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.slice(0, 7).map((link) => (
            <button
              type="button"
              key={link.route}
              onClick={() => navigate(link.route)}
              aria-current={active === link.route ? 'page' : undefined}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                active === link.route
                  ? 'bg-white/10 text-gold-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => navigate('designer')}
          className="btn-gold hidden !px-5 !py-2.5 text-sm sm:inline-flex"
        >
          Start Designing
        </button>

        <div className="lg:hidden">
          <MobileMenu links={links} active={active} />
        </div>
      </div>
    </header>
  );
}

function MobileMenu({
  links,
  active,
}: {
  links: { route: Route; label: string }[];
  active: Route;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="rounded-lg border border-white/10 p-2 text-gray-300"
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && (
        <div className="glass-card absolute right-0 top-12 w-52 p-2 shadow-2xl">
          {links.map((link) => (
            <button
              type="button"
              key={link.route}
              onClick={() => {
                navigate(link.route);
                setOpen(false);
              }}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                active === link.route
                  ? 'bg-white/10 text-gold-400'
                  : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal-900/50">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 font-display text-sm font-bold text-charcoal-950">
              IA
            </span>
            <span className="font-display text-sm font-semibold">
              INTRIX <span className="text-gradient-gold">AI</span>
            </span>
          </div>
          <p className="text-center text-sm text-gray-500">
            One photograph. Fifteen possibilities. Infinite ways to live.
          </p>
          <p className="text-xs text-gray-600">© 2026 INTRIX AI</p>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'} animate-fadeUp`}>
      <p className="section-eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl leading-relaxed text-gray-400 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
