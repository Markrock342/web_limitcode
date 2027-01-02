import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Anuphan, IBM_Plex_Sans_Thai, Sora } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { MetaPixelConsent } from "@/components/MetaPixelConsent";
import { htmlLang, LOCALE_COOKIE, parseLocale } from "@/lib/i18n/config";
import { isPromoActive } from "@/lib/site";
import {
  defaultMetadata,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const thai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

const display = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

/** Thai headings: Sora has no Thai glyphs, so without this face every Thai heading used the visitor's system font. */
const displayThai = Anuphan({
  subsets: ["thai"],
  variable: "--font-display-thai",
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

/**
 * เว็บมีธีมสว่างอย่างเดียว แต่แท็กนี้ต้องประกาศ "light dark":
 * Samsung Internet จะกลับสีทุกเว็บที่ไม่ได้ระบุว่ารองรับ dark
 * สีจริงยังถูกล็อกเป็นสว่างด้วย `color-scheme: only light` ใน globals.css (Chrome อ่านค่านั้น)
 */
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: "#ffffff",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = parseLocale((await cookies()).get(LOCALE_COOKIE)?.value);

  return (
    <html
      lang={htmlLang(locale)}
      data-locale={locale}
      data-promo={isPromoActive() ? "" : undefined}
      className={`${thai.variable} ${display.variable} ${displayThai.variable} h-full antialiased`}
    >
      <head>
        {/* Chinese glyphs only: loading this render-blocking stylesheet for TH/EN delayed first paint by ~1s on mobile. */}
        {locale === "zh" ? (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link
              rel="stylesheet"
              href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap"
            />
          </>
        ) : null}
      </head>
      <body className="min-h-full flex flex-col bg-white text-ink">
        <LocaleProvider initialLocale={locale}>
          <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
          {children}
          <AnalyticsTracker />
          <MetaPixelConsent />
        </LocaleProvider>
      </body>
    </html>
  );
}
