import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Mail, MapPin, Copy, Check } from 'lucide-react';
import { SectionHeading } from '../../../shared/components/ui/SectionHeading';
import { SpotlightCard } from '../../../shared/components/ui/SpotlightCard';
import { MotionReveal } from '../../../shared/components/ui/MotionReveal';
import { Button } from '../../../shared/components/ui/Button';
import { SocialLinksBar } from '../../../shared/components/ui/SocialLinksBar';
import { ContactForm } from './ContactForm';
import { personalInfo, getWhatsAppLink } from '../../../shared/constants/personalInfo';

export const ContactSection = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyWhatsApp = () => {
    navigator.clipboard.writeText(personalInfo.whatsappFormatted);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyEmail = () => {
    if (!personalInfo.email) return;
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#070B14] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            tag={t('contact.sectionTag')}
            title={t('contact.title')}
            subtitle={t('contact.subtitle')}
            align="center"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          {/* Left Column: Direct Communication Channels */}
          <MotionReveal className="lg:col-span-5 space-y-6">
            {/* Primary Channel: WhatsApp Hero Spotlight Box */}
            <SpotlightCard className="p-7 border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-transparent to-transparent">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white">
                    {t('contact.whatsappDirect')}
                  </h3>
                  <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                    {personalInfo.whatsappFormatted}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {t('contact.whatsappDesc')}
              </p>

              <div className="flex items-center gap-3">
                <a
                  href={getWhatsAppLink(currentLang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="whatsapp" size="md" className="w-full justify-center font-mono">
                    {t('contact.openWhatsapp')}
                  </Button>
                </a>

                <button
                  onClick={handleCopyWhatsApp}
                  aria-label={t('contact.copyNumber')}
                  title={copiedPhone ? t('common.copied') : t('contact.copyNumber')}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </SpotlightCard>

            {/* Professional Email Box */}
            <SpotlightCard className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                      {t('contact.emailLabel')}
                    </h4>
                    {personalInfo.email ? (
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-xs sm:text-sm font-mono text-blue-600 dark:text-blue-400 hover:underline break-all"
                      >
                        {personalInfo.email}
                      </a>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {t('contact.emailPending')}
                      </p>
                    )}
                  </div>
                </div>

                {personalInfo.email && (
                  <button
                    onClick={handleCopyEmail}
                    aria-label={t('contact.copyEmail')}
                    title={copiedEmail ? t('common.copied') : t('contact.copyEmail')}
                    className="min-h-11 min-w-11 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-slate-600 dark:text-slate-300 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </SpotlightCard>

            {/* Location & Time Zone */}
            <SpotlightCard className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    {t('contact.locationLabel')}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {t('contact.locationVal')}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            {/* Social Media Links with Icons */}
            <SpotlightCard className="p-6">
              <span className="block text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3.5 font-semibold">
                {t('contact.socialsTitle')}
              </span>
              <SocialLinksBar showLabels size="sm" />
            </SpotlightCard>
          </MotionReveal>

          {/* Right Column: Interactive Form */}
          <MotionReveal className="lg:col-span-7">
            <SpotlightCard className="p-8 sm:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold font-sans text-slate-900 dark:text-white mb-2 tracking-tight">
                {t('contact.formTitle')}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 font-normal">
                {t('contact.formSubtitle')}
              </p>
              <ContactForm />
            </SpotlightCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
