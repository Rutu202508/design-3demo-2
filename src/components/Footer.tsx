import { Link } from 'react-router-dom';
import { Mail, Linkedin, ArrowUpRight, MapPin, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { useTheme } from '../context/ThemeContext';

const QUICK_LINKS_COL_1 = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academic Journey', to: '/academic-journey' },
  { label: 'Experience', to: '/experience' },
  { label: 'Research', to: '/research' },
];

const QUICK_LINKS_COL_2 = [
  { label: 'Projects', to: '/projects' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Official CV', to: '/cv' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { theme, toggleTheme } = useTheme();

  return (
    <footer className="bg-[#102A56] dark:bg-[#070E1C] text-white border-t border-[#1746A2]/40 dark:border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Identity Column */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#55A8F5]">
              {PROFILE.brandLogo}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-white tracking-tight">
              {PROFILE.name}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed max-w-md">
              {PROFILE.designation}
              <br />
              {PROFILE.institution}
            </p>
            <p className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed max-w-md pt-1">
              <MapPin className="w-4 h-4 text-[#55A8F5] shrink-0 mt-0.5" />
              <span>{PROFILE.officeAddress}</span>
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-300 mb-4">
              Quick Navigation
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              <ul className="space-y-2.5">
                {QUICK_LINKS_COL_1.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-200 hover:text-[#55A8F5] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {QUICK_LINKS_COL_2.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-200 hover:text-[#55A8F5] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Channels & Appearance */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-300">
              Academic & Executive Contact
            </h3>
            <div className="space-y-3">
              {PROFILE.email ? (
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2.5 text-sm text-slate-200 hover:text-[#55A8F5] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#55A8F5] shrink-0" />
                  <span>{PROFILE.email}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Email link not provided in this sample template"
                  className="flex items-center gap-2.5 text-sm text-slate-300/75 cursor-not-allowed select-none"
                >
                  <Mail className="w-4 h-4 text-[#55A8F5]/75 shrink-0" />
                  <span>Email (Not Provided)</span>
                </button>
              )}

              {PROFILE.linkedin ? (
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-[#55A8F5] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#55A8F5] shrink-0" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="LinkedIn profile link not provided in this sample template"
                  className="inline-flex items-center gap-2 text-sm text-slate-300/75 cursor-not-allowed select-none"
                >
                  <Linkedin className="w-4 h-4 text-[#55A8F5]/75 shrink-0" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              )}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#55A8F5]" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#55A8F5]" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Fictional demonstration academic portfolio with illustrative credentials, publications, and institutional records.
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Mandatory Attribution */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            © {year} {PROFILE.name}. All rights reserved.
          </p>
          <p>
            Designed by{' '}
            <a
              href="https://rutuja-portfolio-oquf.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#55A8F5] font-medium underline underline-offset-4 hover:text-white transition-colors"
            >
              Rutuja Kendre
            </a>{' '}
            |{' '}
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#55A8F5] font-medium underline underline-offset-4 hover:text-white transition-colors"
            >
              DYPCOEI Incubation Centre
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
