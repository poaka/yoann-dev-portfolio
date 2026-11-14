import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { SeoMetadata } from '../shared/components/SeoMetadata';
import { ThemeProvider } from './providers/ThemeProvider';
import { I18nProvider } from './providers/I18nProvider';
import { ScrollToTop } from '../shared/components/layout/ScrollToTop';
import { Navbar } from '../shared/components/layout/Navbar';
import { Footer } from '../shared/components/layout/Footer';
import { FloatingWhatsApp } from '../shared/components/layout/FloatingWhatsApp';
import { AppRoutes } from './routes/AppRoutes';

export default function App({ router: Router = BrowserRouter, location }) {
  return (
      <ThemeProvider>
      <I18nProvider>
        <Router {...(location ? { location } : {})}>
          <SeoMetadata />
          <ScrollToTop />
          <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060913] dark:text-slate-100 selection:bg-blue-600 selection:text-white transition-colors duration-200 bg-noise">
            <Navbar />
            <a className="skip-link" href="#main-content">Aller au contenu principal</a>
            <main id="main-content" tabIndex={-1} className="flex-grow pt-20">
              <AppRoutes />
            </main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </Router>
      </I18nProvider>
    </ThemeProvider>
  );
}

