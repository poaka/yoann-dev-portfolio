import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp, MessageSquare, Mail } from 'lucide-react';
import { personalInfo, getWhatsAppLink } from '../../constants/personalInfo';
import { navLinks } from '../../constants/navLinks';
import { SocialLinksBar } from '../ui/SocialLinksBar';

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-100/80 dark:bg-[#05080F] border-t border-slate-200 dark:border-[#1E2D4A] pt-16 pb-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info & Social Media Icons */}
          <div className="md:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-mono font-bold text-sm">
                YP
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                Yoann<span className="text-blue-600 dark:text-blue-400">_DEV</span>
              </span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md leading-relaxed">
              {personalInfo.title[currentLang]} — {personalInfo.location[currentLang]}.
              <br />
              {personalInfo.goal[currentLang]}
            </p>

            {/* Availability status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 text-xs font-mono text-emerald-700 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t('hero.badge')}</span>
            </div>

            {/* Clickable Social Icons Bar (GitHub, LinkedIn, TikTok, WhatsApp) */}
            <div className="pt-1">
              <SocialLinksBar size="sm" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xs uppercase font-mono tracking-widest text-slate-900 dark:text-white font-bold mb-4">
              {t('footer.navigation')}
            </h2>
            <ul className="space-y-2">
              {navLinks.slice(0, 6).map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Communication */}
          <div>
            <h2 className="text-xs uppercase font-mono tracking-widest text-slate-900 dark:text-white font-bold mb-4">
              {t('footer.directContact')}
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={getWhatsAppLink(currentLang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>WhatsApp ({personalInfo.whatsappFormatted})</span>
                </a>
              </li>
              {personalInfo.email && (
                <li>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{personalInfo.email}</span>
                  </a>
                </li>
              )}
              <li className="text-xs text-slate-500 dark:text-slate-400">
                {t('footer.fastReply')}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright + Back to Top */}
        <div className="pt-8 border-t border-slate-200 dark:border-[#1E2D4A]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono text-center sm:text-left">
            <p>
              &copy; {currentYear} {personalInfo.name} ({personalInfo.brand}). {t('footer.rights')}
            </p>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {t('footer.builtWith')}
            </p>
          </div>

          <button
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            className="flex min-h-11 items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
