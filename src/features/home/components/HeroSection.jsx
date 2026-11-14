import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  MessageSquare,
  Terminal,
  Clock,
  MapPin,
  Smartphone,
  Globe,
  Database,
} from 'lucide-react';
import { personalInfo, getWhatsAppLink } from '../../../shared/constants/personalInfo';
import { Button } from '../../../shared/components/ui/Button';
import { SocialLinksBar } from '../../../shared/components/ui/SocialLinksBar';
import { PortraitPlaceholder } from './PortraitPlaceholder';

export const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  // Live Cameroon local time (WAT, GMT+1)
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const locale = currentLang === 'en' ? 'en-GB' : 'fr-FR';
        const timeStr = new Intl.DateTimeFormat(locale, {
          timeZone: 'Africa/Douala',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date());
        setLocalTime(timeStr);
      } catch (e) {
        setLocalTime('14:30');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 60_000);
    return () => clearInterval(interval);
  }, [currentLang]);

  const coreTags = [
    { label: 'Flutter / Dart', icon: Smartphone },
    { label: 'React / JS (ES6+)', icon: Globe },
    { label: 'Node.js & PostgreSQL', icon: Database },
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-20 md:py-28 lg:py-32 bg-grid-architect">
      {/* Ambient background light orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Status & Local Time Metadata Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-8 border-b border-slate-200/80 dark:border-slate-800/60"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200">
              {t('hero.badge')}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-500" />
              <span>{t('hero.city')}</span>
            </span>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">&bull;</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-500" />
              <span>{localTime || '14:30'} GMT+1</span>
            </span>
          </div>
        </div>

        {/* Main Grid: Content + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Narrative & Engineering Authority */}
          <div
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Brand Title Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 mb-4">
              <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-mono font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
                {personalInfo.brand} — {t('hero.title')}
              </span>
            </div>

            {/* Full Name */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-slate-900 dark:text-white tracking-tight font-sans leading-[1.12] mb-5">
              {currentLang === 'fr'
                ? 'Yoann, d\u00e9veloppeur web et mobile \u00e0 Yaound\u00e9'
                : 'Yoann, web and mobile developer'}
            </h1>

            {/* Position Statement */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mb-8">
              {personalInfo.bio[currentLang]}
            </p>

            {/* Stack Highlights Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {coreTags.map((tItem, i) => {
                const Icon = tItem.icon;
                return (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0D1527] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300"
                  >
                    <Icon className="w-3.5 h-3.5 text-blue-500" />
                    <span>{tItem.label}</span>
                  </span>
                );
              })}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-6 w-full sm:w-auto">
              <a href="#projects" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="w-full sm:w-auto shadow-blue-600/20"
                >
                  {t('hero.ctaExplore')}
                </Button>
              </a>

              <a
                href={getWhatsAppLink(currentLang)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  variant="whatsapp"
                  size="lg"
                  icon={MessageSquare}
                  className="w-full sm:w-auto"
                >
                  {t('hero.ctaTalk')}
                </Button>
              </a>
            </div>

            {/* Clickable Social Profiles Bar */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('hero.followMe')}
              </span>
              <SocialLinksBar size="sm" />
            </div>

            {/* Metrics Ribbon */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 w-full max-w-xl">
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
                  {t('hero.statYearsVal')}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                  {t('about.statYears')}
                </span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-blue-600 dark:text-blue-400">
                  {t('hero.statStackVal')}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                  {t('hero.statStackSub')}
                </span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-emerald-700 dark:text-emerald-400">
                  {t('hero.statAutoVal')}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                  {t('hero.statAutoSub')}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Showcase */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <PortraitPlaceholder />
          </div>
        </div>
      </div>
    </section>
  );
};
