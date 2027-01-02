import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { m } from 'framer-motion';
import { MessageSquare, Mail, Copy, Check } from 'lucide-react';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Button } from '../../../shared/components/ui/Button';
import { SocialLinksBar } from '../../../shared/components/ui/SocialLinksBar';
import { ContactForm } from './ContactForm';
import { personalInfo, getWhatsAppLink } from '../../../shared/constants/personalInfo';

const PROJECT_TYPES = [
  { id: 'web', label: { fr: 'Site web / Vitrine', en: 'Website / Landing' } },
  { id: 'mobile', label: { fr: 'Application mobile', en: 'Mobile app' } },
  { id: 'fullstack', label: { fr: 'App Full-Stack / API', en: 'Full-Stack / API' } },
  { id: 'design', label: { fr: 'UI/UX Design', en: 'UI/UX Design' } },
  { id: 'other', label: { fr: 'Audit / Autre', en: 'Audit / Other' } },
];

export const ContactSection = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [projectType, setProjectType] = useState('web');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const selectedLabel =
    PROJECT_TYPES.find((item) => item.id === projectType)?.label[currentLang] || '';

  const whatsappMessage =
    currentLang === 'en'
      ? `Hello Yoann, I’d like to discuss a "${selectedLabel}" project.`
      : `Bonjour Yoann, je souhaite discuter d’un projet de type "${selectedLabel}".`;

  const handleCopyEmail = () => {
    if (!personalInfo.email) return;
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#0B1324] via-[#071022] to-[#050A14] border border-[#1A2B4C] p-7 sm:p-10 lg:p-14 text-white shadow-2xl">
            {/* Ambient cyan glow */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-24 -right-24 w-96 h-96 bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-24 -left-24 w-80 h-80 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Big headline + project type chips + direct WhatsApp & Email */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-4">
                  <span className="w-6 h-px bg-cyan-400" aria-hidden="true" />
                  <span>{currentLang === 'fr' ? 'Démarrons un projet' : 'Start a project'}</span>
                </div>

                <h2
                  className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] mb-5"
                  style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.85rem)' }}
                >
                  {currentLang === 'fr' ? (
                    <>
                      Parlons de votre prochain{' '}
                      <span className="font-serif italic font-normal text-cyan-400 pr-1">
                        produit
                      </span>
                      .
                    </>
                  ) : (
                    <>
                      Let’s build your next{' '}
                      <span className="font-serif italic font-normal text-cyan-400 pr-1">
                        product
                      </span>
                      .
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg mb-8">
                  {currentLang === 'fr'
                    ? 'Choisissez votre type de projet et contactez-moi directement sur WhatsApp, par e-mail ou via le formulaire.'
                    : 'Pick your project type and reach out directly on WhatsApp, by email, or via the form.'}
                </p>

                {/* Project Type Selector */}
                <div className="mb-8">
                  <span className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    {currentLang === 'fr' ? 'Type de projet' : 'Project type'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((item) => {
                      const isActive = projectType === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setProjectType(item.id)}
                          className={`relative min-h-10 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                            isActive
                              ? 'text-[#050A14] border-cyan-400 font-semibold'
                              : 'bg-white/5 text-slate-200 border-white/15 hover:border-cyan-400/60'
                          }`}
                        >
                          {isActive && (
                            <m.span
                              layoutId="contactTypePill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/25 -z-0"
                            />
                          )}
                          <span className="relative z-10">{item.label[currentLang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Direct Actions */}
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mb-8">
                  <a
                    href={getWhatsAppLink(currentLang, whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="whatsapp" size="lg" icon={MessageSquare} className="w-full sm:w-auto">
                      WhatsApp ({personalInfo.whatsappFormatted})
                    </Button>
                  </a>

                  {personalInfo.email && (
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="inline-flex items-center gap-2 min-h-12 px-5 rounded-full border border-white/15 bg-white/5 hover:border-cyan-400/60 text-sm font-medium text-white transition-colors break-all"
                      >
                        <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{personalInfo.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={currentLang === 'fr' ? 'Copier l’adresse e-mail' : 'Copy email address'}
                        className="min-h-12 min-w-12 rounded-full border border-white/15 bg-white/5 hover:border-cyan-400/60 flex items-center justify-center text-slate-200 transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedEmail ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <SocialLinksBar size="sm" />
              </div>

              {/* Right: Form card */}
              <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#08101E] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1A2B4C] shadow-xl">
                <h3 className="text-lg font-bold mb-1">
                  {currentLang === 'fr' ? 'Envoyer un message' : 'Send a message'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                  {currentLang === 'fr'
                    ? `Catégorie sélectionnée : ${selectedLabel}`
                    : `Selected category: ${selectedLabel}`}
                </p>
                <ContactForm selectedProjectType={projectType} />
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
