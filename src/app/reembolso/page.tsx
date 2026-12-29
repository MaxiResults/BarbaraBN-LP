import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = { title: "Política de reembolso", alternates: { canonical: "/reembolso" } };

const secoes: [string, string][] = [
  ["7 dias para decidir", "Você pode desistir da compra em até 7 dias e receber 100% do valor pago."],
  ["Como pedir", "Escreva para atendimento@barbaranevesbn.com.br com o nome e o e-mail usados na compra."],
];

export default function Page() {
  return <PaginaLegal titulo="Política de reembolso" secoes={secoes} />;
}
