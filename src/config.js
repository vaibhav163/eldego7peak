// ============ SITE CONFIG — edit everything from here ============
export const SITE_CONFIG = {
  siteName: "Eldeco Group Projects",
  domain: "https://www.eldecogrp.com",
  phoneDisplay: "+91 97160 07900",
  phone: "9716007900",
  phoneIntl: "919716007900", // WhatsApp / tel number for ALL leads
  whatsapp: "919716007900",
  // EmailJS — enquiries are emailed via this service (fixed 2026-11-09).
  emailjs: {
    serviceId: "service_fkmfynb",
    templateId: "template_bdjcyq6",
    publicKey: "xLfYDZXLlR6IeQ-C6",
    apiUrl: "https://api.emailjs.com/api/v1.0/email/send",
  },
  ga4Id: "G-SQVEVCLS63", // GA4 tag also in src/lib/head.js
  metaPixelId: "", // TODO: paste Meta Pixel ID
  // Central image map — replace any image by editing its path here / in assets/images/
  images: {
    logo: "/assets/images/logo/eldeco-logo.png",
    homeHero: "/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
    completedBanner: "/assets/images/projects/completed-banner.webp",
  },
};

export const DOMAIN = SITE_CONFIG.domain;
export const PHONE = SITE_CONFIG.phone;
export const WA = SITE_CONFIG.whatsapp;
export const DISCLAIMER = "eldecogrp.com is an independent property advisory website and is not the official Eldeco Group website.";
