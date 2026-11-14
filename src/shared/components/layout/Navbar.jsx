import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Sun, Moon, Globe, MessageSquare } from 'lucide-react';
import { navLinks } from '../../constants/navLinks';
import { getWhatsAppLink } from '../../constants/personalInfo';
import { useTheme } from '../../../app/providers/ThemeProvider';
import { LANG_STORAGE_KEY } from '../../../app/providers/i18n';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const location = useLocation();

  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const toggleLanguage = () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, newLang);
    } catch {
      // Ignore storage errors
    }
    i18n.changeLanguage(newLang);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-white/95 dark:bg-[#060913]/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-lg shadow-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Wordmark & Official Avatar */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl p-1"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-blue-500/40 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-mono font-bold text-base shadow-md shadow-blue-600/30 group-hover:scale-105 transition-transform">
            <picture>
              <source type="image/avif" srcSet="/avatar-80.avif 80w" sizes="40px" />
              <img
                src="/avatar.webp"
                width={400}
                height={400}
                alt="POAKA KAMTO YOANN DARIL"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </picture>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight font-sans text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
              Yoann<span className="text-blue-700 dark:text-blue-400">_DEV</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 -mt-0.5">
              Full-Stack
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links with animated hover pill */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2 px-3 py-1.5 rounded-2xl bg-slate-100/60 dark:bg-[#0D1527]/60 border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-md"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onMouseEnter={() => setHoveredLink(link.id)}
              className="relative text-xs uppercase tracking-wider font-mono px-3.5 py-1.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-150"
            >
              {hoveredLink === link.id && (
                <div
                  className="absolute inset-0 bg-white dark:bg-[#152238] rounded-xl shadow-sm -z-10 border border-slate-200 dark:border-slate-700/60"
                />
              )}
              <span>{t(link.labelKey)}</span>
            </a>
          ))}
        </nav>

        {/* Right Action Items: Lang + Theme + WhatsApp CTA */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            aria-label={`${currentLang === 'fr' ? 'EN' : 'FR'} — ${t('nav.toggleLang')}`}
            title={t('common.switchLang')}
            className="flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 text-slate-700 dark:text-slate-300 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-blue-500" />
            <span>{currentLang === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('common.themeLight') : t('common.themeDark')}
            title={theme === 'dark' ? t('common.themeLight') : t('common.themeDark')}
            className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 text-slate-700 dark:text-slate-300 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-blue-600" />
            )}
          </button>

          {/* Direct WhatsApp Call to Action */}
          <a
            href={getWhatsAppLink(currentLang)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex"
          >
            <Button
              variant="whatsapp"
              size="sm"
              icon={MessageSquare}
              className="rounded-xl font-mono text-xs shadow-emerald-500/15"
            >
              {t('nav.letsTalk')}
            </Button>
          </a>
        </div>

        {/* Mobile Quick Controls & Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            aria-label={`${currentLang === 'fr' ? 'EN' : 'FR'} — ${t('nav.toggleLang')}`}
            className="flex min-h-11 min-w-11 items-center justify-center gap-1 text-xs font-mono font-semibold px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300"
          >
            <Globe className="w-3.5 h-3.5 text-blue-500" />
            <span>{currentLang === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('common.themeLight') : t('common.themeDark')}
            className="min-h-11 min-w-11 p-2 rounded-xl border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-blue-600" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="min-h-11 min-w-11 p-2 rounded-xl border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation with smooth entrance */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="sm:hidden overflow-hidden bg-white/95 dark:bg-[#060913]/95 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 px-6 py-6 shadow-2xl"
          >
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-11 flex items-center text-sm font-semibold font-sans py-2.5 px-3.5 rounded-xl text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#111C33] hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {t(link.labelKey)}
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={toggleLanguage}
                className="flex min-h-11 items-center gap-2 text-xs font-mono font-semibold px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#0D1527] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100"
              >
                <Globe className="w-4 h-4 text-blue-500" />
                <span>{t('common.switchLang')}</span>
              </button>

              <a
                href={getWhatsAppLink(currentLang)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button variant="whatsapp" size="sm" icon={MessageSquare}>
                  {t('nav.letsTalk')}
                </Button>
              </a>
            </div>
          </div>
        )}
    </header>
  );
};
