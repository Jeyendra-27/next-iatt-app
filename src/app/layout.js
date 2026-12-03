import "./globals.css";
import Navbar from "@/components/Navbar";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { SITE } from "@/lib/site";

// Self-hosted at build time by next/font (no requests to Google from the
// browser). The CSS uses var(--font-grotesk), var(--font-inter), var(--font-mono).
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-grotesk",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

// Site-wide defaults. Each page sets its title, description, canonical, robots,
// Open Graph and Twitter through buildMetadata() (src/lib/seo.js). No robots
// default here: the 404 page gets Next.js's own noindex and nothing else.
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.defaultTitle,
    template: `%s${SITE.titleSeparator}${SITE.name}`,
  },
  description: SITE.defaultDescription,
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    images: [SITE.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [SITE.ogImage.url],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${grotesk.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {/* Globally shared, persists across routes (no re-animation on nav) */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}