import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Button } from '../../../shared/components/ui/Button';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { projectsData } from '../data/projectsData';

export const ProjectsSection = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  // Top 5 flagship projects with real screenshots
  const featuredProjects = projectsData.filter((project) => Boolean(project.image)).slice(0, 5);
  const remainingCount = projectsData.length - featuredProjects.length;

  return (
    <section id="projects" className="py-24 md:py-32 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={currentLang === 'fr' ? 'Sélection' : 'Selected work'}
            title={
              currentLang === 'fr'
                ? 'Projets phares.'
                : 'Featured projects.'
            }
            subtitle={
              currentLang === 'fr'
                ? 'Cinq réalisations concrètes livrées avec vraies captures, code source et liens de démonstration.'
                : 'Five real-world products shipped with live screenshots, source code, and demos.'
            }
            action={
              <Link to="/projects">
                <Button variant="outline" size="md" icon={ArrowRight} iconPosition="right">
                  {currentLang === 'fr'
                    ? `Voir les ${projectsData.length} projets`
                    : `View all ${projectsData.length} projects`}
                </Button>
              </Link>
            }
          />
        </MotionReveal>

        {/* Stacked showcase */}
        <div className="flex flex-col gap-8 lg:gap-10">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={index}
              total={featuredProjects.length}
            />
          ))}
        </div>

        {/* Archive CTA */}
        <MotionReveal className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C]">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {currentLang === 'fr'
                ? `Et ${remainingCount} autres projets à explorer`
                : `Plus ${remainingCount} more projects to explore`}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {currentLang === 'fr'
                ? 'AgroLink Full-Stack, AgroLink CM, TaskFlow et Job-App Locator sur une page dédiée.'
                : 'AgroLink Full-Stack, AgroLink CM, TaskFlow, and Job-App Locator on a dedicated page.'}
            </p>
          </div>
          <Link to="/projects" className="shrink-0 w-full sm:w-auto">
            <Button variant="primary" size="md" icon={ArrowRight} iconPosition="right" className="w-full sm:w-auto">
              {currentLang === 'fr' ? 'Explorer tous les projets' : 'Browse all projects'}
            </Button>
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
};
