import type { Metadata } from "next";

export const enMetadata: Metadata = {
  title: {
    default: "Rayene Slimani",
    template: "%s | Rayene Slimani",
  },
  description:
    "CEO & Co-founder of Stataf, Impact Officer at Global Shapers Algiers. Leading innovative tech projects, freelancing in design & web development, and driving positive change in Algeria's startup ecosystem.",

  keywords: [
    "Rayene Slimani",
    "CEO",
    "Entrepreneur",
    "Stataf",
    "Tech Startup",
    "Web Developer",
    "Global Shapers",
    "Algeria",
    "Impact Officer",
    "Business Consulting",
    "Fullstack Developer",
    "JavaScript",
    "Python",
    "NestJS",
    "Django",
    "Freelancer",
    "Design",
    "Innovation",
    "Leadership",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://slimanirayene.vercel.app",
    siteName: "Rayene Slimani Portfolio",
    title: "Rayene Slimani - CEO & Tech Entrepreneur",
    description:
      "CEO & Co-founder of Stataf, Impact Officer at Global Shapers Algiers. Leading innovative tech projects and driving positive change in Algeria's startup ecosystem.",
    images: [
      {
        url: "/og-image-en.jpg",
        width: 1200,
        height: 630,
        alt: "Rayene Slimani - CEO & Tech Entrepreneur",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Rayene Slimani - CEO & Tech Entrepreneur",
    description:
      "CEO & Co-founder of Stataf, Impact Officer at Global Shapers Algiers. Leading innovative tech projects and driving positive change.",
    images: ["/twitter-image-en.jpg"],
    creator: "@rayeneslimani",
  },
};

export const enStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Si Mohamed Rayene Slimani",
  alternateName: "Rayene Slimani",
  description:
    "CEO & Co-founder of Stataf, Impact Officer at Global Shapers Algiers",
  url: "https://slimanirayene.vercel.app",
  image: "https://slimanirayene.vercel.app/og-image-en.jpg",
  sameAs: [
    "https://www.linkedin.com/in/si-mohamed-rayene-slimani/",
    "https://toplink.weforum.org/people/0016800000MOpmiAAH/si-mohamed-rayene-slimani",
  ],
  jobTitle: "CEO & Co-founder",
  worksFor: {
    "@type": "Organization",
    name: "Stataf",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dely Brahim",
    addressRegion: "Algiers",
    addressCountry: "Algeria",
  },
  telephone: "+213 560 46 14 58",
  email: "rayeneslimani.pro@gmail.com",
  knowsAbout: [
    "Entrepreneurship",
    "Web Development",
    "Business Consulting",
    "Leadership",
    "Startup Management",
  ],
};
