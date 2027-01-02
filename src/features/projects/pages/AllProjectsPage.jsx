import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, LayoutGrid, Globe, Smartphone, Github } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { Button } from '../../../shared/components/ui/Button';
import { ProjectCard } from '../components/ProjectCard';
import { projectsData } from '../data/projectsData';
import { personalInfo } from '../../../shared/constants/personalInfo';

export const AllProjectsPage = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [filter, setFilter] = useState('all');

  const tabs = [
    { id: 'all', label: currentLang === 'fr' ? `Tous (${projectsData.length})` : `All (${projectsData.length})`, icon: LayoutGrid },
    { id: 'web', label: 'Web', icon: Globe },
    { id: 'mobile', label: 'Mobile', icon: Smartphone },
  ];

  const filtered = projectsData.filter((project) =>
    filter === 'all' ? true : project.category === filter
  );

  return (
    <div className="py-12 md:py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentLang === 'fr' ? 'Retour à l’accueil' : 'Back to home'}</span>
        </Link>

        <SectionHeading
          tag={currentLang === 'fr' ? 'Catalogue complet' : 'Full archive'}
          title={currentLang === 'fr' ? 'Tous mes projets.' : 'All my projects.'}
          subtitle={
            currentLang === 'fr'
              ? 'Les 5 projets phares avec captures ainsi que mes autres réalisations web, mobile et full-stack.'
              : 'All 5 flagship projects with screenshots alongside my other web, mobile, and full-stack work.'
          }
        />

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-2 min-h-11 px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-700 dark:bg-cyan-400 text-white dark:text-[#050A14] shadow-md'
                    : 'bg-white dark:bg-[#0B1324] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1A2B4C] hover:border-blue-600 dark:hover:border-cyan-400/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg" icon={Github}>
              {currentLang === 'fr' ? 'Voir mon profil GitHub' : 'Visit my GitHub profile'}
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};
