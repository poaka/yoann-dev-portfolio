import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { ProjectMockup } from './ProjectMockup';

export const ProjectCard = ({ project }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  return (
    <article className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C] transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/40 dark:hover:border-cyan-400/50 hover:shadow-xl hover:shadow-blue-900/10 dark:hover:shadow-cyan-500/10">
      <Link to={`/projects/${project.id}`} className="block relative overflow-hidden">
        <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          <ProjectMockup project={project} size="card" />
        </div>
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#050A14]/75 backdrop-blur-md text-cyan-300 border border-white/15">
          {project.category === 'mobile' ? 'Mobile' : 'Web'}
        </span>
      </Link>

      <div className="p-6 flex flex-col flex-grow justify-between gap-5">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
            <Link
              to={`/projects/${project.id}`}
              className="hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {project.tagline[currentLang]}
          </p>
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-3">
            {project.role[currentLang]}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#111D35] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1A2B4C]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-[#1A2B4C] flex items-center justify-between gap-2">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-cyan-400 hover:underline"
          >
            <span>{currentLang === 'fr' ? 'Voir le détail' : 'View details'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                className="p-2 rounded-full border border-slate-200 dark:border-[#1A2B4C] text-slate-600 dark:text-slate-300 hover:border-blue-600 dark:hover:border-cyan-400 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} Demo`}
                className="p-2 rounded-full border border-slate-200 dark:border-[#1A2B4C] text-slate-600 dark:text-slate-300 hover:border-blue-600 dark:hover:border-cyan-400 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
