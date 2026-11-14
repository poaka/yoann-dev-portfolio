import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { Button } from '../../../shared/components/ui/Button';
import { sendContactMessage } from '../services/contactService';
import { getWhatsAppLink } from '../../../shared/constants/personalInfo';

const FIELD_LIMITS = { fullName: 120, email: 254, subject: 150, message: 5000 };

export const ContactForm = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    projectType: 'web',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [website, setWebsite] = useState(''); // Honeypot for basic bot filtering
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'no_backend' | 'error'

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) {
      errs.fullName = t('contact.form.validation.nameRequired');
    } else if (formData.fullName.length > FIELD_LIMITS.fullName) {
      errs.fullName = t('contact.form.validation.nameTooLong');
    }
    if (!formData.email.trim()) {
      errs.email = t('contact.form.validation.emailRequired');
    } else if (formData.email.length > FIELD_LIMITS.email) {
      errs.email = t('contact.form.validation.emailTooLong');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = t('contact.form.validation.emailInvalid');
    }
    if (!formData.subject.trim()) {
      errs.subject = t('contact.form.validation.subjectRequired');
    } else if (formData.subject.length > FIELD_LIMITS.subject) {
      errs.subject = t('contact.form.validation.subjectTooLong');
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = t('contact.form.validation.messageMin');
    } else if (formData.message.length > FIELD_LIMITS.message) {
      errs.message = t('contact.form.validation.messageTooLong');
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (website.trim()) return;
    if (!validate()) return;

    setIsLoading(true);
    setStatus(null);

    try {
      const result = await sendContactMessage(formData);
      if (result.success) {
        setStatus('success');
        setFormData({
          fullName: '',
          email: '',
          subject: '',
          projectType: 'web',
          message: '',
        });
      } else {
        setStatus('no_backend');
      }
    } catch (err) {
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  // Pre-fill bilingual message for WhatsApp transfer
  const generateWhatsAppUrl = () => {
    const body =
      currentLang === 'en'
        ? `Hello Yoann,\n\nI am reaching out regarding: ${formData.subject}\nProject Type: ${formData.projectType}\nName: ${formData.fullName}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        : `Bonjour Yoann,\n\nJe vous contacte au sujet de : ${formData.subject}\nType de projet : ${formData.projectType}\nNom : ${formData.fullName}\nEmail : ${formData.email}\n\nMessage :\n${formData.message}`;
    return getWhatsAppLink(currentLang, body);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {/* Full Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-full-name" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-2">
            {t('contact.form.fullName')} *
          </label>
          <input
            id="contact-full-name"
            type="text"
            name="fullName"
            value={formData.fullName}
            maxLength={FIELD_LIMITS.fullName}
            onChange={handleChange}
            placeholder={t('contact.form.fullNamePlaceholder')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
            className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A101D] border text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
              errors.fullName ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
            }`}
          />
          {errors.fullName && (
            <p id="contact-full-name-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300 font-mono">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-2">
            {t('contact.form.email')} *
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={formData.email}
            maxLength={FIELD_LIMITS.email}
            onChange={handleChange}
            placeholder={t('contact.form.emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A101D] border text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
              errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300 font-mono">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Subject & Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-2">
            {t('contact.form.subject')} *
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={formData.subject}
            maxLength={FIELD_LIMITS.subject}
            onChange={handleChange}
            placeholder={t('contact.form.subjectPlaceholder')}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A101D] border text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
              errors.subject ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
            }`}
          />
          {errors.subject && (
            <p id="contact-subject-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300 font-mono">{errors.subject}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-project-type" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-2">
            {t('contact.form.projectType')}
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A101D] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          >
            <option value="web">{t('contact.form.typeWeb')}</option>
            <option value="mobile">{t('contact.form.typeMobile')}</option>
            <option value="fullstack">{t('contact.form.typeFullstack')}</option>
            <option value="design">{t('contact.form.typeDesign')}</option>
            <option value="other">{t('contact.form.typeOther')}</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-2">
          {t('contact.form.message')} *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={formData.message}
          maxLength={FIELD_LIMITS.message}
          onChange={handleChange}
          placeholder={t('contact.form.messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A101D] border text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-y ${
            errors.message ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300 font-mono">{errors.message}</p>
        )}
      </div>

      {/* Status Messages */}
      {status === 'success' && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{t('contact.form.success')}</span>
        </div>
      )}

      {status === 'no_backend' && (
        <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200 text-sm space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-blue-500" />
            <p>{t('contact.form.emailNotice')}</p>
          </div>
          <div>
            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button variant="whatsapp" size="sm" icon={MessageSquare}>
                {t('contact.form.sendViaWhatsapp')}
              </Button>
            </a>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{t('contact.form.error')}</span>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isLoading}
        icon={Send}
        className="w-full sm:w-auto"
      >
        {isLoading ? t('contact.form.submitting') : t('contact.form.submit')}
      </Button>
    </form>
  );
};
