import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  developerProfile,
  experiences,
  projects,
  techStackCategories,
} from '../data/portfolioData';

type NavHref = '#experience' | '#projects' | '#tech-stack' | '#contact';

interface NavTab {
  label: string;
  href: NavHref;
  summary: string;
  items: {title: string; meta: string}[];
}

const navTabs: NavTab[] = [
  {
    label: 'Experience',
    href: '#experience',
    summary: '3 years building scalable React.js, Next.js, and full-stack web applications.',
    items: experiences.map((exp) => ({
      title: `${exp.role} · ${exp.company}`,
      meta: exp.period,
    })),
  },
  {
    label: 'Projects',
    href: '#projects',
    summary: 'Live client platforms: YenoPay, Jeevan Amruttam, Apna Tea & offline RBAC consoles.',
    items: projects.map((proj) => ({
      title: proj.title,
      meta: `${proj.category} · ${proj.metrics.uptime}`,
    })),
  },
  {
    label: 'Tech Stack',
    href: '#tech-stack',
    summary: 'React.js, Next.js, TypeScript, Redux Toolkit, Supabase, IndexedDB & VPS hosting.',
    items: techStackCategories.map((cat) => ({
      title: cat.domain,
      meta: cat.tools.map((t) => t.name).join(' · '),
    })),
  },
  {
    label: 'Contact',
    href: '#contact',
    summary: developerProfile.availability,
    items: [
      {title: developerProfile.email, meta: 'Direct Email'},
      {title: developerProfile.phone, meta: 'Phone'},
      {title: developerProfile.location, meta: 'Location'},
    ],
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<NavHref | null>(null);
  const [activeHref, setActiveHref] = useState<NavHref>('#experience');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHoveredHref(null);
        if (mobileOpen) {
          setMobileOpen(false);
          document.getElementById('mobile-nav-toggle')?.focus();
        }

      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollToSection = (href: NavHref) => {
    setMobileOpen(false);
    setHoveredHref(null);
    setActiveHref(href);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const hoveredTab = navTabs.find((t) => t.href === hoveredHref) ?? null;

  return (
    <header className="sticky top-0 z-40 bg-clay/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-3 px-3 py-2 sm:px-6">
        <a
          href="#top"
          aria-label="Masum Reza — Back to top"
          onClick={(e) => {
            e.preventDefault();
            setHoveredHref(null);
            setMobileOpen(false);
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          className="flex items-center shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid"
        >
          <img
            src="/assets/MR_Logo-selection__4__fc4e93fc.png"
            alt="MR Logo"
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain sm:h-9"
          />
        </a>

        <button
          id="mobile-nav-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="min-h-11 rounded-lg px-3 text-sm font-semibold text-bone hover:text-acid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid md:hidden"
        >
          {mobileOpen ? 'Close menu' : 'Menu'}
        </button>

        <div
          id="primary-navigation"
          className={`relative w-full md:ml-auto md:block md:w-auto ${mobileOpen ? 'block' : 'hidden'}`}
          onMouseLeave={() => setHoveredHref(null)}
        >
          <nav className="grid gap-1 py-2 md:flex md:justify-end md:gap-3 md:py-0" aria-label="Primary Navigation">
            {navTabs.map((tab) => {
              const isHovered = hoveredHref === tab.href;
              const isActive = activeHref === tab.href;

              return (
                <a
                  key={tab.href}
                  href={tab.href}
                  onMouseEnter={() => setHoveredHref(tab.href)}
                  onFocus={() => setHoveredHref(tab.href)}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(tab.href);
                  }}
                  className={`relative flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid md:min-h-0 md:shrink-0 md:whitespace-nowrap md:px-3.5 md:py-2 ${
                    isHovered || isActive ? 'text-bone' : 'text-bone/75 hover:text-bone'
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-bg"
                      transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                      className="absolute inset-0 rounded-lg bg-acid/25 ring-1 ring-acid/40"
                    />
                  )}
                  {(isHovered || (!hoveredHref && isActive)) && (
                    <motion.span
                      layoutId="nav-hover-underline"
                      transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                      className="absolute bottom-1 left-3 h-[2px] w-5 rounded-full bg-acid md:inset-x-3.5 md:w-auto"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </a>
              );
            })}
          </nav>

          <AnimatePresence>
            {hoveredTab && (
              <motion.div
                key={hoveredTab.href}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: 4}}
                transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                className="absolute top-full right-0 z-50 hidden w-[380px] pt-2.5 md:block"
              >
                <div className="rounded-2xl border border-acid-hover/40 bg-clay-panel p-5 shadow-2xl">
                  <div className="flex items-center justify-between gap-2 border-b border-bone/10 pb-3">
                    <span className="font-display text-sm font-bold text-acid">
                      {hoveredTab.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSection(hoveredTab.href)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-bone/80 transition-colors hover:text-acid cursor-pointer"
                    >
                      Jump to section
                    </button>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-bone/75">
                    {hoveredTab.summary}
                  </p>

                  <div className="mt-3.5 space-y-2">
                    {hoveredTab.items.map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => scrollToSection(hoveredTab.href)}
                        className="flex w-full items-baseline justify-between gap-3 rounded-lg border border-bone/5 bg-clay-raised px-3 py-2 text-left transition-colors duration-150 hover:border-acid-hover/50 hover:bg-clay-raised cursor-pointer"
                      >
                        <span className="truncate text-xs font-semibold text-bone">
                          {item.title}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-acid-soft">
                          {item.meta}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
