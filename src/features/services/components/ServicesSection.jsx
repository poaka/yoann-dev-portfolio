import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Smartphone, Cpu, Layout, Gauge, Check, ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Button } from '../../../shared/components/ui/Button';
import { servicesData } from '../data/servicesData';
import { personalInfo } from '../../../shared/constants/personalInfo';

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  Layout,
  Gauge,
};

export const ServicesSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-[#060913] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <MotionReveal>
          <SectionHeading
            tag={t('services.sectionTag')}
            title={t('services.title')}
            subtitle={t('services.subtitle')}
            align="center"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.icon] || Globe;
            const quoteMsg = currentLang === 'fr'
              ? `Bonjour Yoann, je souhaite demander un devis pour votre prestation : "${service.title.fr}".`
              : `Hello Yoann, I would like to request a quote for your service: "${service.title.en}".`;
            const quoteUrl = `https://wa.me/${personalInfo.whatsapp}?text=${encodeURIComponent(quoteMsg)}`;

            return (
              <MotionReveal key={service.id} delay={idx * 0.08}>
                <SpotlightCard
                  className="p-8 flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white mb-3 tracking-tight">
                      {service.title[currentLang]}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-normal">
                      {service.description[currentLang]}
                    </p>

                    <div className="space-y-2.5 mb-8">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold block mb-2">
                        {t('services.deliverables')} :
                      </span>
                      {service.deliverables[currentLang].map((deliv, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                          <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80">
                    <a
                      href={quoteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <Button
                        variant="primary"
                        size="sm"
                        icon={MessageSquare}
                        className="w-full justify-center font-mono text-xs"
                      >
                        {t('services.requestQuote')}
                      </Button>
                    </a>
                  </div>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
