import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Gitlab,
  CheckCircle2,
  MessageSquare,
  Layers,
  Briefcase,
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import { ProjectMockup } from '../components/ProjectMockup';
import { Button } from '../../../shared/components/ui/Button';
import { Badge } from '../../../shared/components/ui/Badge';
import { Card } from '../../../shared/components/ui/Card';
import { getWhatsAppLink } from '../../../shared/constants/personalInfo';

export const ProjectDetailPage = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <section aria-labelledby="project-missing-title" className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 id="project-missing-title" className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
          {t('projects.notFound')}
        </h1>
        <Link to="/#projects">
          <Button variant="primary" icon={ArrowLeft}>
            {t('projects.backToProjects')}
          </Button>
        </Link>
      </section>
    );
  }

  const projectWhatsAppMsg =
    currentLang === 'fr'
      ? `Bonjour Yoann, j'ai vu votre projet "${project.title}" sur votre portfolio et je souhaite en discuter.`
      : `Hello Yoann, I saw your project "${project.title}" on your portfolio and I would like to discuss it.`;

  const projectWhatsAppUrl = getWhatsAppLink(currentLang, projectWhatsAppMsg);
  const isGitlabRepo = project.repoUrl?.includes('gitlab.com');
  const RepoIcon = isGitlabRepo ? Gitlab : Github;
  const repoLinkLabel = isGitlabRepo ? t('projects.gitlabLinkLabel') : t('projects.githubLinkLabel');

  return (
    <article className="py-12 md:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link to="/#projects" className="inline-block mb-8">
        <Button variant="ghost" size="sm" icon={ArrowLeft}>
          {t('projects.backToProjects')}
        </Button>
      </Link>

      {/* Header Info */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={project.isConcept ? 'purple' : 'accent'} size="sm">
            {project.isConcept ? t('projects.demoBadge') : t('projects.clientBadge')}
          </Badge>
          <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            {project.category}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4 font-sans">
          {project.title}
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {project.tagline[currentLang]}
        </p>
      </header>

      {/* Large Mockup / Real Screenshot Showcase */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl mb-12">
        <ProjectMockup project={project} size="detail" />
      </div>

      {/* Grid Layout: Details & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-10">
          {/* Detailed Description */}
          <div>
            <h2 className="text-xl font-bold font-sans text-slate-900 dark:text-white mb-4">
              {t('projects.overviewTitle')}
            </h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base">
              {project.description[currentLang]}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h2 className="text-xl font-bold font-sans text-slate-900 dark:text-white mb-4">
              {t('projects.keyFeatures')}
            </h2>
            <ul className="space-y-3">
              {project.features[currentLang].map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar Info & CTAs */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5">{t('projects.projectInfo')}</h2>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-500" />
              <span>{t('projects.role')}</span>
            </h3>
            <p className="text-sm font-medium text-slate-900 dark:text-white mb-6">
              {project.role[currentLang]}
            </p>

            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-500" />
              <span>{t('projects.technologiesUsed')}</span>
            </h3>
            <div className="flex flex-wrap gap-1.5 mb-8">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="space-y-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button
                    variant="primary"
                    size="md"
                    icon={ExternalLink}
                    className="w-full justify-center"
                  >
                    {t('projects.liveLinkLabel')}
                  </Button>
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button
                    variant="outline"
                    size="md"
                    icon={RepoIcon}
                    className="w-full justify-center"
                  >
                    {repoLinkLabel}
                  </Button>
                </a>
              )}

              <a
                href={projectWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button
                  variant="whatsapp"
                  size="md"
                  icon={MessageSquare}
                  className="w-full justify-center"
                >
                  {t('projects.discussProject')}
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </article>
  );
};
