import { personalInfo, getWhatsAppLink } from './personalInfo';

export const socialLinks = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@poaka',
    url: personalInfo.github,
    isAvailable: Boolean(personalInfo.github),
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Poaka Yoann',
    url: personalInfo.linkedin,
    isAvailable: Boolean(personalInfo.linkedin),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@yoann_dev',
    url: personalInfo.tiktok,
    isAvailable: Boolean(personalInfo.tiktok),
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: personalInfo.whatsappFormatted,
    url: getWhatsAppLink('fr'),
    isAvailable: Boolean(personalInfo.whatsapp),
  },
];
