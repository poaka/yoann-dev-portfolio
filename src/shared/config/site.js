/**
 * Single source of truth for the site's canonical domain URL.
 * When you buy your `.dev` domain, update DEFAULT_SITE_URL below
 * (or set VITE_SITE_URL in your Vercel environment variables).
 */
const DEFAULT_SITE_URL = 'https://yoann-dev-portfolio.vercel.app';

const envSiteUrl =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_SITE_URL
    : typeof process !== 'undefined' && process.env
      ? process.env.VITE_SITE_URL
      : '';

export const SITE_URL = (envSiteUrl || DEFAULT_SITE_URL).replace(/\/+$/, '');
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = 'Portfolio de Yoann, développeur web et mobile à Yaoundé, Cameroun';
