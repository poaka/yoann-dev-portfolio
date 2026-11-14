import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Smartphone,
  Code2,
  Server,
  Database,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';

export const SkillsSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [activeCategory, setActiveCategory] = useState('all');

  const filterTabs = [
    { id: 'all', label: t('skills.tabs.all') },
    { id: 'mobile', label: t('skills.tabs.mobile') },
    { id: 'frontend', label: t('skills.tabs.frontend') },
    { id: 'backend', label: t('skills.tabs.backend') },
    { id: 'databases', label: t('skills.tabs.databases') },
    { id: 'tools', label: t('skills.tabs.tools') },
  ];

  const dbTechTags = [
    'PostgreSQL',
    'MySQL',
    'Supabase',
    'Firebase Firestore',
    currentLang === 'fr' ? 'Schémas ACID' : 'ACID Schemas',
    'Row-Level Security',
  ];

  const toolsTechTags = [
    'Git / GitHub',
    'Postman',
    'VS Code',
    'NPM',
    currentLang === 'fr' ? "Tests d'applications" : 'Application Testing',
    'Figma',
    'UI/UX Design',
    currentLang === 'fr' ? 'Déploiement Vercel' : 'Vercel Deployments',
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-[#060913] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={t('skills.sectionTag')}
            title={t('skills.title')}
            subtitle={t('skills.subtitle')}
            align="center"
          />
        </MotionReveal>

        {/* Filter Navigation with Framer Motion Spring Pill */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-14">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative min-h-11 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer z-10 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <div
                    className="absolute inset-0 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/30 -z-10"
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bento Grid Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento Card 1: Flutter & Mobile Architecture (Col-span 8 on Desktop) */}
          {(activeCategory === 'all' || activeCategory === 'mobile') && (
            <MotionReveal className="col-span-12 md:col-span-12 lg:col-span-8">
              <SpotlightCard className="p-8 h-full flex flex-col justify-between border-blue-500/20 bg-gradient-to-br from-blue-950/20 via-transparent to-transparent">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-500 shrink-0">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-blue-700 dark:text-blue-400 font-semibold block">
                          {t('skills.cards.mobileEyebrow')}
                        </span>
                        <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white">
                          {t('skills.cards.mobileTitle')}
                        </h3>
                      </div>
                    </div>

                    <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 shrink-0">
                      {t('skills.cards.mobileBadge')}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {t('skills.cards.mobileDesc')}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      'Flutter 3.x',
                      'Dart',
                      'Riverpod / BLoC',
                      'Supabase / REST',
                      'Offline Cache',
                      'Geolocation',
                      'Native iOS/Android',
                      'Push Notifications',
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
                  <span>{t('skills.cards.mobileFooterLeft')}</span>
                  <span className="text-blue-700 dark:text-blue-400 font-bold">{t('skills.cards.mobileFooterRight')}</span>
                </div>
              </SpotlightCard>
            </MotionReveal>
          )}

          {/* Bento Card 2: Modern Frontend & Web (Col-span 4) */}
          {(activeCategory === 'all' || activeCategory === 'frontend') && (
            <MotionReveal className="col-span-12 md:col-span-6 lg:col-span-4">
              <SpotlightCard className="p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-500 mb-6">
                    <Code2 className="w-6 h-6" />
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-500 font-semibold block mb-1">
                    {t('skills.cards.frontendEyebrow')}
                  </span>
                  <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white mb-3">
                    {t('skills.cards.frontendTitle')}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {t('skills.cards.frontendDesc')}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'React JS',
                      'JavaScript (ES6+)',
                      'Tailwind CSS',
                      'Framer Motion',
                      'React Router',
                      'i18next',
                      'Vite',
                      'HTML5/CSS3',
                    ].map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 text-xs font-mono text-cyan-600 dark:text-cyan-400 font-medium">
                  {t('skills.cards.frontendFooter')}
                </div>
              </SpotlightCard>
            </MotionReveal>
          )}

          {/* Bento Card 3: Backend & Systems (Col-span 4) */}
          {(activeCategory === 'all' || activeCategory === 'backend') && (
            <MotionReveal className="col-span-12 md:col-span-6 lg:col-span-4">
              <SpotlightCard className="p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-500 dark:text-purple-400 mb-6">
                    <Server className="w-6 h-6" />
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-purple-500 dark:text-purple-400 font-semibold block mb-1">
                    {t('skills.cards.backendEyebrow')}
                  </span>
                  <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white mb-3">
                    {t('skills.cards.backendTitle')}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {t('skills.cards.backendDesc')}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {['Node.js', 'Express.js', 'Python', 'PHP', 'Java', 'REST APIs', 'Auth / JWT'].map(
                      (tech, i) => (
                        <span
                          key={i}
                          className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 text-xs font-mono text-purple-500 dark:text-purple-400 font-medium">
                  {t('skills.cards.backendFooter')}
                </div>
              </SpotlightCard>
            </MotionReveal>
          )}

          {/* Bento Card 4: Databases & Storage (Col-span 4) */}
          {(activeCategory === 'all' || activeCategory === 'databases') && (
            <MotionReveal className="col-span-12 md:col-span-6 lg:col-span-4">
              <SpotlightCard className="p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-6">
                    <Database className="w-6 h-6" />
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold block mb-1">
                    {t('skills.cards.dbEyebrow')}
                  </span>
                  <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white mb-3">
                    {t('skills.cards.dbTitle')}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {t('skills.cards.dbDesc')}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {dbTechTags.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-medium">
                  {t('skills.cards.dbFooter')}
                </div>
              </SpotlightCard>
            </MotionReveal>
          )}

          {/* Bento Card 5: Tools & AI Workflows (Col-span 4) */}
          {(activeCategory === 'all' || activeCategory === 'tools') && (
            <MotionReveal className="col-span-12 md:col-span-6 lg:col-span-4">
              <SpotlightCard className="p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-300 mb-6">
                    <Wrench className="w-6 h-6" />
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300 font-semibold block mb-1">
                    {t('skills.cards.toolsEyebrow')}
                  </span>
                  <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white mb-3">
                    {t('skills.cards.toolsTitle')}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {t('skills.cards.toolsDesc')}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {toolsTechTags.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 text-xs font-mono text-amber-600 dark:text-amber-400 font-medium">
                  {t('skills.cards.toolsFooter')}
                </div>
              </SpotlightCard>
            </MotionReveal>
          )}
        </div>
      </div>
    </section>
  );
};
