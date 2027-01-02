import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Quote, Star, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { testimonialsData } from '../data/testimonialsData';

export const TestimonialsSection = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  return (
    <section id="testimonials" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={currentLang === 'fr' ? 'Témoignages' : 'Testimonials'}
            title={
              currentLang === 'fr'
                ? 'Ce qu’en disent mes clients.'
                : 'Client feedback.'
            }
          />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.06}>
              <article className="flex flex-col justify-between h-full p-7 rounded-3xl bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C]">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-0.5 text-cyan-500" aria-label={`${item.rating} / 5`}>
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-blue-700/30 dark:text-cyan-400/30" aria-hidden="true" />
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                    « {item.quote[currentLang]} »
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-200 dark:border-[#1A2B4C] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-cyan-400/15 text-blue-700 dark:text-cyan-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {item.author}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/projects/${item.projectId}`}
                    className="inline-flex items-center gap-1 text-xs font-mono text-blue-700 dark:text-cyan-400 hover:underline shrink-0"
                    aria-label={item.projectName}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
