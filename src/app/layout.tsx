import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ElevoStackCursor } from "@/components/elevostack/ElevoStackCursor";
import { ElevoStackFooter } from "@/components/elevostack/ElevoStackFooter";
import { ElevoStackLoader } from "@/components/elevostack/ElevoStackLoader";
import { ElevoStackNavbar } from "@/components/elevostack/ElevoStackNavbar";
import { ELEVOSTACK_BRAND } from "@/data/elevostack";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#faf9f5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline} | Software Engineering Studio`,
  description: ELEVOSTACK_BRAND.description,
  applicationName: ELEVOSTACK_BRAND.name,
  keywords: [
    "ElevoStack",
    "custom software development",
    "SaaS web platform engineering",
    "Next.js development company",
    "iOS and Android mobile app development",
    "AI copilot integration",
    "business workflow automation",
    "UI/UX product design",
    "cloud DevOps architecture",
  ],
  authors: [{ name: `${ELEVOSTACK_BRAND.name} Engineering`, url: SITE_URL }],
  creator: ELEVOSTACK_BRAND.name,
  publisher: ELEVOSTACK_BRAND.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline}`,
    description: ELEVOSTACK_BRAND.description,
    url: SITE_URL,
    type: "website",
    locale: "en_US",
    siteName: ELEVOSTACK_BRAND.name,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: `${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline} Software Engineering Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline}`,
    description: ELEVOSTACK_BRAND.description,
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf9f5] text-[#121316] selection:bg-[#b5894c]/25 selection:text-[#121316]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#121316] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <ElevoStackLoader />
        <ElevoStackCursor />
        <ElevoStackNavbar />
        <main id="main-content" className="flex-1 min-w-0 w-full">
          {children}
        </main>
        <ElevoStackFooter />
      </body>
    </html>
  );
}
