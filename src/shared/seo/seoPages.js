import { SITE_URL, OG_IMAGE_URL, OG_IMAGE_ALT } from '../config/site.js';

export { SITE_URL, OG_IMAGE_URL, OG_IMAGE_ALT };

export const seoPages = [
  { path: '/', title: 'Développeur web et mobile à Yaoundé | Yoann, Cameroun', description: 'Développeur web et mobile à Yaoundé, je conçois des sites et applications pour les entreprises au Cameroun. Découvrez mes projets, services et compétences.', type: 'website' },
  { path: '/projects', title: 'Tous mes projets web et mobile | Yoann_DEV', description: 'Parcourez l’ensemble des projets web, mobile et full-stack réalisés par Yoann à Yaoundé : Flutter, React, Node.js, Supabase et PostgreSQL.', type: 'website' },
  { path: '/projects/fixerpro237', title: 'FIXERPRO237 : application mobile au Cameroun | Yoann', description: 'Découvrez FIXERPRO237, application mobile de mise en relation entre clients et techniciens au Cameroun, conçue avec Flutter, React et Supabase par Yoann.', type: 'website' },
  { path: '/projects/desseevent', title: 'DESSEEVENT : site web événementiel à Kribi | Yoann', description: 'Découvrez DESSEEVENT, site web réalisé pour une agence événementielle à Kribi : vitrine, galerie et demande de devis conçues par Yoann au Cameroun.', type: 'website' },
  { path: '/projects/digital-kartel-academy', title: 'Digital Kartel Academy : plateforme de formation | Yoann', description: 'Découvrez Digital Kartel Academy, site web React et Tailwind CSS pour un centre de formation digitale à Yaoundé et Douala conçu par Yoann au Cameroun.', type: 'website' },
  { path: '/projects/tchon-mobile', title: 'TchOn Mobile : assistant pédagogique IA | Yoann', description: 'Découvrez TchOn Mobile, assistant IA Android et iOS pour enseignants générant des cours et documents Word, Markdown et PDF dans des espaces dédiés.', type: 'website' },
  { path: '/projects/agrolink', title: 'AgroLink : plateforme agricole full-stack | Yoann', description: 'Découvrez AgroLink, projet de groupe monorepo combinant Flutter, une API REST Node.js/Express 5, SQLite/Supabase et une interface web React 19.', type: 'website' },
  { path: '/projects/agrolink-cm', title: 'AgroLink CM : application mobile au Cameroun | Yoann', description: 'AgroLink CM relie agriculteurs et acheteurs au Cameroun dans une application Flutter et Supabase. Découvrez ce projet mobile conçu par Yoann.', type: 'website' },
  { path: '/projects/taskflow', title: 'TaskFlow : application web de gestion de tâches | Yoann', description: 'TaskFlow est une application web de gestion des tâches, conçue avec React, Express et Supabase. Découvrez son architecture full-stack réalisée par Yoann.', type: 'website' },
  { path: '/projects/job-app', title: 'Job-App Locator : plateforme web de services | Yoann', description: 'Job-App Locator facilite la recherche de techniciens de proximité au Cameroun grâce à la géolocalisation. Découvrez cette application React, PHP et MySQL.', type: 'website' },
  { path: '/projects/mysharp', title: 'MYSHARP : application mobile USSD au Cameroun | Yoann', description: 'MYSHARP centralise les codes USSD des opérateurs mobiles au Cameroun dans une application Flutter avec QR codes. Découvrez le projet mobile de Yoann.', type: 'website' },
  { path: '/blog/building-performant-flutter-apps-2025', title: 'Optimiser Flutter : performance mobile | Blog de Yoann', description: 'Conseils pour optimiser les performances d’une application Flutter : rendu, listes, images et outils de mesure. Guide mobile de Yoann, développeur au Cameroun.', type: 'article', publishedTime: '2025-01-15' },
  { path: '/blog/clean-architecture-react-rest-apis', title: 'Architecture React Feature-First : guide pratique | Yoann', description: 'Découvrez comment structurer une application React avec l’architecture Feature-First, séparer les responsabilités et faire évoluer un projet web proprement.', type: 'article', publishedTime: '2024-11-20' },
];

export const notFoundSeo = {
  path: '/404',
  title: 'Page introuvable | Portfolio de Yoann, développeur web',
  description: 'La page demandée est introuvable. Parcourez le portfolio de Yoann, développeur web et mobile à Yaoundé, ou revenez à l’accueil. Explorez ses projets en détail.',
  type: 'website',
  noindex: true,
};

export function findSeoPage(pathname) {
  const normalized = `/${pathname.split('/').filter(Boolean).join('/')}`;
  return seoPages.find((page) => page.path === (normalized === '/' ? '/' : normalized)) || notFoundSeo;
}
