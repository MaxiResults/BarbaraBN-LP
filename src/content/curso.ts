export type Letra = "A" | "L" | "T" | "";

export const etapas = [
  { letra: "A", nome: "Arrumar a base", modulos: "Módulos 1 e 2", saude: "Triagem e anamnese", digital: "Diagnosticar o perfil, ajustar bio, foto e destaques e definir para quem você fala." },
  { letra: "L", nome: "Linguagem", modulos: "Módulos 3 e 4", saude: "Saber explicar o tratamento para a paciente", digital: "Encontrar seu tom de voz, montar a linha editorial e criar textos e artes com IA, dentro da ética do seu conselho." },
  { letra: "T", nome: "Troca", modulos: "Módulo 5", saude: "Vínculo e adesão ao tratamento", digital: "Usar stories, direct e comentários para criar relação e confiança." },
  { letra: "A", nome: "Alcance", modulos: "Módulos 6 e 7", saude: "Ser indicada e lembrada", digital: "Criar Reels e carrosséis, ser encontrada por palavras-chave e no Google, montar o calendário de 30 dias e ler as métricas." },
];

export const saberes = [
  "Diagnosticar o próprio perfil e corrigir bio, foto e destaques.",
  "Explicar em uma frase quem você atende e por que é a escolha certa.",
  "Planejar um mês de conteúdo com objetivo para cada post.",
  "Escrever legendas e roteiros e criar artes com IA.",
  "Publicar com constância e ler as métricas para ajustar a rota.",
];

export const grade: { letra: Letra; titulo: string; aulas: string[] }[] = [
  { letra: "", titulo: "Boas-vindas", aulas: ["Como funciona o Método ALTA e como usar o Caderno ALTA"] },
  { letra: "A", titulo: "1. Diagnóstico do perfil", aulas: ["Seu perfil também precisa de triagem", "O que sua bio, sua foto e seus destaques dizem sobre você", "Os números do perfil sem complicação", "Diagnóstico ALTA: o raio-x do seu perfil"] },
  { letra: "A", titulo: "2. Posicionamento e autoridade", aulas: ["Para quem você fala: o público certo", "Seu diferencial em uma frase", "Autoridade com ética: o que pode e o que não pode", "Bio, foto e destaques arrumados"] },
  { letra: "L", titulo: "3. Tom de voz e linha editorial", aulas: ["O jeito de falar que aproxima", "Funil AIDA: da atenção à ação", "Os pilares de conteúdo da sua profissão", "Ideias para nunca ficar sem pauta"] },
  { letra: "L", titulo: "4. Conteúdo com IA", aulas: ["IA como assistente, não como autora", "Legendas que conectam, com palavras-chave", "Carrosséis para salvar e compartilhar", "Artes com IA a partir dos prompts ALTA"] },
  { letra: "T", titulo: "5. Relacionamento que gera confiança", aulas: ["Stories que criam conversa", "Direct e comentários: como responder", "De seguidora a pessoa que confia em você"] },
  { letra: "A", titulo: "6. Conteúdo que chega longe", aulas: ["Reels de alcance e o gancho de 7 segundos", "Roteiro de Reels sem travar na frente da câmera", "Ser encontrada: palavras-chave e Google Meu Negócio", "O que faz um conteúdo ser compartilhado"] },
  { letra: "A", titulo: "7. Plano de alta", aulas: ["Calendário de 30 dias que cabe na sua agenda", "As métricas que importam e como ajustar a rota", "Sua alta: constância e autonomia"] },
  { letra: "", titulo: "Encerramento", aulas: ["Próximos passos"] },
];
export const totalAulas = grade.reduce((n, m) => n + m.aulas.length, 0);

export const bonus = [
  { nome: "Biblioteca de Prompts ALTA", texto: "Prompts prontos para legendas, roteiros e imagens, organizados por etapa." },
  { nome: "Calendários de conteúdo", texto: "Dois modelos: postagem diária e 3 vezes por semana." },
  { nome: "Plano de ação de 30 dias", texto: "O passo a passo do primeiro mês, com checklist." },
  { nome: "Checklist do perfil ideal", texto: "Para revisar bio, destaques e perfil antes de começar a postar." },
];

