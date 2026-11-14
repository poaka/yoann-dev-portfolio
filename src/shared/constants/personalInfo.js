/**
 * Centralized personal and contact configuration for Yoann_DEV.
 * Edit this file to update contact links, social profiles, and availability.
 */
export const personalInfo = {
  name: "POAKA KAMTO YOANN DARIL",
  brand: "Yoann_DEV",
  title: {
    fr: "Développeur Full-Stack | Ingénieur Logiciel",
    en: "Full-Stack Developer | Software Engineer",
  },
  experienceYears: 3,
  location: {
    fr: "Cameroun",
    en: "Cameroon",
  },
  city: {
    fr: "Yaoundé, Cameroun",
    en: "Yaoundé, Cameroon",
  },
  whatsapp: "237682169850",
  whatsappFormatted: "+237 682 16 98 50",
  whatsappDefaultMsgFr: "Bonjour Yoann, j'ai visité votre portfolio et je souhaite discuter d'un projet.",
  whatsappDefaultMsgEn: "Hello Yoann, I visited your portfolio and I would like to discuss a project.",
  email: "yoannpoaka10@gmail.com",
  github: "https://github.com/poaka",
  linkedin: "https://www.linkedin.com/in/poaka-yoann-303535348?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  tiktok: "https://www.tiktok.com/@yoann_dev?_r=1&_t=ZN-9BJa79enVSw",
  facebook: "",
  instagram: "",
  availableForProjects: true,
  bio: {
    fr: "Je suis POAKA KAMTO YOANN DARIL, Développeur Full-Stack et Ingénieur Logiciel diplômé en génie logiciel, avec une expérience pratique en développement web et mobile, tests d'applications et conception de solutions numériques. Depuis trois ans, je conçois et déploie des applications complètes au sein d'équipes techniques et de projets concrets.",
    en: "I am POAKA KAMTO YOANN DARIL, a Software Engineering graduate and Full-Stack Developer with practical experience in web and mobile development, application testing, and building reliable digital solutions. Over the past three years, I have contributed to real-world products from UI design through backend architecture and deployment.",
  },
  goal: {
    fr: "Mon objectif est de transformer les idées en produits numériques modernes, fiables et utiles.",
    en: "My goal is to transform ideas into modern, reliable, and useful digital products.",
  },
};

export const getWhatsAppLink = (lang = 'fr', customMessage = null) => {
  const message = customMessage || (lang === 'en'
    ? personalInfo.whatsappDefaultMsgEn
    : personalInfo.whatsappDefaultMsgFr);
  return `https://wa.me/${personalInfo.whatsapp}?text=${encodeURIComponent(message)}`;
};
