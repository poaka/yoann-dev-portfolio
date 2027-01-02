import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { m, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, Download, Eye } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Button } from '../../../shared/components/ui/Button';
import { resumeData } from '../data/resumeData';

export const ResumeSection = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const cvFrUrl = '/cv/POAKA_KAMTO_YOANN_DARIL_CV_FR.pdf';
  const cvEnUrl = '/cv/POAKA_KAMTO_YOANN_DARIL_CV_EN.pdf';
  const activeCvUrl = currentLang === 'en' ? cvEnUrl : cvFrUrl;

  return (
    <section
      id="resume"
      className="py-24 md:py-32 bg-white/70 dark:bg-[#08101E]/60 border-y border-slate-200/80 dark:border-[#1A2B4C]/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={currentLang === 'fr' ? 'Parcours' : 'Experience'}
            title={
              currentLang === 'fr'
                ? 'Expériences & formation.'
                : 'Experience & education.'
            }
            subtitle={
              currentLang === 'fr'
                ? 'Stages techniques, enseignement et diplômes en génie logiciel.'
                : 'Engineering internships, teaching, and software engineering degrees.'
            }
            action={
              <div className="flex flex-wrap items-center gap-2.5">
                <a href={activeCvUrl} download>
                  <Button variant="primary" size="sm" icon={Download}>
                    {currentLang === 'fr' ? 'CV FR (PDF)' : 'Resume EN (PDF)'}
                  </Button>
                </a>
                <a
                  href={currentLang === 'fr' ? cvEnUrl : cvFrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" icon={Eye}>
                    {currentLang === 'fr' ? 'Version EN' : 'Version FR'}
                  </Button>
                </a>
              </div>
            }
          />
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-9 h-9 rounded-xl bg-blue-100/80 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-400 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {currentLang === 'fr' ? 'Expériences professionnelles' : 'Work experience'}
              </h3>
            </div>

            <ol
              ref={timelineRef}
              className="relative pl-6 sm:pl-8 space-y-8"
            >
              {/* Static track line */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-px bg-slate-200 dark:bg-[#1A2B4C]"
              />
              {/* Scroll-drawn cyan progress line */}
              <m.span
                aria-hidden="true"
                style={{
                  scaleY: prefersReducedMotion ? 1 : lineScaleY,
                  transformOrigin: 'top',
                }}
                className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-blue-600 via-cyan-400 to-sky-300"
              />
              {resumeData.experience.map((item, idx) => (
                <MotionReveal key={idx} delay={idx * 0.06} className="relative">
                  <m.span
                    aria-hidden="true"
                    initial={{ scale: 0.6 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-3 h-3 rounded-full bg-blue-700 dark:bg-cyan-400 ring-4 ring-white dark:ring-[#08101E]"
                  />
                  <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C] hover:border-blue-600/40 dark:hover:border-cyan-400/50 transition-all hover:-translate-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-semibold text-blue-700 dark:text-cyan-400">
                        {currentLang === 'en' ? item.periodEn : item.period}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {item.organization[currentLang]}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {item.role[currentLang]}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {item.description[currentLang]}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#111D35] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1A2B4C]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </ol>
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-9 h-9 rounded-xl bg-blue-100/80 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-400 flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {currentLang === 'fr' ? 'Formation' : 'Education'}
              </h3>
            </div>

            <ol className="relative border-l border-slate-200 dark:border-[#1A2B4C] pl-6 sm:pl-8 space-y-6">
              {resumeData.education.map((item, idx) => (
                <MotionReveal key={idx} delay={idx * 0.05} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 ring-4 ring-white dark:ring-[#08101E]"
                  />
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-mono font-semibold text-blue-700 dark:text-cyan-400">
                        {currentLang === 'en' ? item.periodEn : item.period}
                      </span>
                      {item.badge && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                          {item.badge[currentLang]}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                      {item.title[currentLang]}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {item.institution[currentLang]}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </ol>

            {/* Explicit CV Download Card */}
            <div className="mt-8 p-6 rounded-2xl bg-blue-50/70 dark:bg-[#0B1324] border border-blue-200/80 dark:border-[#1A2B4C] flex flex-col gap-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {currentLang === 'fr' ? 'Télécharger le CV complet (PDF)' : 'Download full resume (PDF)'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a href={cvFrUrl} download>
                  <Button variant="primary" size="sm" icon={Download}>
                    CV Français
                  </Button>
                </a>
                <a href={cvEnUrl} download>
                  <Button variant="outline" size="sm" icon={Download}>
                    CV English
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
