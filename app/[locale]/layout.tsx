import type { Metadata } from "next";
import "../globals.css";
import CustomCursor from "@/components/page/CustomCursor";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { gotham } from "@/public/fonts/gotham";
import { Fustat } from "next/font/google";
import { getMetadata, getStructuredData } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getMetadata(locale);
}

export const fustat = Fustat({
  subsets: ["arabic", "latin"], // both to support bilingual text
  weight: ["400", "500", "700"], // choose the weights you’ll use
  display: "swap",
  variable: "--font-fustat",
});

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  console.log("Current locale:", locale);

  const structuredData = getStructuredData(locale);

  return (
    <html
      lang={locale}
      className={`${gotham.variable} ${fustat.variable}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Rayene Slimani" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body>
        <NextIntlClientProvider>
          <CustomCursor />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
