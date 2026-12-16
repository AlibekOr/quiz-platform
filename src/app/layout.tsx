import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider } from "@/lib/i18n/client";
import { clientDict, getLocale } from "@/lib/i18n/server";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  siteUrl,
} from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // Ichki sahifalar indekslanmaydi; ochiq sahifa (login) o'zi index: true qiladi
  robots: { index: false, follow: false },
  // Google Search Console tasdiqlash kodi (ixtiyoriy)
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  // iPhone'da bosh ekrandan ochilganda ilova kabi (manifest — app/manifest.ts)
  appleWebApp: { capable: true, title: "Testlar", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      // next-themes <html> ga "dark" klassini gidratatsiyadan oldin qo'yadi
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <I18nProvider locale={locale} dict={await clientDict("common")}>
            {children}
          </I18nProvider>
          <Toaster richColors position="top-center" />
        </ThemeProvider>
        {/* Vercel: tashriflar va tezlik statistikasi (cookie yo'q, shaxsiy ma'lumot yig'ilmaydi) */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
