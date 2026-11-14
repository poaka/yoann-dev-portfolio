import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Quote, Star, BadgeCheck, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { testimonialsData } from '../data/testimonialsData';

const accentStyles = {
  blue: 'from-blue-600 to-indigo-600 shadow-blue-600/20',
  emerald: 'from-emerald-600 to-teal-600 shadow-emerald-600/20',
  cyan: 'from-cyan-600 to-blue-600 shadow-cyan-600/20',
};

export const TestimonialsSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  return (
    <section
      id="testimonials"
      className="py-24 bg-white dark:bg-[#070B14] relative transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={t('testimonials.sectionTag')}
            title={t('testimonials.title')}
            subtitle={t('testimonials.subtitle')}
            align="center"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {testimonialsData.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.1}>
              <SpotlightCard className="p-7 sm:p-8 flex flex-col justify-between h-full group">
                <div>
                  {/* Top Row: Stars & Verified Badge */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div
                      className="flex items-center gap-1"
                      role="img"
                      aria-label={`${item.rating} / 5`}
                    >
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      <span>{t('testimonials.verifiedBadge')}</span>
                    </span>
                  </div>

                  {/* Quote Icon + Copy */}
                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-blue-500/20 dark:text-blue-400/20 mb-3" />
                    <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                      &ldquo;{item.quote[currentLang]}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Author Footer */}
                <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${
                        accentStyles[item.accent] || accentStyles.blue
                      } flex items-center justify-center text-white font-mono font-bold text-sm shadow-lg shrink-0`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold font-sans text-slate-900 dark:text-white truncate">
                        {item.author}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {item.role[currentLang]}
                      </p>
                      <p className="text-[11px] font-mono text-blue-600 dark:text-blue-400 truncate">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  {item.projectId && (
                    <div className="flex items-center justify-between text-xs font-mono pt-1">
                      <span className="text-slate-400 dark:text-slate-500">
                        {t('testimonials.projectLabel')}
                      </span>
                      <Link
                        to={`/projects/${item.projectId}`}
                        className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                      >
                        <span>{item.projectName}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
