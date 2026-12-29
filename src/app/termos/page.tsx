import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = { title: "Termos de uso", alternates: { canonical: "/termos" } };

const secoes: [string, string][] = [
  ["O que é o curso", "O Método ALTA é um curso online, gravado, sobre posicionamento digital para profissionais da saúde."],
  ["O que o curso não promete", "O curso ensina posicionamento, estratégia e produção de conteúdo. Ele não garante pacientes, faturamento nem número de seguidores."],
  ["Uso do conteúdo", "O acesso é pessoal. As aulas, os prompts e o Caderno ALTA não podem ser copiados, revendidos ou compartilhados."],
  ["Sua responsabilidade", "Você responde pelo que publica no seu perfil e por seguir as regras do conselho da sua profissão."],
  ["Contato", "Dúvidas sobre estes termos: atendimento@barbaranevesbn.com.br."],
];

export default function Page() {
  return <PaginaLegal titulo="Termos de uso" secoes={secoes} />;
}
