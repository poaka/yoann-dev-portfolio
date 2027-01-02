import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Button } from '../../../shared/components/ui/Button';

export const FeaturedProjectCard = ({ project, index, total }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  // Gentle depth scaling only when scrolling past on desktop
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const number = String(index + 1).padStart(2, '0');
  const imageBase = project.image?.replace(/\.webp$/, '') || '';
  const topOffset = 92 + Math.min(index, 4) * 14;

  return (
    <div
      ref={cardRef}
      className="lg:sticky"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 1,
      }}
    >
      <m.article
        style={prefersReducedMotion ? undefined : { scale }}
        className="group relative rounded-3xl overflow-hidden bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C] shadow-xl shadow-slate-900/5 dark:shadow-black/40 transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-900/10 dark:hover:shadow-cyan-500/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Screenshot Visual */}
          <Link
            to={`/projects/${project.id}`}
            className="lg:col-span-7 relative overflow-hidden bg-slate-100 dark:bg-[#08101E] aspect-[16/10] lg:aspect-auto lg:min-h-[420px] block"
            aria-label={`${project.title} — ${currentLang === 'fr' ? 'Voir le projet' : 'View project'}`}
          >
            {project.image && (
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${imageBase}-400.avif 400w, ${imageBase}-768.avif 768w`}
                  sizes="(max-width: 1023px) 100vw, 58vw"
                />
                <source srcSet={project.image} type="image/webp" />
                <img
                  src={project.imageFallback || project.image}
                  width={1200}
                  height={750}
                  alt={`${project.title} — ${project.tagline[currentLang]}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </picture>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A14]/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />

            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#050A14]/80 backdrop-blur-md border border-white/15 text-xs font-mono font-semibold text-cyan-300">
              {number} / {String(total).padStart(2, '0')}
            </span>
          </Link>

          {/* Details */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-blue-700 dark:text-cyan-400 font-semibold">
                  {project.category === 'mobile'
                    ? currentLang === 'fr'
                      ? 'Application Mobile'
                      : 'Mobile App'
                    : currentLang === 'fr'
                      ? 'Plateforme Web'
                      : 'Web Platform'}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {project.badgeText[currentLang]}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white mb-3">
                <Link
                  to={`/projects/${project.id}`}
                  className="hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                {project.tagline[currentLang]}
              </p>

              <div className="mb-5">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {currentLang === 'fr' ? 'Mon rôle' : 'My role'}
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                  {project.role[currentLang]}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-100 dark:bg-[#111D35] border border-slate-200 dark:border-[#1A2B4C] text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="pt-5 border-t border-slate-200 dark:border-[#1A2B4C] flex flex-wrap items-center gap-2.5">
              <Link to={`/projects/${project.id}`}>
                <Button variant="primary" size="sm" icon={ArrowUpRight} iconPosition="right">
                  {currentLang === 'fr' ? 'Étude de cas' : 'Case study'}
                </Button>
              </Link>

              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" icon={ExternalLink} iconPosition="right">
                    {currentLang === 'fr' ? 'Démo' : 'Live'}
                  </Button>
                </a>
              )}

              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" icon={Github}>
                    {currentLang === 'fr' ? 'Code' : 'Code'}
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </m.article>
    </div>
  );
};
