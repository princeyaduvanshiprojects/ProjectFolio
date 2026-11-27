import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, theme, toggleTheme, toastMessage, notifications } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const unreadCount = currentUser
    ? notifications.filter((n) => n.recipientId === currentUser.id && !n.isRead).length
    : 0;

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const navLinkClass = (path: string) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      isActive(path)
        ? 'text-[#6366F1] dark:text-[#38BDF8]'
        : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1020] dark:text-[#F8FAFC]">
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-[#263244] bg-white/90 dark:bg-[#0B1020]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: Single-element Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] whitespace-nowrap shrink-0"
          >
            ProjectFolio
          </Link>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            <Link to="/explore" className={navLinkClass('/explore')}>
              Explore
            </Link>
            <Link to="/categories" className={navLinkClass('/categories')}>
              Categories
            </Link>
            <Link to="/how-it-works" className={navLinkClass('/how-it-works')}>
              How It Works
            </Link>
            <Link to={currentUser ? '/dashboard' : '/about'} className={navLinkClass(currentUser ? '/dashboard' : '/about')}>
              {currentUser ? (
                <span className="inline-flex items-center gap-1.5">
                  Dashboard
                  {unreadCount > 0 && (
                    <span className="font-mono text-xs text-[#6366F1] dark:text-[#38BDF8]">
                      ({unreadCount})
                    </span>
                  )}
                </span>
              ) : (
                'About'
              )}
            </Link>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={currentUser ? '/dashboard?tab=new' : '/login'}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5558E6] transition-colors whitespace-nowrap shrink-0"
            >
              {currentUser ? 'Showcase Project' : 'Join ProjectFolio'}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#151F32]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-[#263244] bg-white dark:bg-[#111827] px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5">
              <Link to="/explore" onClick={() => setMobileOpen(false)} className={navLinkClass('/explore')}>
                Explore Projects
              </Link>
              <Link to="/categories" onClick={() => setMobileOpen(false)} className={navLinkClass('/categories')}>
                Categories
              </Link>
              <Link to="/how-it-works" onClick={() => setMobileOpen(false)} className={navLinkClass('/how-it-works')}>
                How It Works
              </Link>
              <Link
                to={currentUser ? '/dashboard' : '/about'}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass(currentUser ? '/dashboard' : '/about')}
              >
                {currentUser ? 'Student Dashboard' : 'About'}
              </Link>
              <Link
                to={currentUser ? '/dashboard?tab=new' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-lg bg-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white mt-2"
              >
                {currentUser ? 'Showcase Project' : 'Join ProjectFolio'}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 dark:border-[#263244] bg-white dark:bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <Link
                to="/"
                className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]"
              >
                ProjectFolio
              </Link>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                Build. Showcase. Get Discovered. A dedicated project showcase, contributor recognition, and technical review ecosystem exclusively for engineering and technology students.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-[#263244] bg-slate-50 dark:bg-[#151F32] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                >
                  {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">Platform</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                <li>
                  <Link to="/explore" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Explore Projects
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    About ProjectFolio
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">Community</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                <li>
                  <Link to="/guidelines" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Community Guidelines
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-[#263244] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#94A3B8]">
            <span>© {new Date().getFullYear()} ProjectFolio. Built for engineering and technology students.</span>
            <span>Projects speak louder than profiles.</span>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] px-4 py-3 text-sm font-medium text-slate-900 dark:text-[#F8FAFC] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
