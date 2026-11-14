import React, { useEffect } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import i18n, { LANG_STORAGE_KEY, detectBrowserLanguage, resolveInitialLanguage } from './i18n';

const DocumentLangSync = () => {
  const { i18n: i18nInstance } = useTranslation();

  useEffect(() => {
    const lang = i18nInstance.language?.startsWith('en') ? 'en' : 'fr';
    document.documentElement.lang = lang;
  }, [i18nInstance.language]);

  // Restore browser or saved language only after the French HTML has hydrated.
  useEffect(() => {
    const initialLang = resolveInitialLanguage();
    if (i18nInstance.language !== initialLang) i18nInstance.changeLanguage(initialLang);
  }, [i18nInstance]);

  // Follow browser language changes if the visitor hasn't manually pinned FR/EN
  useEffect(() => {
    const handleBrowserLangChange = () => {
      try {
        if (window.localStorage.getItem(LANG_STORAGE_KEY)) return;
      } catch {
        // Ignore storage errors
      }
      const nextLang = detectBrowserLanguage();
      if (i18nInstance.language !== nextLang) {
        i18nInstance.changeLanguage(nextLang);
      }
    };

    window.addEventListener('languagechange', handleBrowserLangChange);
    return () => window.removeEventListener('languagechange', handleBrowserLangChange);
  }, [i18nInstance]);

  return null;
};

export const I18nProvider = ({ children }) => {
  return (
    <I18nextProvider i18n={i18n}>
      <DocumentLangSync />
      {children}
    </I18nextProvider>
  );
};
