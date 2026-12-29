import Link from "next/link";
import { config } from "@/content/config";
import { Logo } from "./Logo";
import { Falta } from "./Reservado";
import { Rodape } from "./Rodape";

export function PaginaLegal({ titulo, secoes }: { titulo: string; secoes: [string, string][] }) {
  return (
    <>
      <header className="bg-bordo text-papel"><div className="faixa py-[18px]"><Link href="/metodo-alta" className="inline-block"><Logo versao="off-white" className="w-[190px]" /></Link></div></header>
      <main className="secao"><div className="faixa max-w-[760px]">
        <h1>{titulo}</h1>
        {!config.aprovacoes.paginasLegais && <p className="mt-6"><Falta>Minuta: precisa de revisão jurídica antes de publicar</Falta></p>}
        <p className="mt-6">Responsável: {config.empresa ? `${config.empresa.razaoSocial}, CNPJ ${config.empresa.cnpj}` : <Falta>razão social e CNPJ a enviar</Falta>}</p>
        {secoes.map(([t, texto]) => <section key={t} className="mt-9"><h2 className="mb-3 text-[30px]">{t}</h2><p>{texto}</p></section>)}
      </div></main>
      <Rodape />
    </>
  );
}
