import React, { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageSquare, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { personalInfo, getWhatsAppLink } from '../../../shared/constants/personalInfo';
import { projectsData } from '../../projects/data/projectsData';
import { Button } from '../../../shared/components/ui/Button';
import { AnimatedCounter } from '../../../shared/components/ui/AnimatedCounter';
import { PortraitPlaceholder } from './PortraitPlaceholder';

export const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  // Real, verifiable counters only
  const stats = [
    {
      value: personalInfo.experienceYears,
      suffix: '+',
      label: currentLang === 'fr' ? 'ans d’expérience' : 'years of experience',
    },
    {
      value: projectsData.length,
      suffix: '',
      label: currentLang === 'fr' ? 'projets documentés' : 'documented projects',
    },
    {
      value: 2,
      suffix: '',
      label: currentLang === 'fr' ? 'plateformes (Web & Mobile)' : 'platforms (Web & Mobile)',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-grid-architect pt-10 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Subtle deep blue & cyan atmospheric lighting with gentle scroll parallax + drift */}
      <m.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: orbY }}
        className="hidden sm:block absolute -top-32 left-1/4 w-[520px] h-[520px] bg-blue-700/15 dark:bg-blue-600/20 rounded-full blur-[130px] pointer-events-none animate-orb-drift"
      />
      <m.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: orbY }}
        className="hidden sm:block absolute top-1/3 right-0 w-[380px] h-[380px] bg-cyan-500/10 dark:bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none animate-orb-drift"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: High-impact editorial narrative */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Available badge + city */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>{currentLang === 'fr' ? 'Disponible' : 'Available'}</span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-blue-700 dark:text-cyan-400" />
                <span>{personalInfo.city[currentLang]}</span>
              </span>
            </div>

            {/* Brand Title Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-[#0B1324] border border-blue-200/80 dark:border-[#1A2B4C] mb-5">
              <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-wider text-blue-700 dark:text-cyan-400">
                {personalInfo.brand} — {personalInfo.title[currentLang]}
              </span>
            </div>

            {/* Huge Display Headline preserving exact wording */}
            <m.h1
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold tracking-[-0.035em] leading-[1.04] text-slate-900 dark:text-white mb-6"
              style={{ fontSize: 'clamp(2.35rem, 5.4vw, 4.65rem)' }}
            >
              {currentLang === 'fr' ? (
                <>
                  Yoann, développeur{' '}
                  <span className="font-serif italic font-normal text-gradient-cyan pr-1">
                    web et mobile
                  </span>{' '}
                  à Yaoundé
                </>
              ) : (
                <>
                  Yoann,{' '}
                  <span className="font-serif italic font-normal text-gradient-cyan pr-1">
                    web and mobile
                  </span>{' '}
                  developer
                </>
              )}
            </m.h1>

            {/* Exact Original Bio */}
            <m.p
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-9"
            >
              {personalInfo.bio[currentLang]}
            </m.p>

            {/* Primary 2 CTAs */}
            <m.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-12"
            >
              <a href="#projects" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="w-full sm:w-auto"
                >
                  {currentLang === 'fr' ? 'Voir mes projets' : 'View my projects'}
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
                  {currentLang === 'fr' ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}
                </Button>
              </a>
            </m.div>

            {/* Real-only animated counters */}
            <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-8 border-t border-slate-200 dark:border-[#1A2B4C] w-full max-w-xl">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="block text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 dark:text-white tracking-tight"
                  />
                  <span className="mt-1 block text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editorial Portrait with gentle scroll parallax */}
          <m.div
            initial={{ y: 16, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            style={prefersReducedMotion ? undefined : { y: portraitY }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <PortraitPlaceholder />
          </m.div>
        </div>
      </div>
    </section>
  );
};
