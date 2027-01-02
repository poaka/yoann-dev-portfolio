import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUp, MessageSquare, Mail } from 'lucide-react';
import { personalInfo, getWhatsAppLink } from '../../constants/personalInfo';
import { navLinks } from '../../constants/navLinks';
import { SocialLinksBar } from '../ui/SocialLinksBar';
import { Logo } from '../ui/Logo';

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#050A14] border-t border-slate-200 dark:border-[#1A2B4C] pt-16 pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                window.location.assign('/');
              }}
              aria-label="Yoann_DEV — Accueil"
              className="inline-flex"
            >
              <Logo size="md" />
            </a>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {personalInfo.title[currentLang]} — {personalInfo.city[currentLang]}.
            </p>
            <SocialLinksBar size="sm" />
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-900 dark:text-white font-bold mb-4">
              {t('footer.navigation')}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
                  >
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/projects"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
                >
                  {currentLang === 'fr' ? 'Tous les projets' : 'All projects'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-900 dark:text-white font-bold mb-4">
              {t('footer.directContact')}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={getWhatsAppLink(currentLang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{personalInfo.whatsappFormatted}</span>
                </a>
              </li>
              {personalInfo.email && (
                <li>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 text-blue-700 dark:text-cyan-400 hover:underline font-medium break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{personalInfo.email}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-[#1A2B4C] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 text-center sm:text-left">
            &copy; {currentYear} {personalInfo.name} ({personalInfo.brand}). {t('footer.rights')}
          </p>

          <button
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            className="inline-flex min-h-10 items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-cyan-400 px-3 rounded-full border border-slate-200 dark:border-[#1A2B4C] transition-colors cursor-pointer"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
