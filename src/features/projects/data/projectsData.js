/**
 * Structured project catalog for Yoann_DEV.
 * Includes real GitHub repositories, live verified client platforms, and demonstration concepts.
 */
export const projectsData = [
  {
    id: 'fixerpro237',
    title: 'FIXERPRO237',
    category: 'mobile',
    isConcept: false,
    badgeText: {
      fr: 'App Mobile & Web Réelle',
      en: 'Production Mobile & Web App',
    },
    tagline: {
      fr: 'Plateforme intelligente de mise en relation entre clients et artisans/techniciens qualifiés au Cameroun.',
      en: 'Smart dispatch platform connecting clients with verified technicians and artisans across Cameroon.',
    },
    description: {
      fr: "FIXERPRO237 est une plateforme complète (projet académique individuel et travaux techniques chez SEHT Inc.) conçue pour faciliter l'authentification, la création et le suivi de demandes de services avec des techniciens et artisans au Cameroun. L'écosystème associe une application mobile Flutter/Dart, un backend Node.js/Express relié à Supabase/PostgreSQL, ainsi qu'un portail web React.",
      en: 'FIXERPRO237 is a full-stack service dispatch solution (individual academic capstone project and engineering work at SEHT Inc.) built for user authentication, service request creation, and dispatch management with qualified technicians in Cameroon. It pairs a Flutter/Dart mobile app, a Node.js/Express REST API backed by Supabase/PostgreSQL, and a React web portal.',
    },
    role: {
      fr: 'Projet Académique Individuel & Contribution Mobile Flutter (SEHT Inc.)',
      en: 'Individual Capstone Architecture & Flutter Mobile Engineering (SEHT Inc.)',
    },
    technologies: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL', 'React JS'],
    features: {
      fr: [
        'Authentification et espaces différenciés (Clients et Techniciens/Artisans)',
        'Création, assignation et gestion complète des demandes de service',
        'Géolocalisation et suivi d’intervention en temps réel sur carte',
        'Portail web de présentation avec distribution directe de l’APK Android',
        'Backend modulaire Node.js / Express connecté à Supabase / PostgreSQL',
      ],
      en: [
        'Authentication and differentiated flows for customers and skilled technicians',
        'Service request creation, dispatch matching, and status management',
        'Geolocation and live GPS arrival tracking on interactive map',
        'Public React showcase portal featuring direct Android APK download',
        'Modular Node.js / Express backend powered by Supabase / PostgreSQL',
      ],
    },
    deviceType: 'mobile',
    image: '/projects/fixerpro237.webp',
    imageFallback: '/projects/fixerpro237.jpg',
    displayUrl: 'techconnect1-phi.vercel.app',
    demoUrl: 'https://techconnect1-phi.vercel.app',
    repoUrl: 'https://github.com/poaka/techconnect1',
  },
  {
    id: 'desseevent',
    title: 'DESSEEVENT',
    category: 'web',
    isConcept: false,
    badgeText: {
      fr: 'Projet Client En Ligne',
      en: 'Live Client Website',
    },
    tagline: {
      fr: 'Plateforme web sur-mesure pour une agence d’organisation d’événements premium à Kribi.',
      en: 'Tailored luxury event planning platform and portfolio showcase built for a client in Kribi.',
    },
    description: {
      fr: "DESSEEVENT (Déesse Event) est une plateforme web complète développée sous React 19 pour une agence événementielle basée à Kribi. Le site combine une vitrine éditoriale raffinée avec animations Framer Motion, une galerie interactive de réalisations, un formulaire de devis intelligent et un espace d’administration connecté à Supabase.",
      en: 'DESSEEVENT (Déesse Event) is a modern React 19 platform built for an event planning agency in Kribi. It combines an editorial landing showcase with Framer Motion transitions, interactive portfolio galleries, smart quote inquiry forms, and a Supabase-powered admin workspace for managing events and client requests.',
    },
    role: {
      fr: 'Design UI/UX, Développement React & Intégration Supabase',
      en: 'UI/UX Design, React Engineering & Supabase Integration',
    },
    technologies: ['React JS', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Zustand', 'React Hook Form'],
    features: {
      fr: [
        'Vitrine immersive des prestations et galerie photo événementielle',
        'Demande de devis structurée avec validation React Hook Form',
        'Dashboard d’administration protégé pour gérer services et réalisations',
        'Navigation fluide, animations soignées et responsive multi-écrans',
      ],
      en: [
        'Editorial services showcase and interactive event portfolio gallery',
        'Structured booking and quote request form with strict validation',
        'Protected admin dashboard for updating events and media via Supabase',
        'Smooth scroll-driven animations and mobile-first responsiveness',
      ],
    },
    deviceType: 'desktop',
    image: '/projects/desseevent.webp',
    imageFallback: '/projects/desseevent.jpg',
    displayUrl: 'deesseevent.vercel.app',
    demoUrl: 'https://deesseevent.vercel.app',
    repoUrl: 'https://github.com/poaka/Deesseevent',
  },
  {
    id: 'digital-kartel-academy',
    title: 'Digital Kartel Academy',
    category: 'web',
    isConcept: false,
    badgeText: {
      fr: 'Plateforme Web En Ligne',
      en: 'Live Web Platform',
    },
    tagline: {
      fr: 'Plateforme vitrine et d’inscription pour un centre de formation pratique aux métiers du digital à Yaoundé et Douala.',
      en: 'Showcase and enrollment web platform for a practical digital skills training academy in Yaoundé and Douala.',
    },
    description: {
      fr: "Digital Kartel Academy (DKA) est une plateforme web complète développée sous React 19, Vite et Tailwind CSS v4 selon une architecture MVC. Elle présente les 8 modules de formation pratique (Marketing Digital, Community Management, E-Commerce, Création de Contenus, Montage Vidéo, Graphisme, Entrepreneuriat Web et SEO), les formules de paiement échelonné, une vitrine vidéo, un formulaire d’inscription relié à WhatsApp et un SEO avancé (Schema.org LocalBusiness).",
      en: 'Digital Kartel Academy (DKA) is a full web platform built with React 19, Vite, and Tailwind CSS v4 following an MVC architecture. It showcases 8 hands-on digital training tracks (Digital Marketing, Community Management, E-Commerce, Content Creation, Video Editing, Graphic Design, Web Entrepreneurship, and SEO), installment pricing plans, a video showcase, a WhatsApp-integrated enrollment form, and structured LocalBusiness SEO.',
    },
    role: {
      fr: 'Développement Frontend React, Architecture MVC & SEO Local',
      en: 'React Frontend Engineering, MVC Architecture & Local SEO',
    },
    technologies: ['React JS', 'Vite', 'Tailwind CSS', 'React Router', 'Lucide React', 'Schema.org SEO'],
    features: {
      fr: [
        'Catalogue structuré des 8 modules de formation pratique aux métiers du digital',
        'Présentation des offres et paiements en 1 à 3 tranches (Yaoundé & Douala)',
        'Vitrine média intégrée et parcours d’inscription relié à WhatsApp',
        'Balisage SEO Schema.org LocalBusiness, métadonnées dynamiques et routage Vercel SPA',
      ],
      en: [
        'Structured catalog of 8 practical digital career training modules',
        'Flexible pricing overview supporting 1 to 3 installment plans (Yaoundé & Douala)',
        'Integrated video showcase and WhatsApp-powered enrollment contact flow',
        'Schema.org LocalBusiness SEO, dynamic per-page metadata, and Vercel SPA routing',
      ],
    },
    deviceType: 'desktop',
    image: '/projects/digital-kartel-academy.webp',
    imageFallback: '/projects/digital-kartel-academy.jpg',
    displayUrl: 'digital-kartel-academy.vercel.app',
    demoUrl: 'https://digital-kartel-academy.vercel.app',
    repoUrl: 'https://github.com/poaka/digital-kartel-academy',
  },
  {
    id: 'tchon-mobile',
    title: 'TchOn Mobile',
    category: 'mobile',
    isConcept: false,
    badgeText: {
      fr: 'Application Mobile IA',
      en: 'AI Mobile Application',
    },
    tagline: {
      fr: 'Assistant pédagogique IA mobile conçu pour les enseignants : fiches de cours, examens et export réel Word/Markdown/PDF.',
      en: 'Intelligent AI teaching assistant mobile app for lesson planning, exam creation, and real Word/Markdown/PDF export.',
    },
    description: {
      fr: "TchOn est une application mobile (Android & iOS) pensée autour des vrais workflows enseignants. Plutôt qu'un simple chatbot, elle permet de demander des fiches de cours ou des évaluations et génère de vrais fichiers exploitables (Word, Markdown, PDF), organisés dans des espaces de travail (Workspaces) avec historique et tâches planifiées.",
      en: 'TchOn is an Android & iOS mobile AI assistant built around real teaching workflows. Instead of returning a wall of chat text, it generates actual usable Word, Markdown, and PDF files organized inside structured Workspaces alongside conversation history and scheduled tasks.',
    },
    role: {
      fr: 'Développement & Conception Mobile (Collaboration GitHub)',
      en: 'Mobile Engineering & UI Collaboration (GitHub)',
    },
    technologies: ['Android & iOS', 'AI Assistant', 'Word / Markdown / PDF', 'Workspaces', 'Scheduled Tasks'],
    features: {
      fr: [
        'Assistant conversationnel IA dédié aux enseignants et à la préparation de cours',
        'Génération et téléchargement de vrais documents (Word, Markdown, PDF)',
        'Gestion de fichiers et historiques centralisés dans des Workspaces dédiés',
        'Navigation latérale légère, recherche rapide et tâches planifiées',
      ],
      en: [
        'Conversational AI assistant tailored for teachers and lesson planning',
        'Real downloadable document generation in Word, Markdown, and PDF formats',
        'Dedicated Workspace file management to organize and reuse teaching assets',
        'Lightweight navigation drawer with quick search and scheduled tasks',
      ],
    },
    deviceType: 'mobile',
    image: '/projects/tchon-mobile.webp',
    imageFallback: '/projects/tchon-mobile.jpg',
    displayUrl: 'github.com/LimaJuni/TchOn_Mobile',
    demoUrl: '',
    repoUrl: 'https://github.com/LimaJuni/TchOn_Mobile',
  },
  {
    id: 'agrolink',
    title: 'AgroLink (Full-Stack)',
    category: 'web',
    isConcept: false,
    badgeText: {
      fr: 'Projet de Groupe Full-Stack',
      en: 'Full-Stack Group Project',
    },
    tagline: {
      fr: 'Plateforme agricole multi-support (Mobile Flutter, API Node.js/Express & Web React) reliant producteurs et acheteurs.',
      en: 'Multi-platform agricultural marketplace (Flutter mobile, Node.js/Express API & React web) connecting farmers and buyers.',
    },
    description: {
      fr: "AgroLink est un projet collaboratif complet combinant une application mobile Flutter (Riverpod, GoRouter, Dio, Flutter Secure Storage), une API REST Node.js/Express 5 connectée à SQLite et Supabase avec authentification JWT et journalisation Winston, ainsi qu'une interface web React 19 (Vite, Axios, React Router).",
      en: 'AgroLink is a full-stack collaborative platform combining a Flutter mobile app (Riverpod, GoRouter, Dio, Flutter Secure Storage), a Node.js/Express 5 REST API backed by SQLite and Supabase with JWT authentication and Winston logging, and a React 19 web client (Vite, Axios, React Router).',
    },
    role: {
      fr: 'Développement Collaboratif Full-Stack (Mobile, API & Web)',
      en: 'Collaborative Full-Stack Engineering (Mobile, API & Web)',
    },
    technologies: ['Flutter', 'Riverpod', 'React JS', 'Express.js', 'Supabase', 'SQLite', 'JWT'],
    features: {
      fr: [
        'Architecture monorepo structurée en 3 modules : mobile/, api/ et web/',
        'Application mobile Flutter avec Riverpod, GoRouter, Dio et stockage sécurisé',
        'API REST Express 5 (auth JWT, bcrypt, contrôleurs produits/commandes/messages)',
        'Pipeline CI GitHub Actions et interface web React 19 / Vite',
      ],
      en: [
        'Clean monorepo split into three modules: mobile/, api/, and web/',
        'Flutter mobile client built with Riverpod, GoRouter, Dio, and secure storage',
        'Express 5 REST API with JWT auth, bcrypt, products/orders/messaging endpoints',
        'GitHub Actions CI workflow paired with a React 19 / Vite web interface',
      ],
    },
    deviceType: 'desktop',
    displayUrl: 'github.com/poaka/Agrolink',
    demoUrl: '',
    repoUrl: 'https://github.com/poaka/Agrolink',
  },
  {
    id: 'agrolink-cm',
    title: 'AgroLink CM (MboaHarvest)',
    category: 'mobile',
    isConcept: false,
    badgeText: {
      fr: 'Projet Mobile Flutter & Supabase',
      en: 'Flutter & Supabase Mobile Project',
    },
    tagline: {
      fr: 'Solution de vente directe reliant les producteurs agricoles aux grossistes et acheteurs sans intermédiaires.',
      en: 'Direct-sales agricultural platform connecting verified farmers directly with wholesalers without middlemen.',
    },
    description: {
      fr: "Conçue et développée avec Flutter et Supabase, AgroLink (MboaHarvest) supprime les intermédiaires en permettant aux agriculteurs camerounais de vendre directement leurs produits agricoles aux grossistes, restaurants, hôtels et particuliers, avec suivi structuré des commandes.",
      en: 'Designed and developed with Flutter and Supabase, AgroLink (MboaHarvest) eliminates supply-chain intermediaries by enabling Cameroonian farmers to list harvests and sell directly to wholesalers, restaurants, hotels, and households.',
    },
    role: {
      fr: 'Conception & Développement Mobile Flutter / Supabase (SEHT Inc.)',
      en: 'Mobile Architecture & Flutter / Supabase Engineering (SEHT Inc.)',
    },
    technologies: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'REST API', 'Mobile Money'],
    features: {
      fr: [
        'Publication rapide des récoltes avec tarification en FCFA et unités locales',
        'Parcours acheteur adapté aux particuliers, hôtels et grossistes',
        'Suivi des commandes et intégration des flux Mobile Money locaux',
        'Architecture modulaire Feature-First stricte pour haute maintenabilité',
      ],
      en: [
        'Quick harvest listing with local unit pricing in XAF (FCFA)',
        'Tailored ordering flows for retail buyers, hotels, and wholesalers',
        'Order lifecycle tracking aligned with local Mobile Money workflows',
        'Strict Feature-First Dart architecture for clean domain isolation',
      ],
    },
    deviceType: 'mobile',
    displayUrl: 'github.com/poaka/MboaHarvest',
    demoUrl: '',
    repoUrl: 'https://github.com/poaka/MboaHarvest',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    category: 'web',
    isConcept: false,
    badgeText: {
      fr: 'Projet GitHub Full-Stack',
      en: 'GitHub Full-Stack Project',
    },
    tagline: {
      fr: 'Application collaborative de gestion de tâches avec authentification sécurisée et Supabase RLS.',
      en: 'Collaborative full-stack task management system powered by React, Express, and Supabase RLS.',
    },
    description: {
      fr: "TaskFlow est une application web Full-Stack conçue pour la gestion rigoureuse de tâches et de productivité d'équipe. Le frontend React s'appuie sur Tailwind CSS et React Hook Form, connecté à un backend Node.js/Express ainsi qu'à PostgreSQL sur Supabase avec politiques Row-Level Security (RLS) garantissant l'isolation stricte des données par utilisateur.",
      en: 'TaskFlow is a full-stack productivity web application focused on structured task tracking and team clarity. Its React + Tailwind CSS + React Hook Form interface communicates with a Node.js/Express service and Supabase PostgreSQL secured by strict Row-Level Security (RLS) user isolation policies.',
    },
    role: {
      fr: 'Développement Full-Stack & Sécurité PostgreSQL RLS',
      en: 'Full-Stack Development & PostgreSQL RLS Security',
    },
    technologies: ['React JS', 'Tailwind CSS', 'React Hook Form', 'Node.js', 'Express.js', 'Supabase RLS'],
    features: {
      fr: [
        'Tableau interactif des tâches par statut et niveau de priorité',
        'Authentification sécurisée et isolation stricte par Row-Level Security',
        'Formulaires validés en temps réel avec retours visuels fluides',
        'API REST modulaire Node.js / Express prête pour la montée en charge',
      ],
      en: [
        'Interactive task board filtered by completion status and priority',
        'Authenticated data isolation enforced via PostgreSQL Row-Level Security',
        'Schema-validated task creation forms with instant UI feedback',
        'Modular Node.js & Express REST endpoints built for scalability',
      ],
    },
    deviceType: 'desktop',
    displayUrl: 'github.com/poaka/taskflow',
    demoUrl: '',
    repoUrl: 'https://github.com/poaka/taskflow',
  },
  {
    id: 'job-app',
    title: 'Job-App Locator',
    category: 'web',
    isConcept: false,
    badgeText: {
      fr: 'Projet GitHub Web & API PHP',
      en: 'GitHub Web & PHP API Project',
    },
    tagline: {
      fr: 'Application web géolocalisée pour trouver et contacter des techniciens qualifiés à proximité.',
      en: 'Location-based web platform matching users with verified local technicians via PHP & MySQL.',
    },
    description: {
      fr: "Job-App est une application web orientée services de proximité reliant les particuliers aux artisans vérifiés selon leur zone géographique. Développée avec React JS (Vite) côté interface et une API REST dédiée en PHP adossée à une base relationnelle MySQL.",
      en: 'Job-App is a location-aware web platform bridging households and nearby skilled tradespeople. Engineered with a fast React JS (Vite) single-page interface communicating with a structured PHP REST backend and MySQL relational database.',
    },
    role: {
      fr: 'Frontend React (Vite) & API REST PHP / MySQL',
      en: 'React (Vite) Frontend & PHP / MySQL REST API',
    },
    technologies: ['React JS', 'Vite', 'PHP REST API', 'MySQL', 'Geolocation'],
    features: {
      fr: [
        'Filtrage multicritères par spécialité technique et localisation',
        'Fiches détaillées de prestataires avec coordonnées vérifiées',
        'Endpoints REST structurés en PHP avec requêtes MySQL optimisées',
        'Interface réactive compilée avec Vite pour un chargement instantané',
      ],
      en: [
        'Multi-criteria filtering by technical specialty and district',
        'Structured technician profile cards with availability indicators',
        'Clean PHP REST API endpoints paired with relational MySQL storage',
        'Fast Vite-bundled React UI engineered for mobile & desktop browsers',
      ],
    },
    deviceType: 'desktop',
    displayUrl: 'github.com/poaka/job-app',
    demoUrl: '',
    repoUrl: 'https://github.com/poaka/job-app',
  },
  {
    id: 'mysharp',
    title: 'MYSHARP',
    category: 'mobile',
    isConcept: false,
    badgeText: {
      fr: 'Application Mobile Flutter',
      en: 'Flutter Mobile App',
    },
    tagline: {
      fr: 'Application Flutter de consultation et d’exécution USSD pour Orange, MTN, Camtel et Nexttel au Cameroun avec codes QR et multi-SIM.',
      en: 'Flutter app for browsing and dialing Orange, MTN, Camtel, and Nexttel USSD codes in Cameroon with QR codes and multi-SIM routing.',
    },
    description: {
      fr: "MYSHARP (MySharp's — Network codes in my pocket) est une application mobile Flutter 3 / Dart 3 en architecture Feature-First développée chez SEHT Inc. Elle centralise les codes USSD des opérateurs Orange, MTN, Camtel et Nexttel au Cameroun avec cache hors ligne, gestion multi-SIM Android 11+ (plugin ussd_advanced maintenu dans le dépôt), génération et scan de codes QR (qr_flutter, mobile_scanner, zxing2), favoris, historique, partage et préférences FR/EN + thème clair/sombre.",
      en: "MYSHARP (MySharp's — Network codes in my pocket) is a Feature-First Flutter 3 / Dart 3 mobile application built at SEHT Inc. It centralizes USSD codes for Orange, MTN, Camtel, and Nexttel across Cameroon with offline caching, Android 11+ multi-SIM routing (custom maintained ussd_advanced plugin), QR code generation and scanning (qr_flutter, mobile_scanner, zxing2), favorites, recent history, contact picking, sharing, and bilingual dark/light preferences.",
    },
    role: {
      fr: 'Développement Flutter : Catalogue USSD, Multi-SIM & Codes QR',
      en: 'Flutter Engineering: USSD Catalog, Multi-SIM & QR Workflows',
    },
    technologies: ['Flutter', 'Dart', 'Multi-SIM Android', 'QR Flutter & Scanner', 'Dio', 'GitLab CI'],
    features: {
      fr: [
        'Catalogue USSD complet pour Orange, MTN, Camtel et Nexttel avec cache local',
        'Routage multi-SIM Android 11+ via un plugin natif ussd_advanced corrigé et testé',
        'Génération, partage et scan de codes QR (qr_flutter, mobile_scanner, zxing2)',
        'Historique récent, favoris, sélection de contacts et thèmes clair/sombre FR/EN',
      ],
      en: [
        'Complete USSD directory for Orange, MTN, Camtel, and Nexttel with local cache',
        'Android 11+ multi-SIM routing powered by a custom patched ussd_advanced plugin',
        'QR code generation, sharing, and scanning (qr_flutter, mobile_scanner, zxing2)',
        'Recent history, favorites, contact picker, and FR/EN dark/light themes',
      ],
    },
    deviceType: 'mobile',
    image: '/projects/mysharp.webp',
    imageFallback: '/projects/mysharp.jpg',
    displayUrl: 'gitlab.com/thebrains3/mysharps/mobile',
    demoUrl: '',
    repoUrl: 'https://gitlab.com/thebrains3/mysharps/mobile',
  },
  {
    id: 'saas-analytics-dashboard',
    title: 'SaaS Analytics Dashboard',
    category: 'concepts',
    isConcept: true,
    badgeText: {
      fr: 'Concept de démonstration',
      en: 'Demonstration Concept',
    },
    tagline: {
      fr: 'Tableau de bord interactif pour la visualisation de métriques SaaS et KPIs métier.',
      en: 'Interactive analytics dashboard for monitoring SaaS metrics, MRR, and business KPIs.',
    },
    description: {
      fr: "Projet de démonstration présentant l'architecture d'un dashboard analytique moderne : graphiques interactifs, filtrage temporel, gestion de rôles et bascule instantanée entre modes sombre et clair.",
      en: 'Demonstration concept showcasing modern SaaS telemetry architecture: interactive revenue charts, date-range segmentation, role-based access views, and adaptive dark/light themes.',
    },
    role: {
      fr: 'Architecture logicielle & Design UI/UX',
      en: 'Software Architecture & UI/UX Design',
    },
    technologies: ['React JS', 'Tailwind CSS', 'Data Visualization', 'Zustand'],
    features: {
      fr: [
        'Visualisation temps réel des revenus (MRR) et de la rétention',
        'Tableaux de données interactifs avec tri et pagination',
        'Grille Bento adaptative avec transitions animées',
      ],
      en: [
        'Real-time MRR, churn, and cohort engagement visualization',
        'Interactive data grids with column sorting and pagination',
        'Responsive Bento layout with fluid Framer Motion transitions',
      ],
    },
    deviceType: 'desktop',
    displayUrl: 'analytics.saas-concept.io',
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform',
    category: 'concepts',
    isConcept: true,
    badgeText: {
      fr: 'Concept de démonstration',
      en: 'Demonstration Concept',
    },
    tagline: {
      fr: 'Boutique en ligne moderne avec catalogue filtrable, panier persistant et checkout optimisé.',
      en: 'Modern digital storefront featuring multi-attribute filtering, persistent cart, and streamlined checkout.',
    },
    description: {
      fr: "Concept d'application e-commerce axé sur la conversion et l'accessibilité : recherche instantanée, filtres par attributs, tiroir de panier persistant et parcours de commande optimisé pour Mobile Money & carte bancaire.",
      en: 'Conversion-focused e-commerce storefront concept featuring instant search, multi-facet category filters, a persistent sliding cart drawer, and checkout ergonomics adapted for both cards and Mobile Money.',
    },
    role: {
      fr: 'Développement Full-Stack & Ergonomie UX',
      en: 'Full-Stack Engineering & UX Ergonomics',
    },
    technologies: ['React JS', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    features: {
      fr: [
        'Filtres instantanés par catégorie, prix et disponibilité stock',
        'Panier latéral persistant avec calcul dynamique des frais',
        'Ergonomie tactile soignée pour les acheteurs sur smartphone',
      ],
      en: [
        'Instant faceted filtering by category, price, and inventory',
        'Persistent sliding cart drawer with real-time total calculation',
        'Thumb-friendly mobile shopping journey for high conversion',
      ],
    },
    deviceType: 'desktop',
    displayUrl: 'store.commerce-concept.io',
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'business-management-system',
    title: 'Business Management System',
    category: 'concepts',
    isConcept: true,
    badgeText: {
      fr: 'Concept de démonstration',
      en: 'Demonstration Concept',
    },
    tagline: {
      fr: 'Système de gestion interne pour PME : facturation, suivi des stocks et relation client (CRM).',
      en: 'Internal ERP & CRM concept for SMEs covering invoicing, stock alerts, and client workflows.',
    },
    description: {
      fr: "Concept de progiciel de gestion intégré conçu pour les PME : gestion automatisée des stocks avec alertes de seuil, émission de devis et factures PDF, suivi CRM et journalisation des actions utilisateurs.",
      en: 'Comprehensive SME business management concept: automated inventory replenishment alerts, quote-to-invoice generation, lightweight CRM pipelines, and permissioned activity audit logs.',
    },
    role: {
      fr: 'Architecture logicielle & Conception Backend',
      en: 'Software Architecture & Backend Modeling',
    },
    technologies: ['React JS', 'Express.js', 'PostgreSQL', 'Tailwind CSS'],
    features: {
      fr: [
        'Cycle complet du devis à la facture avec suivi des paiements',
        'Suivi multi-dépôts des stocks avec alertes automatiques',
        'Contrôle d’accès par rôle (RBAC) et historique d’audit',
      ],
      en: [
        'End-to-end quote-to-invoice lifecycle and payment status tracking',
        'Inventory monitoring with automated low-stock thresholds',
        'Role-based access control (RBAC) and detailed audit trails',
      ],
    },
    deviceType: 'desktop',
    displayUrl: 'erp.business-concept.io',
    demoUrl: '',
    repoUrl: '',
  },
];