export const paraVoce = [
  "Você é profissional da saúde autônoma: psicóloga, fisioterapeuta, nutricionista ou biomédica.",
  "Tem, ou vai criar, um perfil profissional no Instagram.",
  "Tem um celular com internet e disposição para executar.",
  "Não sabe nada de marketing. Não precisa saber.",
];
export const naoParaVoce = [
  "Busca promessa de pacientes garantidos.",
  "Quer que alguém faça tudo por você. Para isso existe a gestão da Upster Brand.",
  "É uma empresa com equipe de marketing própria.",
];

export const incluso = [
  `${totalAulas} videoaulas em 7 módulos`,
  "Caderno ALTA online, com exercício em cada aula",
  "Prompts de IA completos para textos e artes",
  "Calendários de conteúdo e plano de 30 dias",
  "Checklist do perfil ideal",
  "Certificado com seu nome e carga horária",
  "Suporte por WhatsApp e e-mail",
];

/** resposta null = ainda não definida: vira espaço reservado e fica fora do SEO. */
export function duvidas(prazoAcesso: string | null, email: string): { pergunta: string; resposta: string | null }[] {
  return [
    { pergunta: "Não sei nada de marketing. Vou conseguir acompanhar?", resposta: "Sim. O curso foi feito para quem entende de saúde e não de digital, com comparações do seu dia a dia de atendimento." },
    { pergunta: "Tenho pouco tempo na agenda. Quanto tempo preciso por semana?", resposta: "As aulas são gravadas e você assiste no seu ritmo. O plano de 30 dias mostra como organizar a produção em poucas horas por semana." },
    { pergunta: "O curso garante que vou ter mais pacientes?", resposta: "Não. Nenhum método sério promete pacientes. O ALTA entrega posicionamento, estratégia e conteúdo, que são a base para ser encontrada e lembrada." },
    { pergunta: "Serve para a minha profissão?", resposta: "Foi pensado para psicólogas, fisioterapeutas, nutricionistas e biomédicas, respeitando a ética de cada conselho." },
    { pergunta: "Preciso usar Canva ou ter computador?", resposta: "Não. O curso ensina a criar artes com inteligência artificial, a partir de prompts prontos." },
    { pergunta: "Preciso pagar alguma ferramenta de IA?", resposta: "Não é obrigatório. Para produzir um mês inteiro de conteúdo, principalmente imagens, uma IA paga ajuda, porque as versões gratuitas têm limite. O curso mostra as opções." },
    { pergunta: "Tenho poucos seguidores. Vale a pena começar agora?", resposta: "Sim. O método começa pelo diagnóstico do perfil, seja ele novo ou antigo." },
    { pergunta: "Por quanto tempo terei acesso?", resposta: prazoAcesso },
    { pergunta: "E se eu não gostar?", resposta: "Você tem 7 dias de garantia: pede o reembolso e recebe 100% do valor." },
    { pergunta: "Tem suporte para tirar dúvidas?", resposta: `Sim, pelo WhatsApp e pelo e-mail ${email}.` },
  ];
}

export const perguntasTriagem = [
  "Quem abre o seu perfil entende logo quem você atende?",
  "Sua bio, sua foto e seus destaques estão em dia?",
  "Você sabe o que vai postar esta semana e por quê?",
  "Você conversa com quem responde aos seus stories?",
  "Você olha alguma métrica antes de decidir o próximo post?",
];

const base = { letra: "A", titulo: "Comece por Arrumar a base", texto: "Antes de postar mais, vale deixar claro quem você atende e o que faz. São os módulos 1 e 2." };
/** Um resultado por pergunta: vale o da primeira resposta "não". */
const porPergunta = [
  base,
  base,
  { letra: "L", titulo: "Comece por Linguagem", texto: "Sua base já está de pé. Falta saber o que falar e com qual objetivo. São os módulos 3 e 4." },
  { letra: "T", titulo: "Comece por Troca", texto: "Você já tem base e assunto. Agora é criar conversa e confiança. É o módulo 5." },
  { letra: "A", titulo: "Comece por Alcance", texto: "Base, linguagem e troca no lugar. Falta plano e leitura das métricas. São os módulos 6 e 7." },
];
const emDia = { letra: "A", titulo: "Seu perfil está bem cuidado", texto: "Você já faz o essencial. O curso pode ajudar a organizar o processo e manter a constância." };

export function resultadoTriagem(respostas: (boolean | null)[]) {
  return porPergunta[respostas.indexOf(false)] ?? emDia;
}
