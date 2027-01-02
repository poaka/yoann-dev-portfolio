import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { TechMarquee } from '../components/TechMarquee';
import { ProjectsSection } from '../../projects/components/ProjectsSection';
import { SkillsSection } from '../../skills/components/SkillsSection';
import { ServicesSection } from '../../services/components/ServicesSection';
import { ResumeSection } from '../../resume/components/ResumeSection';
import { TestimonialsSection } from '../../testimonials/components/TestimonialsSection';
import { BlogSection } from '../../blog/components/BlogSection';
import { ContactSection } from '../../contact/components/ContactSection';

export const HomePage = () => {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TechMarquee />
      <ProjectsSection />
      <SkillsSection />
      <ServicesSection />
      <ResumeSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
    </div>
  );
};
