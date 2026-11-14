import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LayoutGrid, Globe, Smartphone, Sparkles, Github, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Button } from '../../../shared/components/ui/Button';
import { ProjectCard } from './ProjectCard';
import { projectsData } from '../data/projectsData';
import { personalInfo } from '../../../shared/constants/personalInfo';

export const ProjectsSection = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: t('projects.filterAll'), icon: LayoutGrid },
    { id: 'web', label: t('projects.filterWeb'), icon: Globe },
    { id: 'mobile', label: t('projects.filterMobile'), icon: Smartphone },
    { id: 'concepts', label: t('projects.filterConcepts'), icon: Sparkles },
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'concepts') return project.isConcept;
    return project.category === filter && !project.isConcept;
  });

  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#070B14] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={t('projects.sectionTag')}
            title={t('projects.title')}
            subtitle={t('projects.subtitle')}
            align="center"
          />
        </MotionReveal>

        {/* Filter Pills with Framer Motion Spring */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-14">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative flex min-h-11 items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer z-10 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <div
                    className="absolute inset-0 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/30 -z-10"
                  />
                )}
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <div
                key={project.id}
              >
                <ProjectCard project={project} />
              </div>
            ))}
        </div>

        {/* Bottom CTA to Full GitHub Profile */}
        <MotionReveal className="mt-14 flex justify-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="lg"
              icon={Github}
              iconPosition="left"
              className="font-mono"
            >
              <span>{t('projects.allGithubCta')}</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </a>
        </MotionReveal>
      </div>
    </section>
  );
};
