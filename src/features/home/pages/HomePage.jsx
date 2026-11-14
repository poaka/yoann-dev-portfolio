import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../../about/components/AboutSection';
import { SkillsSection } from '../../skills/components/SkillsSection';
import { ProjectsSection } from '../../projects/components/ProjectsSection';
import { ServicesSection } from '../../services/components/ServicesSection';
import { ResumeSection } from '../../resume/components/ResumeSection';
import { BlogSection } from '../../blog/components/BlogSection';
import { TestimonialsSection } from '../../testimonials/components/TestimonialsSection';
import { ContactSection } from '../../contact/components/ContactSection';

export const HomePage = () => {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <ResumeSection />
      <BlogSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
};
