/**
 * O que ainda depende da Bárbara fica aqui. Enquanto um valor for null (ou uma
 * aprovação for false), a página mostra um espaço reservado e a trava em
 * next.config.ts impede o build de publicação.
 */
export const publicado = process.env.NEXT_PUBLIC_PUBLICADO === "true";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

type Empresa = { razaoSocial: string; cnpj: string };
export type Caso = { nome: string; perfil: string; resultados: { rotulo: string; percentual: number }[] };
export type Depoimento = { nome: string; profissao: string; video: string };

export const config = {
  email: "atendimento@barbaranevesbn.com.br",
  instagram: "https://www.instagram.com/barbaranevesbn",
  /** Só dígitos, com DDI e DDD. */
  whatsapp: null as string | null,
  empresa: null as Empresa | null,
  prazoAcesso: null as string | null,
  cargaHoraria: null as string | null,
  /** Endereço do checkout. Entra na próxima frente. */
  checkoutUrl: null as string | null,
  /** Arquivo em /public ou endereço completo. */
  videoVendas: null as string | null,
  fotoBarbara: null as string | null,
  /** Clientes da agência. Só preencher com print e autorização em mãos. */
  casos: [] as Caso[],
  depoimentos: [] as Depoimento[],
  aprovacoes: {
    textosDaPagina: false,
    identidadeVisual: false,
    paginasLegais: false,
  },
};

const falta: [boolean, string][] = [
  [!config.whatsapp, "WhatsApp de suporte"],
  [!config.empresa, "razão social e CNPJ"],
  [!config.prazoAcesso, "prazo de acesso"],
  [!config.cargaHoraria, "carga horária"],
  [!config.checkoutUrl, "checkout"],
  [!config.fotoBarbara, "foto da Bárbara"],
  [!config.aprovacoes.textosDaPagina, "aprovação dos textos pela Bárbara"],
  [!config.aprovacoes.identidadeVisual, "aprovação do visual com o manual BN"],
  [!config.aprovacoes.paginasLegais, "revisão das páginas legais"],
];

/** Vídeo, casos e depoimentos são opcionais: sem eles, a seção some ao publicar. */
export const pendencias = falta.filter(([f]) => f).map(([, nome]) => nome);
