import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/nys-data";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111315",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "NYS — Negocios y Soluciones Inmobiliarias | Consultoría desde 1999",
    template: "%s | NYS Negocios y Soluciones Inmobiliarias",
  },
  description:
    "Consultora inmobiliaria comercial en Chile desde 1999. Bienes raíces e inversiones, locaciones para retail, arriendos públicos y privados, terrenos para constructoras y consultoría integral junto a IC Ingeniería y Consultoría.",
  keywords: [
    "NYS",
    "Negocios y Soluciones Inmobiliarias",
    "consultoría inmobiliaria Chile",
    "bienes raíces comerciales",
    "locaciones para retail",
    "terrenos inmobiliarios Chile",
    "arriendos públicos y privados",
    "strip center Talca",
    "IC Ingeniería y Consultoría",
  ],
  authors: [{ name: "NYS — Negocios y Soluciones Inmobiliarias" }],
  creator: "NYS",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.fullName,
    title: "NYS — Negocios y Soluciones Inmobiliarias | Desde 1999",
    description:
      "Transformamos espacios en oportunidades. Negocios, estrategia y soluciones inmobiliarias comerciales en Chile desde 1999.",
    images: [
      {
        url: "/images/editorial/hero-architecture.jpg",
        width: 1920,
        height: 1080,
        alt: "NYS — Negocios y Soluciones Inmobiliarias",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NYS — Negocios y Soluciones Inmobiliarias",
    description:
      "Consultoría inmobiliaria, bienes raíces comerciales, retail y terrenos en Chile desde 1999.",
    images: ["/images/editorial/hero-architecture.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: SITE_CONFIG.fullName,
  alternateName: "NYS Comercial",
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/images/brand/logo-nys.png`,
  image: `${SITE_CONFIG.url}/images/editorial/hero-architecture.jpg`,
  foundingDate: "1999",
  description:
    "Empresa orientada a dar un servicio integral de bienes raíces comerciales, locaciones para retail, terrenos inmobiliarios, arriendos públicos y privados y consultoría junto a IC Ingeniería y Consultoría.",
  telephone: SITE_CONFIG.contact.phone,
  email: SITE_CONFIG.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1 Sur 885, 3er piso",
    addressLocality: "Talca",
    addressRegion: "Región del Maule",
    addressCountry: "CL",
  },
  areaServed: {
    "@type": "Country",
    name: "Chile",
  },
  sameAs: [SITE_CONFIG.residencialUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CL"
      className={`${manrope.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#111315] text-[#F2F1ED] antialiased selection:bg-[#CE1156] selection:text-[#F2F1ED]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
