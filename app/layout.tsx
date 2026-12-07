import type { Metadata, Viewport } from "next";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/sections/Footer";
import { brand } from "@/lib/config";
import "./globals.css";
import "./atmosphere.css";
import localFont from "next/font/local";
import { RouteTransitionObserver } from "@/components/animations/RouteTransitions";
const editorial = localFont({
  src: [
    {
      path: "../public/fonts/fraunces-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/fraunces-italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
  preload: false,
});
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F5F0E4",
  colorScheme: "light",
  interactiveWidget: "resizes-content",
};
const body = localFont({
  src: [
    { path: "../public/fonts/font-3.ttf", weight: "400" },
    { path: "../public/fonts/font-4.ttf", weight: "500" },
    { path: "../public/fonts/font-5.ttf", weight: "600" },
  ],
  variable: "--font-body",
  display: "swap",
  preload: false,
});
const urdu = localFont({
  src: "../public/fonts/urdu-brand.ttf",
  variable: "--font-urdu",
  display: "swap",
  preload: false,
});
export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: "House of Sukoon — A little closer to home.",
    template: "%s | House of Sukoon",
  },
  description:
    "Thoughtfully designed short stays and serviced apartment concepts in Lucknow. Come in. Make yourself at home.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "House of Sukoon",
    description: "Don’t just visit. Come home.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/sunlit-home.jpg",
        width: 2200,
        height: 1468,
        alt: "Warm residential interior — demonstration imagery",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${editorial.variable} ${body.variable} ${urdu.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('sukoon-lighting')==='evening')document.documentElement.dataset.theme='evening'}catch{}`,
          }}
        />
        <RouteTransitionObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: brand.name,
              description: "A little closer to home.",
              inLanguage: ["en", "ur"],
              ...(process.env.NEXT_PUBLIC_SITE_URL ? { url: brand.url } : {}),
            }).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
