import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation resources directly for instant, flicker-free rendering
import frTranslation from '../../../public/locales/fr/translation.json';
import enTranslation from '../../../public/locales/en/translation.json';

export const LANG_STORAGE_KEY = 'yoann_dev_lang';

const resources = {
  fr: {
    translation: frTranslation,
  },
  en: {
    translation: enTranslation,
  },
};

const normalizeLang = (raw) => {
  if (!raw || typeof raw !== 'string') return null;
  const lower = raw.toLowerCase().trim();
  if (lower.startsWith('fr')) return 'fr';
  if (lower.startsWith('en')) return 'en';
  return null;
};

/**
 * Detect preferred browser language directly from navigator.languages / navigator.language.
 * Returns 'fr' when the user's browser prioritizes French, 'en' when English.
 */
export const detectBrowserLanguage = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'fr';
  }

  const candidates = [
    ...(Array.isArray(navigator.languages) ? navigator.languages : []),
    navigator.language,
    navigator.userLanguage,
  ].filter(Boolean);

  for (const candidate of candidates) {
    const matched = normalizeLang(candidate);
    if (matched) return matched;
  }

  return 'fr';
};

/**
 * Resolve initial language:
 * 1) Optional ?lang= / ?lng= query parameter
 * 2) Explicit user choice persisted in localStorage (set only when user toggles FR/EN)
 * 3) Live browser language (navigator.languages / navigator.language)
 */
export const resolveInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const queryLang = normalizeLang(params.get('lang') || params.get('lng'));
    if (queryLang) return queryLang;

    try {
      const savedLang = normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
      if (savedLang) return savedLang;
    } catch {
      // Ignore storage access restrictions
    }
  }

  return detectBrowserLanguage();
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fr',
    fallbackLng: 'fr',
    supportedLngs: ['fr', 'en'],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    interpolation: {
      escapeValue: false, // React already safeguards against XSS
    },
  });

export default i18n;
