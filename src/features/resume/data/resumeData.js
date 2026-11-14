/**
 * Authentic resume dataset for POAKA KAMTO YOANN DARIL.
 * Matches bilingual French & English PDF CVs in public/cv/.
 */
export const resumeData = {
  experience: [
    {
      period: 'Juin – Septembre 2026',
      periodEn: 'June – September 2026',
      role: {
        fr: 'Stagiaire Développeur Mobile',
        en: 'Mobile Developer Intern',
      },
      organization: {
        fr: 'SEHT Inc. — Yaoundé, Cameroun',
        en: 'SEHT Inc. — Yaoundé, Cameroon',
      },
      description: {
        fr: "Développement d'applications mobiles multiplateformes au sein de l'équipe technique sur plusieurs solutions numériques à fort impact local.",
        en: 'Engineered and refined cross-platform mobile applications within the engineering team across high-impact local digital platforms.',
      },
      highlights: {
        fr: [
          "Développement et amélioration d'interfaces mobiles fluides avec Flutter.",
          'Contribution à FixerPro237, application de mise en relation entre particuliers et techniciens.',
          'Participation au développement de MySharp (centralisation des codes USSD des opérateurs mobiles au Cameroun).',
          "Conception et développement d'AgroLink permettant aux agriculteurs de vendre directement aux grossistes avec Flutter et Supabase.",
        ],
        en: [
          'Developed and improved responsive mobile application interfaces using Flutter.',
          'Contributed to FixerPro237, connecting individuals with technicians and skilled service providers.',
          'Worked on MySharp, an application centralizing USSD codes from mobile network operators in Cameroon.',
          'Designed and developed AgroLink enabling farmers to sell directly to wholesalers using Flutter and Supabase.',
        ],
      },
      tags: ['Flutter', 'Dart', 'Supabase', 'REST APIs', 'FixerPro237', 'MySharp', 'AgroLink'],
    },
    {
      period: 'Février – Avril 2026',
      periodEn: 'February – April 2026',
      role: {
        fr: "Stagiaire Développeur Web et Testeur d'Applications",
        en: 'Web Development & Application Testing Intern',
      },
      organization: {
        fr: 'EMC Engineering — Yaoundé, Cameroun',
        en: 'EMC Engineering — Yaoundé, Cameroon',
      },
      description: {
        fr: 'Participation au développement frontend d’interfaces web et à la validation qualité fonctionnelle des applications.',
        en: 'Contributed to web frontend development and structured quality assurance testing across application releases.',
      },
      highlights: {
        fr: [
          "Contribution au développement d'interfaces web réactives avec React, HTML et CSS.",
          "Réalisation de tests d'applications et vérification rigoureuse du comportement des fonctionnalités.",
        ],
        en: [
          'Contributed to responsive web interface development using React, HTML, and CSS.',
          'Performed application QA testing and verified end-to-end behaviour of application features.',
        ],
      },
      tags: ['React', 'HTML5', 'CSS3', 'QA Testing', 'Postman'],
    },
    {
      period: '2024 – 2025',
      periodEn: '2024 – 2025',
      role: {
        fr: "Enseignant d'Informatique et ICT",
        en: 'Computer Science & ICT Teacher',
      },
      organization: {
        fr: 'Collège ISBITAGE — Yaoundé, Cameroun',
        en: 'Collège ISBITAGE — Yaoundé, Cameroon',
      },
      description: {
        fr: "Transmission des fondamentaux de l'informatique et des technologies numériques en langue anglaise.",
        en: 'Delivered structured instruction in Computer Science fundamentals and digital technologies in English.',
      },
      highlights: {
        fr: [
          "Enseignement de Computer Science et des technologies de l'information et de la communication (ICT) en anglais.",
        ],
        en: [
          'Taught Computer Science and Information and Communication Technology (ICT) courses in English.',
        ],
      },
      tags: ['Computer Science', 'ICT', 'English Instruction', 'Pedagogy'],
    },
    {
      period: '2024',
      periodEn: '2024',
      role: {
        fr: 'Stagiaire Développeur Web',
        en: 'Web Development Intern',
      },
      organization: {
        fr: 'Africa Business Services — Yaoundé, Cameroun',
        en: 'Africa Business Services — Yaoundé, Cameroon',
      },
      description: {
        fr: "Conception et implémentation d'une plateforme web d'apprentissage en ligne (e-learning).",
        en: 'Engineered a complete interactive e-learning web platform from frontend to relational database.',
      },
      highlights: {
        fr: [
          "Développement d'une plateforme e-learning complète avec HTML, CSS, JavaScript, PHP et MySQL.",
        ],
        en: [
          'Developed an e-learning platform using HTML, CSS, JavaScript, PHP, and MySQL.',
        ],
      },
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    },
  ],
  education: [
    {
      period: '2026',
      periodEn: '2026',
      title: {
        fr: 'Licence Professionnelle en Génie Logiciel',
        en: "Professional Bachelor's Degree in Software Engineering",
      },
      institution: {
        fr: 'Institut Supérieur de Commerce et des Technologies AZIMUT',
        en: 'Institut Supérieur de Commerce et des Technologies AZIMUT',
      },
      badge: {
        fr: 'Mention Bien',
        en: 'Good Honours',
      },
      description: {
        fr: 'Formation supérieure en génie logiciel : architecture logicielle, bases de données relationnelles, génie web & mobile et réalisation de projet individuel complet (FixerPro237).',
        en: 'Specialized undergraduate degree in software engineering covering system architecture, relational databases, web/mobile engineering, and a full capstone project (FixerPro237).',
      },
      tags: ['Software Engineering', 'Architecture', 'Flutter', 'Node.js', 'PostgreSQL'],
    },
    {
      period: '2025',
      periodEn: '2025',
      title: {
        fr: 'BTS en Software Engineering',
        en: 'HND in Software Engineering',
      },
      institution: {
        fr: 'Institut Supérieur AZIMUT',
        en: 'Institut Supérieur AZIMUT',
      },
      badge: {
        fr: 'Mention Assez Bien',
        en: 'Fairly Good Honours',
      },
      description: {
        fr: 'Diplôme de technicien supérieur en génie logiciel axé sur l’algorithmique, le développement applicatif et les systèmes d’information.',
        en: 'Higher National Diploma in Software Engineering grounded in algorithms, structured application development, and information systems.',
      },
      tags: ['HND / BTS', 'Algorithms', 'Databases', 'Web & Mobile'],
    },
    {
      period: '2023',
      periodEn: '2023',
      title: {
        fr: 'GCE Advanced Level',
        en: 'GCE Advanced Level',
      },
      institution: {
        fr: 'Lycée Bilingue de Baham',
        en: 'Government Bilingual High School of Baham',
      },
      badge: {
        fr: '4 matières validées (4 papers)',
        en: '4 papers passed',
      },
      description: {
        fr: 'Diplôme d’études secondaires du second cycle obtenu dans le sous-système anglophone.',
        en: 'Upper secondary general certificate obtained within the Cameroonian bilingual education system.',
      },
      tags: ['GCE A-Level', 'Bilingual Track'],
    },
    {
      period: '2021',
      periodEn: '2021',
      title: {
        fr: 'GCE Ordinary Level',
        en: 'GCE Ordinary Level',
      },
      institution: {
        fr: 'Lycée Bilingue de Baham',
        en: 'Government Bilingual High School of Baham',
      },
      badge: {
        fr: '9 matières validées (9 papers)',
        en: '9 papers passed',
      },
      description: {
        fr: 'Certificat général du premier cycle secondaire avec solide socle scientifique et linguistique.',
        en: 'Secondary education qualification with strong foundations across sciences and bilingual studies.',
      },
      tags: ['GCE O-Level', '9 Papers'],
    },
  ],
};
