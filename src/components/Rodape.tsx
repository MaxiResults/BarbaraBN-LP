import Link from "next/link";
import { config } from "@/content/config";
import { Logo } from "./Logo";
import { Falta } from "./Reservado";
import { ReverCookies } from "./ReverCookies";

const LINK = "inline-flex min-h-11 items-center underline hover:text-ouro";

export function Rodape() {
  return (
    <footer className="bg-grafite text-papel">
      <div className="faixa grid gap-6 py-14 text-base md:grid-cols-[1.2fr_1.2fr_.8fr] md:gap-12">
        <div>
          <Logo versao="dourada" className="w-[220px]" />
          <p className="mt-6 font-titulo text-[26px] leading-tight font-semibold italic">Método ALTA. Do diagnóstico à alta. Sempre juntos.</p>
          <p className="mt-4">{config.empresa ? `${config.empresa.razaoSocial}, CNPJ ${config.empresa.cnpj}` : <Falta>Razão social e CNPJ a enviar</Falta>}</p>
        </div>
        <div className="flex flex-col items-start">
          <a href={config.instagram} className={LINK}>Instagram @barbaranevesbn</a>
          <a href={`mailto:${config.email}`} className={`${LINK} wrap-anywhere`}>{config.email}</a>
        </div>
        <nav aria-label="Páginas legais" className="flex flex-col items-start">
          <Link href="/termos" className={LINK}>Termos de uso</Link>
          <Link href="/privacidade" className={LINK}>Política de privacidade</Link>
          <Link href="/reembolso" className={LINK}>Política de reembolso</Link>
          <ReverCookies className={LINK} />
        </nav>
      </div>
    </footer>
  );
}
