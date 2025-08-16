import { enMetadata, enStructuredData } from "./en";
import { arMetadata, arStructuredData } from "./ar";
import type { Metadata } from "next";

const baseMetadata: Metadata = {
  authors: [{ name: "Si Mohamed Rayene Slimani" }],
  creator: "Rayene Slimani",
  publisher: "Rayene Slimani",
  metadataBase: new URL("https://slimanirayene.vercel.app"),

  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "fr-FR": "/fr",
      "ar-DZ": "/ar",
    },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#000000",
      },
    ],
  },

  manifest: "/site.webmanifest",

  other: {
    "theme-color": "#000000",
    "msapplication-TileColor": "#000000",
    "msapplication-config": "/browserconfig.xml",
    "geo.region": "DZ-16",
    "geo.placename": "Algiers",
    "geo.position": "36.7538;3.0588",
    ICBM: "36.7538, 3.0588",
  },

  verification: {
    google: "your-google-verification-code",
  },

  category: "technology",
  applicationName: "Rayene Slimani Portfolio",
  referrer: "origin-when-cross-origin",
  classification: "Business, Technology, Entrepreneurship",
};

export function getMetadata(locale: string): Metadata {
  const localeMetadata = locale === "ar" ? arMetadata : enMetadata;

  return {
    ...baseMetadata,
    ...localeMetadata,
  };
}

export function getStructuredData(locale: string) {
  return locale === "ar" ? arStructuredData : enStructuredData;
}
