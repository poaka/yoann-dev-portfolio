import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home } from 'lucide-react';
import { Button } from '../../../shared/components/ui/Button';

export const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="not-found-title" className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-24">
      <span className="font-mono text-sm uppercase tracking-widest text-blue-700 dark:text-blue-300 font-semibold mb-4 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
        404
      </span>
      <h1 id="not-found-title" className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
        {t('notFound.title')}
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-8">
        {t('notFound.description')}
      </p>
      <Link to="/">
        <Button variant="primary" icon={Home}>
          {t('nav.home')}
        </Button>
      </Link>
    </section>
  );
};
