import type { Metadata } from "next";
import Image from "next/image";
import { BarraFixa } from "@/components/BarraFixa";
import { Exercicio } from "@/components/Exercicio";
import { Logo } from "@/components/Logo";
import { Oferta } from "@/components/Oferta";
import { PerfilDemo } from "@/components/PerfilDemo";
import { Falta, Vaga } from "@/components/Reservado";
import { Rodape } from "@/components/Rodape";
import { Triagem } from "@/components/Triagem";
import { config, publicado, siteUrl } from "@/content/config";
import { bonus, duvidas, etapas, grade, incluso, naoParaVoce, paraVoce, saberes, totalAulas } from "@/content/curso";
import { PARCELAS, preco } from "@/lib/preco";

const titulo = "Método ALTA: posicionamento digital para profissionais da saúde";
const descricao = "Curso gravado para psicólogas, fisioterapeutas, nutricionistas e biomédicas que querem sair do perfil parado, do diagnóstico à alta.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/metodo-alta" },
  openGraph: { title: titulo, description: descricao, url: "/metodo-alta", siteName: "Bárbara Neves", locale: "pt_BR", type: "website" },
};

const faq = duvidas(config.prazoAcesso, config.email);

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "Método ALTA",
      description: descricao,
      url: `${siteUrl}/metodo-alta`,
      inLanguage: "pt-BR",
      provider: { "@type": "Person", name: "Bárbara Neves", sameAs: config.instagram },
      offers: { "@type": "Offer", price: preco.numero, priceCurrency: "BRL", category: "Paid" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.filter((d) => d.resposta).map((d) => ({ "@type": "Question", name: d.pergunta, acceptedAnswer: { "@type": "Answer", text: d.resposta } })),
    },
  ],
};

const MENU = [["#metodo", "O método"], ["#aulas", "As aulas"], ["#barbara", "Quem ensina"], ["#duvidas", "Dúvidas"]];
const SETA = "ml-auto size-3 flex-none -translate-y-1 rotate-45 border-r-[2.5px] border-b-[2.5px] border-bordo transition-transform group-open:translate-y-0.5 group-open:-rotate-135";
const RESUMO = "flex min-h-[68px] list-none items-center gap-3 py-3.5 text-base leading-snug font-semibold hover:text-bordo sm:gap-[18px] sm:text-[17px]";
const DESTAQUE = "font-titulo text-[33px] leading-[1.1] font-semibold italic text-bordo";
const DUAS = "grid gap-11 lg:grid-cols-2 lg:gap-[72px]";
const COLUNA = "flex flex-col items-start gap-[22px]";

