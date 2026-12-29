import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = { title: "Política de privacidade", alternates: { canonical: "/privacidade" } };

const secoes: [string, string][] = [
  ["O que esta página coleta", "As respostas da triagem e do exercício ficam só no seu navegador e não são enviadas. Se você chegou por um link de campanha, a origem da visita fica guardada na aba até você fechá-la."],
  ["Cookies de medição", "Se você aceitar, usamos o Pixel da Meta e o Google Analytics para entender de onde vêm as visitas e medir os anúncios. Se não aceitar, eles não são carregados. Você pode mudar de ideia em Rever cookies, no rodapé."],
  ["Seus direitos", "Pela Lei Geral de Proteção de Dados, você pode pedir acesso, correção ou exclusão dos seus dados e retirar o seu consentimento."],
  ["Contato", "Pedidos sobre dados pessoais: atendimento@barbaranevesbn.com.br."],
];

export default function Page() {
  return <PaginaLegal titulo="Política de privacidade" secoes={secoes} />;
}
