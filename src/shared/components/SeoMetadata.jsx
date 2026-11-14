import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { findSeoPage, OG_IMAGE_ALT, OG_IMAGE_URL, SITE_URL } from '../seo/seoPages';
import { buildStructuredData } from '../seo/structuredData';
import { personalInfo } from '../constants/personalInfo';
import { projectsData } from '../../features/projects/data/projectsData';

const setMeta = (selector, attributes, content) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

export const SeoMetadata = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = findSeoPage(pathname);
    const pageUrl = page.noindex ? `${SITE_URL}${pathname}` : `${SITE_URL}${page.path}`;
    document.title = page.title;
    setMeta('meta[name="description"]', { name: 'description' }, page.description);
    setMeta('meta[property="og:type"]', { property: 'og:type' }, page.type);
    setMeta('meta[property="og:locale"]', { property: 'og:locale' }, 'fr_FR');
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, 'Yoann_DEV');
    setMeta('meta[property="og:title"]', { property: 'og:title' }, page.title);
    setMeta('meta[property="og:description"]', { property: 'og:description' }, page.description);
    setMeta('meta[property="og:url"]', { property: 'og:url' }, pageUrl);
    setMeta('meta[property="og:image"]', { property: 'og:image' }, OG_IMAGE_URL);
    setMeta('meta[property="og:image:width"]', { property: 'og:image:width' }, '1200');
    setMeta('meta[property="og:image:height"]', { property: 'og:image:height' }, '630');
    setMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, OG_IMAGE_ALT);
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, page.title);
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, page.description);
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, OG_IMAGE_URL);
    setMeta('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, OG_IMAGE_ALT);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (page.noindex) {
      canonical?.remove();
      setMeta('meta[name="robots"]', { name: 'robots' }, 'noindex,follow');
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = pageUrl;
      document.head.querySelector('meta[name="robots"]')?.remove();
    }

    let structuredData = document.head.querySelector('script[data-seo-jsonld]');
    const schema = buildStructuredData({ page, siteUrl: SITE_URL, personalInfo, projectsData });
    if (schema) {
      if (!structuredData) {
        structuredData = document.createElement('script');
        structuredData.type = 'application/ld+json';
        structuredData.dataset.seoJsonld = 'true';
        document.head.appendChild(structuredData);
      }
      structuredData.textContent = JSON.stringify(schema);
    } else {
      structuredData?.remove();
    }

    if (page.type === 'article' && page.publishedTime) {
      setMeta('meta[property="article:published_time"]', { property: 'article:published_time' }, page.publishedTime);
    } else {
      document.head.querySelector('meta[property="article:published_time"]')?.remove();
    }
  }, [pathname]);

  return null;
};
