import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { Button } from '../../../shared/components/ui/Button';
import { sendContactMessage } from '../services/contactService';
import { getWhatsAppLink } from '../../../shared/constants/personalInfo';

const FIELD_LIMITS = { fullName: 120, email: 254, subject: 150, message: 5000 };

export const ContactForm = ({ selectedProjectType = 'web' }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'fr';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    projectType: selectedProjectType,
    message: '',
  });

  useEffect(() => {
    setFormData((prev) => ({ ...prev, projectType: selectedProjectType }));
  }, [selectedProjectType]);

  const [errors, setErrors] = useState({});
  const [website, setWebsite] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null);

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
          projectType: selectedProjectType,
          message: '',
        });
      } else {
        setStatus('no_backend');
      }
    } catch {
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  const generateWhatsAppUrl = () => {
    const body =
      currentLang === 'en'
        ? `Hello Yoann,\n\nI am reaching out regarding: ${formData.subject}\nProject Type: ${formData.projectType}\nName: ${formData.fullName}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        : `Bonjour Yoann,\n\nJe vous contacte au sujet de : ${formData.subject}\nType de projet : ${formData.projectType}\nNom : ${formData.fullName}\nEmail : ${formData.email}\n\nMessage :\n${formData.message}`;
    return getWhatsAppLink(currentLang, body);
  };

  const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#050A14] border text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors ${
      hasError ? 'border-red-500' : 'border-slate-200 dark:border-[#1A2B4C]'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-full-name" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-1.5">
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
            className={inputClass(errors.fullName)}
          />
          {errors.fullName && (
            <p id="contact-full-name-error" className="mt-1 text-xs text-red-600 dark:text-red-400 font-mono">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-1.5">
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
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1 text-xs text-red-600 dark:text-red-400 font-mono">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-1.5">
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
          className={inputClass(errors.subject)}
        />
        {errors.subject && (
          <p id="contact-subject-error" className="mt-1 text-xs text-red-600 dark:text-red-400 font-mono">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold mb-1.5">
          {t('contact.form.message')} *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={formData.message}
          maxLength={FIELD_LIMITS.message}
          onChange={handleChange}
          placeholder={t('contact.form.messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${inputClass(errors.message)} resize-y`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs text-red-600 dark:text-red-400 font-mono">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'success' && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{t('contact.form.success')}</span>
        </div>
      )}

      {status === 'no_backend' && (
        <div className="p-4 rounded-xl bg-blue-50 dark:bg-[#111D35] border border-blue-200 dark:border-cyan-400/30 text-blue-900 dark:text-slate-200 text-sm space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-blue-600 dark:text-cyan-400" />
            <p>{t('contact.form.emailNotice')}</p>
          </div>
          <a href={generateWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-block">
            <Button variant="whatsapp" size="sm" icon={MessageSquare}>
              {t('contact.form.sendViaWhatsapp')}
            </Button>
          </a>
        </div>
      )}

      {status === 'error' && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{t('contact.form.error')}</span>
        </div>
      )}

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
