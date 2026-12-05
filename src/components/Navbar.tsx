import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { useTheme } from '../context/ThemeContext';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academic Journey', to: '/academic-journey' },
  { label: 'Experience', to: '/experience' },
  { label: 'Research', to: '/research' },
  { label: 'Projects', to: '/projects' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'CV', to: '/cv' },
];

const COMPACT_DESKTOP_MAIN = PRIMARY_LINKS.slice(0, 5);
const COMPACT_DESKTOP_MORE = PRIMARY_LINKS.slice(5);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen]);

  const isMoreActive = COMPACT_DESKTOP_MORE.some((item) => item.to === location.pathname);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 no-print ${
        scrolled
          ? 'bg-white/95 dark:bg-[#0B1426]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 shadow-[0_4px_24px_-12px_rgba(16,42,86,0.12)]'
          : 'bg-white/95 dark:bg-[#0B1426]/95 backdrop-blur-sm border-b border-slate-200/70 dark:border-slate-800/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="text-sm sm:text-[15px] font-bold tracking-[0.08em] text-[#102A56] dark:text-white hover:text-[#1746A2] dark:hover:text-[#55A8F5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746A2] rounded-sm py-1"
        >
          {PROFILE.brandLogo}
        </Link>

        {/* Wide Desktop Navigation (xl+ shows all 9 nav items cleanly on one line) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-6"
        >
          {PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746A2] rounded-sm ${
                  isActive
                    ? 'text-[#1746A2] dark:text-[#55A8F5] font-semibold'
                    : 'text-[#202B3C] dark:text-slate-200 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#1746A2] dark:bg-[#55A8F5] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Compact Desktop Navigation (lg to xl uses clean dropdown to prevent wrapping) */}
        <nav
          aria-label="Compact Desktop Navigation"
          className="hidden lg:flex xl:hidden items-center gap-5"
        >
          {COMPACT_DESKTOP_MAIN.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1746A2] dark:text-[#55A8F5] font-semibold'
                    : 'text-[#202B3C] dark:text-slate-200 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline-compact"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#1746A2] dark:bg-[#55A8F5] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isMoreActive
                  ? 'text-[#1746A2] dark:text-[#55A8F5] font-semibold'
                  : 'text-[#202B3C] dark:text-slate-200 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
              }`}
            >
              <span>Portfolio</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-full pt-1 w-48 z-50"
                >
                  <div className="bg-white dark:bg-[#13223D] border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg py-1.5">
                    {COMPACT_DESKTOP_MORE.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                          `block px-4 py-2 text-sm transition-colors whitespace-nowrap ${
                            isActive
                              ? 'bg-[#F3F7FD] dark:bg-[#1746A2]/25 text-[#1746A2] dark:text-[#55A8F5] font-semibold'
                              : 'text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Primary Action + Theme Toggle + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200 dark:border-slate-700 text-[#102A56] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#55A8F5]" />
            ) : (
              <Moon className="w-4 h-4 text-[#1746A2]" />
            )}
          </button>

          <Link
            to="/contact"
            className={`hidden lg:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1746A2] ${
              location.pathname === '/contact'
                ? 'bg-[#102A56] dark:bg-[#55A8F5] text-white dark:text-[#0B1426]'
                : 'bg-[#1746A2] text-white hover:bg-[#102A56] dark:hover:bg-[#55A8F5] dark:hover:text-[#0B1426]'
            }`}
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#102A56] dark:text-slate-100 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-white dark:bg-[#0B1426] border-t border-slate-200 dark:border-slate-800 shadow-lg"
          >
            <div className="px-5 py-4 grid grid-cols-2 gap-2">
              {PRIMARY_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F3F7FD] dark:bg-[#1746A2]/25 text-[#1746A2] dark:text-[#55A8F5] font-semibold'
                        : 'text-[#202B3C] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `col-span-2 flex items-center justify-center min-h-[44px] mt-1 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#102A56] dark:bg-[#55A8F5] text-white dark:text-[#0B1426]'
                      : 'bg-[#1746A2] text-white hover:bg-[#102A56]'
                  }`
                }
              >
                Contact Office
              </NavLink>
              <button
                type="button"
                onClick={toggleTheme}
                className="col-span-2 flex items-center justify-center gap-2 min-h-[44px] mt-1 px-4 py-2 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#102A56] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-[#55A8F5]" />
                    <span>Switch to Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#1746A2]" />
                    <span>Switch to Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
