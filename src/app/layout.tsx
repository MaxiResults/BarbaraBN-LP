import type { Metadata, Viewport } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { Medicao } from "@/components/Medicao";
import { publicado, siteUrl } from "@/content/config";
import "./globals.css";

const titulo = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--fonte-titulo" });
const texto = Figtree({ subsets: ["latin"], variable: "--fonte-texto" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Bárbara Neves", template: "%s | Bárbara Neves" },
  robots: publicado ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#5a1020" };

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
