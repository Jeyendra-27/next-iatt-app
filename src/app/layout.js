import "./globals.css";
import Navbar from "@/components/Navbar";
import { SITE } from "@/lib/site";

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
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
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