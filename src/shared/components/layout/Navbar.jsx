import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, m } from 'framer-motion';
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
  const [hoveredNav, setHoveredNav] = useState(null);
  const location = useLocation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
          ? 'bg-white/90 dark:bg-[#050A14]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-[#1A2B4C]/80'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-blue-600/30 dark:border-cyan-400/40 bg-gradient-to-br from-blue-700 to-cyan-500 flex items-center justify-center text-white font-mono font-bold text-xs shrink-0 transition-transform duration-200 group-hover:scale-105">
            <picture>
              <source type="image/avif" srcSet="/avatar-80.avif 80w" sizes="36px" />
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
          <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
            Yoann<span className="text-blue-700 dark:text-cyan-400">_DEV</span>
          </span>
        </Link>

        {/* Desktop Nav with sliding hover pill */}
        <nav
          aria-label={currentLang === 'fr' ? 'Navigation principale' : 'Main navigation'}
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/75 dark:bg-[#0B1324]/75 border border-slate-200/80 dark:border-[#1A2B4C] backdrop-blur-md"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onMouseEnter={() => setHoveredNav(link.id)}
              className="relative px-4 py-1.5 rounded-full text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
            >
              {hoveredNav === link.id && (
                <m.span
                  layoutId="navHoverPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-slate-100 dark:bg-[#111D35] -z-10"
                />
              )}
              <span className="relative z-10">{t(link.labelKey)}</span>
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            aria-label={`${currentLang === 'fr' ? 'EN' : 'FR'} — ${t('nav.toggleLang')}`}
            title={t('common.switchLang')}
            className="flex min-h-10 min-w-10 items-center justify-center gap-1.5 text-xs font-mono font-semibold px-3 rounded-full border border-slate-200 dark:border-[#1A2B4C] hover:border-blue-600 dark:hover:border-cyan-400/70 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-blue-700 dark:text-cyan-400" />
            <span>{currentLang === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('common.themeLight') : t('common.themeDark')}
            title={theme === 'dark' ? t('common.themeLight') : t('common.themeDark')}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-full border border-slate-200 dark:border-[#1A2B4C] hover:border-blue-600 dark:hover:border-cyan-400/70 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-cyan-300" />
            ) : (
              <Moon className="w-4 h-4 text-blue-700" />
            )}
          </button>

          <a
            href={getWhatsAppLink(currentLang)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex ml-1"
          >
            <Button variant="whatsapp" size="sm" icon={MessageSquare}>
              {t('nav.letsTalk')}
            </Button>
          </a>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden flex min-h-10 min-w-10 items-center justify-center rounded-full border border-slate-200 dark:border-[#1A2B4C] text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white/95 dark:bg-[#050A14]/95 backdrop-blur-2xl border-b border-slate-200 dark:border-[#1A2B4C] px-5 py-5 shadow-xl"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-11 flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#0B1324] hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
                >
                  <span>{t(link.labelKey)}</span>
                </a>
              ))}
              <Link
                to="/projects"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-11 flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-blue-700 dark:text-cyan-400 hover:bg-slate-100 dark:hover:bg-[#0B1324] transition-colors"
              >
                <span>{currentLang === 'fr' ? 'Tous les projets' : 'All projects'}</span>
              </Link>
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-[#1A2B4C]">
              <a
                href={getWhatsAppLink(currentLang)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="block"
              >
                <Button variant="whatsapp" size="md" icon={MessageSquare} className="w-full">
                  {t('hero.ctaTalk')}
                </Button>
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
};
