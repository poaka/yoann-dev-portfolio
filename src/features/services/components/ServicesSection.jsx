import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Smartphone, Cpu, Layout, Gauge, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { servicesData } from '../data/servicesData';

const iconMap = { Globe, Smartphone, Cpu, Layout, Gauge };

export const ServicesSection = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  return (
    <section id="services" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={currentLang === 'fr' ? 'Services' : 'Services'}
            title={
              currentLang === 'fr'
                ? 'Comment je peux vous aider.'
                : 'How I can help.'
            }
            subtitle={
              currentLang === 'fr'
                ? 'Des interventions ciblées, du prototype jusqu’au déploiement en production.'
                : 'Focused engagements from prototype through production launch.'
            }
          />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <MotionReveal key={service.id} delay={index * 0.05}>
                <article className="group flex flex-col justify-between h-full p-7 rounded-3xl bg-white dark:bg-[#0B1324] border border-slate-200 dark:border-[#1A2B4C] transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/40 dark:hover:border-cyan-400/50">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-blue-100/80 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-400 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5">
                      {service.title[currentLang]}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                      {service.description[currentLang]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 dark:border-[#1A2B4C] flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {service.deliverables[currentLang][0]}
                    </span>
                    <a
                      href="#contact"
                      aria-label={`${service.title[currentLang]} — Contact`}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-blue-700 dark:hover:bg-cyan-400 hover:text-white dark:hover:text-[#050A14] transition-colors shrink-0 ml-2"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
