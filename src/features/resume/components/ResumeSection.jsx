import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Download,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Award,
  Languages,
  FileText,
} from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Button } from '../../../shared/components/ui/Button';
import { resumeData } from '../data/resumeData';

export const ResumeSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [activeTab, setActiveTab] = useState('experience');

  // Automatically serve the CV matching the active site language
  const cvPdfPath =
    currentLang === 'en'
      ? '/cv/POAKA_KAMTO_YOANN_DARIL_CV_EN.pdf'
      : '/cv/POAKA_KAMTO_YOANN_DARIL_CV_FR.pdf';
  const cvFileName =
    currentLang === 'en'
      ? 'POAKA_KAMTO_YOANN_DARIL_CV_EN.pdf'
      : 'POAKA_KAMTO_YOANN_DARIL_CV_FR.pdf';

  const alternateCvPath =
    currentLang === 'en'
      ? '/cv/POAKA_KAMTO_YOANN_DARIL_CV_FR.pdf'
      : '/cv/POAKA_KAMTO_YOANN_DARIL_CV_EN.pdf';
  const alternateFileName =
    currentLang === 'en'
      ? 'POAKA_KAMTO_YOANN_DARIL_CV_FR.pdf'
      : 'POAKA_KAMTO_YOANN_DARIL_CV_EN.pdf';

  const spokenLanguages = t('resume.languages', { returnObjects: true }) || [];

  return (
    <section id="resume" className="py-24 bg-white dark:bg-[#070B14] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={t('resume.sectionTag')}
            title={t('resume.title')}
            subtitle={t('resume.subtitle')}
            align="center"
          />
        </MotionReveal>

        {/* Automatic Language-Matched CV Download Bar */}
        <MotionReveal className="flex flex-col items-center justify-center mb-10 gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              as="a"
              href={`${cvPdfPath}?download=1`}
              download={cvFileName}
              variant="primary"
              size="lg"
              icon={Download}
              className="font-mono shadow-blue-600/20"
            >
              {t('resume.downloadCv')}
            </Button>

            <Button
              as="a"
              href={cvPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              icon={ExternalLink}
              className="font-mono"
            >
              {t('resume.previewCv')}
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60">
              <FileText className="w-3.5 h-3.5" />
              <span>{t('resume.cvAutoNote')}</span>
            </span>
          </div>

          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-1.5">
            <span>{t('resume.cvSwitchHint')}</span>
            <a
              href={`${alternateCvPath}?download=1`}
              download={alternateFileName}
              className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
            >
              {t('resume.cvOtherLabel')}
            </a>
          </div>
        </MotionReveal>

        {/* Languages Ribbon */}
        {Array.isArray(spokenLanguages) && spokenLanguages.length > 0 && (
          <MotionReveal className="max-w-2xl mx-auto mb-10">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0D1527]/70 border border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                <Languages className="w-4 h-4 text-blue-500" />
                <span>{t('resume.languagesTitle')} :</span>
              </div>
              {spokenLanguages.map((langItem, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-mono">
                  <span className="font-bold text-slate-900 dark:text-white">{langItem.name}</span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                    {langItem.level}
                  </span>
                </div>
              ))}
            </div>
          </MotionReveal>
        )}

        {/* Animated Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#0D1527] border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('experience')}
              className={`relative flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer ${
                activeTab === 'experience'
                  ? 'text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {activeTab === 'experience' && (
                <div
                  className="absolute inset-0 bg-blue-600 rounded-lg shadow-sm"
                />
              )}
              <Briefcase className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{t('resume.tabs.experience')}</span>
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`relative flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer ${
                activeTab === 'education'
                  ? 'text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {activeTab === 'education' && (
                <div
                  className="absolute inset-0 bg-blue-600 rounded-lg shadow-sm"
                />
              )}
              <GraduationCap className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{t('resume.tabs.education')}</span>
            </button>
          </div>
        </div>

        {/* Timeline Items */}
        <div className="max-w-3xl mx-auto space-y-6">
            {activeTab === 'experience' ? (
              <div
                key="exp"
                className="space-y-6"
              >
                {resumeData.experience.map((item, idx) => (
                  <SpotlightCard key={idx} className="p-6 md:p-8 relative">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white">
                        {item.role[currentLang]}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 w-fit shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{currentLang === 'fr' ? item.period : item.periodEn}</span>
                      </span>
                    </div>

                    <div className="text-sm font-mono text-slate-600 dark:text-slate-300 mb-4 font-semibold">
                      {item.organization[currentLang]}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {item.description[currentLang]}
                    </p>

                    {item.highlights?.[currentLang] && (
                      <ul className="space-y-2 mb-6">
                        {item.highlights[currentLang].map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            ) : (
              <div
                key="edu"
                className="space-y-6"
              >
                {resumeData.education.map((item, idx) => (
                  <SpotlightCard key={idx} className="p-6 md:p-8 relative">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white">
                        {item.title[currentLang]}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {item.badge?.[currentLang] && (
                          <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
                            <Award className="w-3.5 h-3.5" />
                            <span>{item.badge[currentLang]}</span>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/60 w-fit">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{currentLang === 'fr' ? item.period : item.periodEn}</span>
                        </span>
                      </div>
                    </div>

                    <div className="text-sm font-mono text-slate-600 dark:text-slate-300 mb-3 font-semibold">
                      {item.institution[currentLang]}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                      {item.description[currentLang]}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            )}
        </div>
      </div>
    </section>
  );
};