export default function MetodoAlta() {
  const mostrarCasos = !publicado || config.casos.length > 0;
  const mostrarDepoimentos = !publicado || config.depoimentos.length > 0;
  const maiorCaso = Math.max(1, ...config.casos.flatMap((c) => c.resultados.map((r) => r.percentual)));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c") }} />
      <header className="bg-bordo text-papel">
        <nav aria-label="Principal" className="faixa flex items-center gap-7 py-[18px]">
          <Logo versao="off-white" className="mr-auto w-[190px] lg:w-[230px]" />
          {MENU.map(([href, nome]) => (
            <a key={href} href={href} className="hidden min-h-11 items-center font-medium hover:text-ouro lg:inline-flex">{nome}</a>
          ))}
          <a href="#oferta" className="hidden min-h-11 items-center rounded-md border border-ouro px-[18px] text-[15px] font-semibold hover:bg-papel hover:text-bordo sm:inline-flex">Quero começar</a>
        </nav>
        <div className="faixa grid items-center gap-11 pt-6 pb-16 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:pt-10 lg:pb-[88px]">
          <div className="flex flex-col items-start gap-6">
            <h1>Saia do perfil parado para um posicionamento digital claro.</h1>
            <p className="max-w-[58ch] text-lg">Com estratégia e conteúdo que você mesma cria, do diagnóstico à alta. Um curso para psicólogas, fisioterapeutas, nutricionistas e biomédicas que dominam a técnica, mas travam na hora de postar.</p>
            <a href="#oferta" className="botao w-full bg-papel text-bordo hover:bg-areia sm:w-auto">Quero o Método ALTA</a>
            <p className="text-base">{preco.cheio} em até {PARCELAS}x sem juros, ou {preco.pix} no Pix. Garantia de 7 dias.</p>
          </div>
          <PerfilDemo />
        </div>
      </header>

      <main>
        <section className="secao">
          <div className={`faixa items-center ${DUAS}`}>
            <div className={COLUNA}>
              <h2>Eu te entendo.</h2>
              <p className="max-w-[58ch] text-lg">Você estudou anos, atende com excelência e seus pacientes confiam em você. Mas na hora de postar, trava. Não sabe o que falar, posta quando sobra tempo e sente que o Instagram é um mundo à parte.</p>
              <p className={DESTAQUE}>Não é falta de competência. É falta de método.</p>
            </div>
            {config.videoVendas ? (
              <video src={config.videoVendas} controls playsInline preload="metadata" className="aspect-video w-full rounded-[10px] bg-grafite" />
            ) : (
              !publicado && <Vaga titulo="Vídeo de vendas" detalhe="Bárbara apresentando o Método ALTA, de 2 a 5 minutos" className="aspect-video" />
            )}
          </div>
        </section>

        <section id="triagem" className="secao bg-grafite text-papel">
          <div className="faixa">
            <h2>Antes de tratar, a triagem.</h2>
            <p className="mt-4 max-w-[58ch] text-lg">Faça com o seu perfil o que você faz com uma paciente nova. Responda e veja por qual etapa começar.</p>
            <Triagem />
          </div>
        </section>

        <section id="metodo" className="secao">
          <div className="faixa">
            <h2 className="max-w-[18ch]">O caminho que você já conhece, aplicado ao seu perfil.</h2>
            <p className="mt-[18px] mb-12 max-w-[58ch] text-lg text-grafite-suave">O Método ALTA segue os passos que você percorre com uma paciente. A alta chega quando você sabe se posicionar, planejar e criar seu conteúdo sem depender de agência.</p>
            {etapas.map((e) => (
              <div key={e.nome} className="group grid grid-cols-[84px_minmax(0,1fr)] items-start gap-x-5 gap-y-4 border-t border-linha py-[34px] lg:grid-cols-[150px_1.1fr_.75fr_1.25fr] lg:items-center lg:gap-9">
                <span aria-hidden="true" className="row-span-3 font-titulo text-[112px] font-semibold leading-[.8] text-bordo transition group-hover:translate-x-2 group-hover:text-ouro lg:row-span-1 lg:text-[176px]">{e.letra}</span>
                <div><h3>{e.nome}</h3><p className="text-grafite-suave">{e.modulos}</p></div>
                <div><span className="rotulo mb-1.5 block text-bordo">Na saúde</span><p>{e.saude}</p></div>
                <div><span className="rotulo mb-1.5 block text-bordo">No digital</span><p>{e.digital}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="secao bg-bordo text-papel">
          <div className="faixa">
            <h2>O que você sai sabendo fazer</h2>
            <ul className="mt-11 grid gap-3 lg:grid-cols-6 lg:gap-5">
              {saberes.map((s, i) => (
                <li key={s} className={`flex items-end rounded-[10px] border p-[22px] lg:min-h-[150px] lg:p-7 ${i < 2 ? "font-titulo text-[31px] leading-[1.1] font-semibold lg:col-span-3" : "text-[17px] leading-normal lg:col-span-2"} ${i === 0 ? "border-ouro bg-papel text-bordo" : "border-papel/25"}`}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="aulas" className="secao">
          <div className="faixa grid items-start gap-11 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
            <div className={COLUNA}>
              <h2>{totalAulas} aulas, do diagnóstico à alta.</h2>
              <p>São 7 módulos dentro das 4 etapas, com uma aula de boas-vindas e uma de encerramento. Tudo gravado, para você assistir no seu ritmo.</p>
              <p>Carga horária: {config.cargaHoraria ?? <Falta>a definir após as gravações</Falta>}</p>
            </div>
            <div className="border-b border-linha" data-testid="grade">
              {grade.map((m, i) => (
                <details key={m.titulo} open={i === 1} className="group border-t border-linha">
                  <summary className={RESUMO}>
                    <span aria-hidden="true" className="w-[30px] flex-none text-center font-titulo text-[34px] leading-none font-semibold text-bordo">{m.letra}</span>
                    <span>{m.titulo}</span>
                    <span className="ml-auto flex-none text-[15px] font-normal whitespace-nowrap text-grafite-suave">{m.aulas.length} {m.aulas.length === 1 ? "aula" : "aulas"}</span>
                    <span aria-hidden="true" className={`${SETA} !ml-0`} />
                  </summary>
                  <ul className="grid list-['▸'] gap-2.5 pb-6 pl-[58px] marker:text-ouro">
                    {m.aulas.map((a) => <li key={a} className="pl-3">{a}</li>)}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="secao bg-areia">
          <div className="faixa">
            <div className={`items-center ${DUAS}`}>
              <div className={COLUNA}>
                <h2>Cada aula termina com a mão na massa.</h2>
                <p className="max-w-[58ch] text-lg">No Caderno ALTA, online e aberto por link, você faz um exercício ao fim de cada aula. Sem PDF para imprimir e sem Canva.</p>
                <p>Experimente um exercício parecido com o da aula “Seu diferencial em uma frase”.</p>
              </div>
              <Exercicio />
            </div>
            <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-4 lg:gap-9">
              {bonus.map((b) => (
                <div key={b.nome}><h3 className="mb-2 text-lg text-bordo">{b.nome}</h3><p>{b.texto}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="barbara" className="secao">
          <div className={`faixa items-center ${DUAS}`}>
            {config.fotoBarbara ? (
              <Image src={config.fotoBarbara} alt="Bárbara Neves" width={960} height={1200} sizes="(min-width: 1024px) 564px, 100vw" className="aspect-4/5 w-full rounded-[10px] object-cover" />
            ) : (
              <Vaga titulo="Foto da Bárbara" detalhe="Retrato de rosto ou meio corpo" className="aspect-4/5" />
            )}
            <div className={COLUNA}>
              <h2>Eu nunca vesti jaleco. Mas conheço a sua rotina.</h2>
              <p>Passei mais de 7 anos dentro da saúde: comecei no atendimento de um hospital e cheguei à gestão de clínicas de saúde e bem-estar, sempre trabalhando com mulheres.</p>
              <p>Vi de perto profissionais incríveis no consultório e invisíveis no Instagram. Fui estudar marketing digital e inteligência artificial, fundei a minha agência e passei a cuidar do posicionamento de profissionais da saúde e de outras áreas. Só que muitas delas não podiam contratar uma agência.</p>
              <p className={DESTAQUE}>Foi para elas que criei o Método ALTA.</p>
              <p className="text-grafite-suave">Bárbara Neves. Mais de 7 anos na área da saúde, MBA Executivo em Marketing Digital e IA aplicada aos Negócios e CEO da Upster Brand.</p>
            </div>
          </div>
        </section>

        {(mostrarCasos || mostrarDepoimentos) && (
          <section className="secao border-t border-linha">
            <div className="faixa flex flex-col gap-[72px]">
              {mostrarCasos && (
                <div>
                  <h2>O que já fiz com a minha agência</h2>
                  <p className="mt-4 max-w-[58ch] text-lg text-grafite-suave">Estes números são de clientes da Upster Brand, no período em que a agência cuidou dos perfis. Não são alunas do curso, e resultado passado não é promessa para você.</p>
                  <div className={`mt-12 ${DUAS}`}>
                    {config.casos.length === 0 && [1, 2].map((n) => <Vaga key={n} titulo="Caso da agência" detalhe="Entra com o print original e a autorização da cliente" className="min-h-[180px]" />)}
                    {config.casos.map((c) => (
                      <div key={c.nome}>
                        <h3>{c.nome}</h3>
                        <p className="text-grafite-suave">{c.perfil}, 1º mês</p>
                        {c.resultados.map((r) => (
                          <div key={r.rotulo} className="mt-3.5 grid grid-cols-[104px_minmax(0,1fr)_62px] items-center gap-2.5 text-base sm:grid-cols-[120px_minmax(0,1fr)_72px]">
                            <span>{r.rotulo}</span>
                            <i className="block h-[22px] rounded-[3px] bg-bordo" style={{ width: `${(r.percentual / maiorCaso) * 100}%` }} />
                            <b className="text-lg tabular-nums">+{r.percentual}%</b>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {mostrarDepoimentos && (
                <div>
                  <h3>Quem já passou pelo curso</h3>
                  <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {config.depoimentos.length === 0 && [1, 2, 3, 4].map((n) => <Vaga key={n} titulo="Depoimento em vídeo" detalhe="Nome e profissão, com autorização de imagem" className="aspect-3/4" />)}
                    {config.depoimentos.map((d) => (
                      <figure key={d.nome}>
                        <video src={d.video} controls playsInline preload="metadata" className="aspect-3/4 w-full rounded-[10px] bg-grafite object-cover" />
                        <figcaption className="mt-2"><strong>{d.nome}</strong><br />{d.profissao}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="secao bg-areia">
          <div className={`faixa items-start ${DUAS}`}>
            {[["É para você se", paraVoce], ["Não é para você se", naoParaVoce]].map(([t, itens]) => (
              <div key={t as string}>
                <h2 className="mb-7">{t}</h2>
                <ul>{(itens as string[]).map((x) => <li key={x} className="border-t border-linha py-3.5">{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="oferta" className="secao bg-grafite text-papel">
          <div className={`faixa items-center ${DUAS}`}>
            <div className={COLUNA}>
              <h2>Comece hoje o caminho até a sua alta.</h2>
              <ul className="w-full">
                {incluso.map((x) => (
                  <li key={x} className="flex gap-3.5 border-t border-papel/20 py-[11px]">
                    <i aria-hidden="true" className="mt-2 h-[7px] w-[13px] flex-none -rotate-45 border-b-[2.5px] border-l-[2.5px] border-ouro" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <Oferta />
          </div>
        </section>

        <section id="duvidas" className="secao">
          <div className="faixa grid items-start gap-11 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
            <div className={COLUNA}>
              <h2>Ficou com dúvida?</h2>
              <p>Escreva para <a href={`mailto:${config.email}`} className="wrap-anywhere underline">{config.email}</a>{config.whatsapp ? <> ou <a href={`https://wa.me/${config.whatsapp}`} className="underline">chame no WhatsApp</a></> : null}.</p>
              {!config.whatsapp && <Falta>WhatsApp a confirmar</Falta>}
            </div>
            <div className="border-b border-linha">
              {faq.map((d) => (
                <details key={d.pergunta} className="group border-t border-linha">
                  <summary className={RESUMO}>{d.pergunta}<span aria-hidden="true" className={SETA} /></summary>
                  <p className="max-w-[66ch] pb-6 sm:pr-12">{d.resposta ?? <Falta>Prazo a definir pela Bárbara</Falta>}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="secao bg-bordo text-papel">
          <div className="faixa flex flex-wrap items-center justify-between gap-8">
            <h2 className="max-w-[20ch]">Você cuida de pessoas. Agora é a vez do seu perfil.</h2>
            <a href="#oferta" className="botao bg-papel text-bordo hover:bg-areia">Quero o Método ALTA</a>
          </div>
        </section>
      </main>
      <Rodape />
      <BarraFixa />
    </>
  );
}
