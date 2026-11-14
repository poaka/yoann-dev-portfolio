export const blogData = [
  {
    id: 'building-performant-flutter-apps-2025',
    title: {
      fr: 'Optimiser les performances d’une application mobile Flutter',
      en: 'Architecting High-Performance Mobile Apps with Flutter',
    },
    category: 'Mobile Development',
    categoryFr: 'Développement Mobile',
    date: '2025-01-15',
    readTime: '5',
    excerpt: {
      fr: 'Retour d’expérience sur les bonnes pratiques de réduction de re-renders sous Flutter, la gestion mémoire et l’optimisation du bundle Android.',
      en: 'Field insights into widget rebuilding reduction, state caching patterns, and asset bundle trimming for snappy Android apps.',
    },
    content: {
      fr: `
### Pourquoi la performance mobile compte avant tout

Dans le développement d'applications mobiles, en particulier sur les marchés où la connectivité et la puissance des appareils peuvent varier (comme en Afrique centrale), la performance n'est pas un luxe : c'est le facteur déterminant de rétention.

Lors de la conception d'applications sous **Flutter**, trois principes clés permettent de garantir 60 images par seconde (FPS) constantes :

1. **Construisez des arbres de widgets granulaires** : Évitez d'englober un écran entier dans un gestionnaire d'état lourd. Isolez les widgets interactifs avec des blocs Consumer ou ValueListenableBuilder.
2. **Utilisez const rigoureusement** : Marquer les constructeurs immuables avec const permet au compilateur de court-circuiter les phases de layout inutiles.
3. **Optimisez les images et assets réseau** : Compressez les images côté serveur et utilisez un cache local persistant pour minimiser la consommation de bande passante.

Ces techniques permettent d'offrir une expérience utilisateur irréprochable même sur des terminaux d'entrée de gamme.
      `,
      en: `
### Why mobile performance comes first

In mobile development, particularly in regions where device capabilities and cellular bandwidth can vary, performance is not an afterthought—it determines product adoption.

When developing cross-platform applications with **Flutter**, three architectural patterns maintain consistent 60 frames per second:

1. **Granular widget rebuilding**: Never wrap full screen scaffolds inside generic top-level state listeners. Isolate interactive elements using lightweight reactive builders.
2. **Strict const constructor discipline**: Using const enables Flutter's rendering pipeline to completely bypass unaffected subtree layout passes.
3. **Aggressive asset caching**: Compress images at the edge and maintain a local disk cache to keep mobile data usage low.

Applying these principles results in an intuitive, responsive mobile experience across all hardware profiles.
      `,
    },
  },
  {
    id: 'clean-architecture-react-rest-apis',
    title: {
      fr: 'Architecture Feature-First pour applications web React',
      en: 'Feature-First Architecture Patterns in Modern React Applications',
    },
    category: 'Web Development',
    categoryFr: 'Développement Web',
    date: '2024-11-20',
    readTime: '6',
    excerpt: {
      fr: 'Comment structurer une application React en modules fonctionnels autonomes pour maintenir une évolutivité sans dette technique.',
      en: 'How to structure complex React codebases into domain-driven feature modules to eliminate sprawl and accelerate refactoring.',
    },
    content: {
      fr: `
### En finir avec les dossiers 'components/' géants

Lorsque les applications grandissent, organiser les fichiers par type technique (un dossier components, un dossier utils, un dossier hooks) devient rapidement ingérable.

L'approche **Feature-First** inverse cette logique :
- Chaque dossier fonctionnel (ex: features/projects, features/auth) encapsule ses propres composants, ses appels API, ses types et ses données.
- Le dossier shared ne conserve que ce qui est mathématiquement partagé par au moins deux domaines distincts (ex: Button, Card, utilitaire cn).

Cette structure offre une clarté instantanée pour tout développeur rejoignant le projet et permet d'isoler les refactorisations sans risquer d'effets de bord imprévus.
      `,
      en: `
### Moving beyond flat components folders

As frontend codebases expand, organizing directories solely by technical role (components/, hooks/, utils/) causes friction and high cognitive overhead.

The **Feature-First architecture** shifts focus to business capabilities:
- Each feature directory (e.g. features/projects, features/auth) encapsulates its own UI components, API hooks, data models, and tests.
- The shared/ directory is strictly reserved for truly agnostic primitives (e.g., Button, Card, cn helper).

This structure yields immediate onboarding velocity and allows isolated updates without collateral damage across the application.
      `,
    },
  },
];
