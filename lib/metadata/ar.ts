import type { Metadata } from "next";

export const arMetadata: Metadata = {
  title: {
    default: "ريان سليماني",
    template: "%s | ريان سليماني",
  },
  description:
    "الرئيس التنفيذي والمؤسس المشارك لـ ستاتاف، ضابط التأثير في Global Shapers الجزائر. قيادة مشاريع تقنية مبتكرة، والعمل الحر في التصميم وتطوير الويب، ودفع التغيير الإيجابي في النظام البيئي للشركات الناشئة في الجزائر.",

  keywords: [
    "ريان سليماني",
    "الرئيس التنفيذي",
    "رائد أعمال",
    "ستاتاف",
    "شركة تقنية ناشئة",
    "مطور ويب",
    "Global Shapers",
    "الجزائر",
    "ضابط التأثير",
    "استشارات الأعمال",
    "مطور متكامل",
    "JavaScript",
    "Python",
    "NestJS",
    "Django",
    "عمل حر",
    "تصميم",
    "ابتكار",
    "قيادة",
  ],

  openGraph: {
    type: "website",
    locale: "ar_DZ",
    url: "https://slimanirayene.vercel.app",
    siteName: "محفظة ريان سليماني",
    title: "ريان سليماني - الرئيس التنفيذي ورائد أعمال التكنولوجيا",
    description:
      "الرئيس التنفيذي والمؤسس المشارك لـ ستاتاف، ضابط التأثير في Global Shapers الجزائر. قيادة مشاريع تقنية مبتكرة ودفع التغيير الإيجابي في النظام البيئي للشركات الناشئة في الجزائر.",
    images: [
      {
        url: "/og-image-ar.jpg",
        width: 1200,
        height: 630,
        alt: "ريان سليماني - الرئيس التنفيذي ورائد أعمال التكنولوجيا",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ريان سليماني - الرئيس التنفيذي ورائد أعمال التكنولوجيا",
    description:
      "الرئيس التنفيذي والمؤسس المشارك لـ ستاتاف، ضابط التأثير في Global Shapers الجزائر. قيادة مشاريع تقنية مبتكرة ودفع التغيير الإيجابي.",
    images: ["/twitter-image-ar.jpg"],
    creator: "@rayeneslimani",
  },
};

export const arStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "سي محمد ريان سليماني",
  alternateName: "ريان سليماني",
  description:
    "الرئيس التنفيذي والمؤسس المشارك لـ ستاتاف، ضابط التأثير في Global Shapers الجزائر",
  url: "https://slimanirayene.vercel.app",
  image: "https://slimanirayene.vercel.app/og-image-ar.jpg",
  sameAs: [
    "https://www.linkedin.com/in/si-mohamed-rayene-slimani/",
    "https://toplink.weforum.org/people/0016800000MOpmiAAH/si-mohamed-rayene-slimani",
  ],
  jobTitle: "الرئيس التنفيذي والمؤسس المشارك",
  worksFor: {
    "@type": "Organization",
    name: "ستاتاف",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "دالي إبراهيم",
    addressRegion: "الجزائر",
    addressCountry: "الجزائر",
  },
  telephone: "+213 560 46 14 58",
  email: "rayeneslimani.pro@gmail.com",
  knowsAbout: [
    "ريادة الأعمال",
    "تطوير الويب",
    "استشارات الأعمال",
    "القيادة",
    "إدارة الشركات الناشئة",
  ],
};
