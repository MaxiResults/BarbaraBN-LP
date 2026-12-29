import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { Medicao } from "@/components/Medicao";
import { publicado, siteUrl } from "@/content/config";
import "./globals.css";

const titulo = Cormorant_Garamond({ weight: ["600"], style: ["normal", "italic"], subsets: ["latin"], variable: "--fonte-titulo" });
const texto = Montserrat({ subsets: ["latin"], variable: "--fonte-texto" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Bárbara Neves", template: "%s | Bárbara Neves" },
  robots: publicado ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#6b0f1a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        {children}
        <Medicao />
      </body>
    </html>
  );
}
