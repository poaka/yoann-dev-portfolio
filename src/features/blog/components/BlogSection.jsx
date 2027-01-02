import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { blogData } from '../data/blogData';

export const BlogSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  return (
    <section
      id="blog"
      className="py-20 md:py-24 bg-white/70 dark:bg-[#08101E]/60 border-y border-slate-200/80 dark:border-[#1A2B4C]/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={currentLang === 'fr' ? 'Articles' : 'Writing'}
            title={currentLang === 'fr' ? 'Notes techniques.' : 'Technical notes.'}
          />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogData.map((article, idx) => (
            <MotionReveal key={article.id} delay={idx * 0.06}>
              <Link
                to={`/blog/${article.id}`}
                className="group flex flex-col justify-between h-full p-7 rounded-3xl bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C] transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/40 dark:hover:border-cyan-400/50"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono font-semibold text-blue-700 dark:text-cyan-400">
                      {currentLang === 'fr' ? article.categoryFr : article.category}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime} {t('blog.readingTime')}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-400 transition-colors mb-2.5 tracking-tight">
                    {article.title[currentLang]}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                    {article.excerpt[currentLang]}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-cyan-400">
                  <span>{currentLang === 'fr' ? 'Lire l’article' : 'Read article'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
