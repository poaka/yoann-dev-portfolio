import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Badge } from '../../../shared/components/ui/Badge';
import { blogData } from '../data/blogData';

export const BlogSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  return (
    <section id="blog" className="py-24 bg-slate-50 dark:bg-[#060913] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <MotionReveal>
          <SectionHeading
            tag={t('blog.sectionTag')}
            title={t('blog.title')}
            subtitle={t('blog.subtitle')}
            align="center"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {blogData.map((article, idx) => (
            <MotionReveal key={article.id} delay={idx * 0.1}>
              <SpotlightCard
                className="p-8 flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Category & Metadata */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-blue-400 font-semibold px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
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

                  {/* Title */}
                  <h3 className="text-2xl font-bold font-sans text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors mb-3 tracking-tight">
                    {article.title[currentLang]}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-normal">
                    {article.excerpt[currentLang]}
                  </p>
                </div>

                {/* Read Action */}
                <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80">
                  <Link
                    to={`/blog/${article.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform font-mono"
                  >
                    <span>{t('blog.readArticle', { title: article.title[currentLang] })}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>

      </div>
    </section>
  );
};
