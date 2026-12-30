import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Github, Gitlab, ExternalLink, Smartphone, Globe } from 'lucide-react';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { Button } from '../../../shared/components/ui/Button';
import { ProjectMockup } from './ProjectMockup';

export const ProjectCard = ({ project }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const isGitlabRepo = project.repoUrl?.includes('gitlab.com');
  const RepoIcon = isGitlabRepo ? Gitlab : Github;
  const repoLabel = isGitlabRepo ? t('projects.sourceCodeGitlab') : t('projects.sourceCode');

  return (
    <SpotlightCard className="flex flex-col h-full group" hoverEffect={false}>
      {/* Mockup / Real Screenshot Area */}
      <div className="overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 transition-transform duration-500 group-hover:scale-[1.01]">
        <ProjectMockup project={project} />
      </div>

      {/* Card Content Area */}
      <div className="p-7 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata Row: Category & Status */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1.5">
              {project.deviceType === 'mobile' ? (
                <Smartphone className="w-3.5 h-3.5" />
              ) : (
                <Globe className="w-3.5 h-3.5" />
              )}
              <span>{project.category}</span>
            </span>

            <span
              className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                project.isConcept
                  ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20'
                  : 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/20'
              }`}
            >
              {project.isConcept ? t('projects.demoBadge') : t('projects.clientBadge')}
            </span>
          </div>

          {/* Project Title */}
          <Link to={`/projects/${project.id}`}>
            <h3 className="text-2xl font-bold font-sans text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2.5 flex items-center justify-between">
              <span>{project.title}</span>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
            </h3>
          </Link>

          {/* Tagline / Short description */}
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-6 font-normal">
            {project.tagline[currentLang]}
          </p>

          {/* Role pill */}
          <div className="mb-6 p-2.5 rounded-xl bg-slate-50 dark:bg-[#070D1B] border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
              <span className="text-blue-700 dark:text-blue-400 font-semibold shrink-0">{t('projects.rolePrefix')}</span>
            <span className="truncate">{project.role[currentLang]}</span>
          </div>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/50"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[11px] font-mono px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons: Details + Live Site + GitHub */}
        <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2.5">
          <Link to={`/projects/${project.id}`} className="flex-1">
            <Button
              variant="secondary"
              size="sm"
              icon={ArrowUpRight}
              iconPosition="right"
              className="w-full justify-between font-mono"
            >
              {t('projects.viewDetails', { title: project.title })}
            </Button>
          </Link>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={t('projects.liveDemo')}
              aria-label={`${project.title} — ${t('projects.liveDemo')}`}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={repoLabel}
              aria-label={`${project.title} — ${repoLabel}`}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-white text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <RepoIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
};
