import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import "./float-form.css";
import "./chatbot.css";
import "./donations.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://comunifeysabiduria.com"),
  title: "Comunife y Sabiduría | Iglesia Cristiana",
  description: "Nuestra visión es traer y dar a conocer la gloria y la presencia de Dios a toda persona. Entidad religiosa sin ánimo de lucro en Bogotá.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Comunife y Sabiduría | Iglesia Cristiana",
    description: "Nuestra visión es traer y dar a conocer la gloria y la presencia de Dios a toda persona. Entidad religiosa sin ánimo de lucro en Bogotá.",
    url: "https://comunifeysabiduria.com/",
    siteName: "Comunife y Sabiduría",
    images: [
      {
        url: "https://comunifeysabiduria.com/image/LogoCCFS.jpeg",
        secureUrl: "https://comunifeysabiduria.com/image/LogoCCFS.jpeg",
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Logo Comunife y Sabiduría",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comunife y Sabiduría | Iglesia Cristiana",
    description: "Tu lugar de pertenencia, una fe que transforma. Entidad religiosa sin ánimo de lucro en Bogotá.",
    images: ["https://comunifeysabiduria.com/image/LogoCCFS.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Church", "Organization", "LocalBusiness"],
      "@id": "https://comunifeysabiduria.com/#organization",
      name: "Iglesia Comunidad Cristiana de Fe y Sabiduría",
      alternateName: "Comunife y Sabiduría",
      url: "https://comunifeysabiduria.com",
      logo: {
        "@type": "ImageObject",
        url: "https://comunifeysabiduria.com/image/LogoCCFS.jpeg",
        width: 1024,
        height: 1024,
      },
      image: "https://comunifeysabiduria.com/image/LogoCCFS.jpeg",
      description:
        "Entidad religiosa sin ánimo de lucro en Bogotá, Colombia (Resolución 1024 de 1998, MinInterior). Nuestra visión es traer y dar a conocer la gloria y la presencia de Dios a toda persona.",
      email: "iglesiacomunidadcristianafs@gmail.com",
      telephone: "+57 317 895 4011",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle 63 # 28-48",
        addressLocality: "Bogotá",
        addressRegion: "Bogotá D.C.",
        postalCode: "111211",
        addressCountry: "CO",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 4.6515,
        longitude: -74.0755,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "10:00",
          closes: "12:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Wednesday",
          opens: "19:00",
          closes: "20:30",
        },
      ],
      sameAs: [
        "https://www.youtube.com/watch?v=ftaNRe6zGis",
        "https://comunifeysabiduria.com/nosotros",
        "https://comunifeysabiduria.com/contacto",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+57-317-895-4011",
        email: "iglesiacomunidadcristianafs@gmail.com",
        contactType: "customer service",
        availableLanguage: ["Spanish"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://comunifeysabiduria.com/#website",
      url: "https://comunifeysabiduria.com",
      name: "Comunife y Sabiduría | Iglesia Cristiana",
      inLanguage: "es-CO",
      publisher: { "@id": "https://comunifeysabiduria.com/#organization" },
    },
    {
      "@type": "Event",
      name: "Reunión Dominical - Comunife y Sabiduría",
      description: "Celebración dominical presencial y online cada domingo a las 10:00 a.m.",
      eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
      location: {
        "@type": "Place",
        name: "Sede El Campín - Iglesia Comunidad Cristiana de Fe y Sabiduría",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle 63 # 28-48",
          addressLocality: "Bogotá",
          addressCountry: "CO",
        },
      },
      organizer: { "@id": "https://comunifeysabiduria.com/#organization" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
