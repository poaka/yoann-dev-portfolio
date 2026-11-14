import React from 'react';
import { useTranslation } from 'react-i18next';
import { Code, Compass, Lightbulb, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { personalInfo } from '../../../shared/constants/personalInfo';

export const AboutSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  const principles = [
    {
      icon: Code,
      title: t('about.principles.cleanCodeTitle'),
      description: t('about.principles.cleanCodeDesc'),
    },
    {
      icon: Smartphone,
      title: t('about.principles.mobileTitle'),
      description: t('about.principles.mobileDesc'),
    },
    {
      icon: Lightbulb,
      title: t('about.principles.problemTitle'),
      description: t('about.principles.problemDesc'),
    },
    {
      icon: ShieldCheck,
      title: t('about.principles.rigorTitle'),
      description: t('about.principles.rigorDesc'),
    },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#070B14] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={t('about.sectionTag')}
            title={t('about.title')}
            subtitle={personalInfo.goal[currentLang]}
            align="center"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          {/* Left Column: Biography & Narrative */}
          <MotionReveal className="lg:col-span-6 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
            {/* Authentic Developer Portrait Card */}
            <SpotlightCard className="p-5 flex flex-col sm:flex-row items-center gap-5 border-blue-500/30 bg-gradient-to-br from-blue-950/20 to-transparent">
              <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden shrink-0 border-2 border-blue-500/40 shadow-md">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/portrait-casual-384.avif 384w, /portrait-casual-640.avif 640w"
                    sizes="(max-width: 639px) 96px, 112px"
                  />
                  <source srcSet="/portrait-casual.webp" type="image/webp" />
                  <img
                    src="/portrait-casual.jpg"
                    width={800}
                    height={1000}
                    alt={currentLang === 'fr'
                      ? `Portrait de ${personalInfo.name}, d\u00e9veloppeur web et mobile au Cameroun`
                      : `Portrait of ${personalInfo.name}, web and mobile developer in Cameroon`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </picture>
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <span className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold flex items-center justify-center sm:justify-start gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{personalInfo.name}</span>
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t('about.avatarTagline')}
                </p>
              </div>
            </SpotlightCard>

            <p>{t('about.bioP1')}</p>
            <p>{t('about.bioP2')}</p>

            <SpotlightCard className="p-6 space-y-3">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>{t('about.philosophyTitle')}</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-normal">
                {t('about.philosophyDesc')}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6 space-y-3">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-700 dark:text-amber-300" />
                <span>{t('about.approachTitle')}</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-normal">
                {t('about.approachDesc')}
              </p>
            </SpotlightCard>
          </MotionReveal>

          {/* Right Column: 4 Core Pillars Bento Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionReveal key={idx} delay={idx * 0.1}>
                  <SpotlightCard className="p-6 flex flex-col justify-between h-full group" hoverEffect>
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white mb-2 font-sans">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-mono font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t('about.principleBadge')}</span>
                    </div>
                  </SpotlightCard>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
