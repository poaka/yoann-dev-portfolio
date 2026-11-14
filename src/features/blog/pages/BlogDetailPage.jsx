import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Calendar, Clock, MessageSquare } from 'lucide-react';
import { blogData } from '../data/blogData';
import { Button } from '../../../shared/components/ui/Button';
import { Badge } from '../../../shared/components/ui/Badge';
import { Card } from '../../../shared/components/ui/Card';
import { personalInfo, getWhatsAppLink } from '../../../shared/constants/personalInfo';

export const BlogDetailPage = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  const article = blogData.find((a) => a.id === id);

  if (!article) {
    return (
      <section aria-labelledby="article-missing-title" className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 id="article-missing-title" className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
          {t('blog.notFound')}
        </h1>
        <Link to="/#blog">
          <Button variant="primary" icon={ArrowLeft}>
            {t('blog.backToBlog')}
          </Button>
        </Link>
      </section>
    );
  }

  return (
    <article className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link to="/#blog" className="inline-block mb-8">
        <Button variant="ghost" size="sm" icon={ArrowLeft}>
          {t('blog.backToBlog')}
        </Button>
      </Link>

      {/* Article Header */}
      <header className="mb-10 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="blue" size="sm">
            {currentLang === 'fr' ? article.categoryFr : article.category}
          </Badge>
          <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            {t('blog.publishedOn')} {article.date}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime} {t('blog.readingTime')}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans leading-tight mb-6">
          {article.title[currentLang]}
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
          {article.excerpt[currentLang]}
        </p>
      </header>

      {/* Main Content Body */}
      <section className="text-slate-800 dark:text-slate-200 text-base sm:text-lg leading-relaxed space-y-6">
        {article.content[currentLang]
          .trim()
          .split('\n\n')
          .map((paragraph, idx) => {
            if (paragraph.startsWith('### ')) {
              return (
                <h2 key={idx} className="text-2xl font-bold font-sans text-slate-900 dark:text-white pt-4">
                  {paragraph.replace('### ', '')}
                </h2>
              );
            }
            if (paragraph.includes('1. **') || paragraph.includes('- ')) {
              const lines = paragraph.split('\n');
              return (
                <ul key={idx} className="space-y-3 pl-4 list-disc marker:text-blue-500">
                  {lines.map((line, lIdx) => (
                    <li key={lIdx} className="leading-relaxed">
                      {line.replace(/^[0-9]+\.\s+/, '').replace(/^-\s+/, '')}
                    </li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{paragraph}</p>;
          })}
      </section>

      {/* Author Bio Footer Box */}
      <section aria-labelledby="article-author-heading" className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800">
        <h2 id="article-author-heading" className="sr-only">{t('blog.aboutAuthor')}</h2>
        <Card className="p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-blue-500/40 bg-blue-600 text-white font-mono font-bold text-xl flex items-center justify-center shrink-0 shadow-md">
            <picture>
              <source type="image/avif" srcSet="/avatar-80.avif 80w" sizes="64px" />
              <img
                src="/avatar.webp"
                width={400}
                height={400}
                alt={personalInfo.name}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </picture>
          </div>
          <div className="flex-1 text-center sm:text-left space-y-2">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              {personalInfo.name} ({personalInfo.brand})
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {personalInfo.bio[currentLang]}
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppLink(currentLang)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="whatsapp" size="sm" icon={MessageSquare}>
                  {t('blog.chatWithAuthor')}
                </Button>
              </a>
            </div>
          </div>
        </Card>
      </section>
    </article>
  );
};
