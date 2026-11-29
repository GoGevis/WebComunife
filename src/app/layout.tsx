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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
