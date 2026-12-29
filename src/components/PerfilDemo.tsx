"use client";

import { useEffect, useRef, useState } from "react";

const PASSOS = [
  { botao: "Hoje", nome: "Perfil hoje", titulo: "Perfil hoje.", texto: "Bio sem direção, destaques vazios e posts sem plano." },
  { botao: "A", nome: "Arrumar a base", titulo: "Arrumar a base.", texto: "Foto, bio e destaques passam a dizer quem você atende." },
  { botao: "L", nome: "Linguagem", titulo: "Linguagem.", texto: "Os posts ganham tema, tom de voz e objetivo." },
  { botao: "T", nome: "Troca", titulo: "Troca.", texto: "Quem acompanha começa a conversar com você." },
  { botao: "A", nome: "Alcance", titulo: "Alcance.", texto: "Um calendário de 30 dias que cabe na agenda mantém a constância." },
];
const ULTIMO = PASSOS.length - 1;
const DESTAQUES = ["Sobre mim", "Sessões", "Dúvidas", "Onde fica"];
const BORDO = "bg-bordo text-papel";
const OURO = "bg-ouro text-grafite";
const POSTS = [
  ["Sono e rotina", BORDO],
  ["O que é terapia", OURO],
  ["Aprender a dizer não", BORDO],
  ["A primeira sessão", "bg-areia text-bordo"],
  ["Cansaço tem nome", BORDO],
  ["Mitos e verdades", OURO],
];

export function PerfilDemo() {
  const [passo, setPasso] = useState(0);
  const [automatico, setAutomatico] = useState(true);
  const caixa = useRef<HTMLDivElement>(null);

  // Percorre as etapas uma vez, só quando o perfil aparece na tela.
  useEffect(() => {
    if (!automatico || !caixa.current) return;
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setInterval> | undefined;
    const visao = new IntersectionObserver(
      ([alvo]) => {
        clearInterval(timer);
        if (!alvo.isIntersecting) return;
        if (semMovimento) setPasso(ULTIMO);
        else timer = setInterval(() => setPasso((p) => Math.min(p + 1, ULTIMO)), 2600);
      },
      { threshold: 0.5 },
    );
    visao.observe(caixa.current);
    return () => {
      clearInterval(timer);
      visao.disconnect();
    };
  }, [automatico]);

  const base = passo >= 1, linguagem = passo >= 2, troca = passo >= 3, alcance = passo >= 4;

  return (
    <div className="flex flex-col gap-[18px]" ref={caixa}>
      <div className="flex flex-col gap-4 rounded-[18px] bg-papel p-[18px] text-grafite shadow-[0_30px_60px_-20px_rgba(20,0,5,.6)] sm:p-[22px]">
        <div className="flex items-center gap-4">
          <div className={`size-[84px] flex-none overflow-hidden rounded-full transition-colors duration-500 ${base ? "bg-areia ring-2 ring-ouro" : "bg-[#d9d3cb]"}`}>
            <svg viewBox="0 0 84 84" aria-hidden="true">
              <g fill="#aaa097" className={`transition-opacity duration-500 ${base ? "opacity-0" : ""}`}>
                <circle cx="42" cy="33" r="14" />
                <path d="M14 84c0-18 12-29 28-29s28 11 28 29z" />
              </g>
              <g className={`transition-opacity duration-500 ${base ? "" : "opacity-0"}`}>
                <path d="M22 40c-3-20 9-29 21-29s23 10 20 30c-1 9 3 14 5 20H17c3-7 6-11 5-21z" fill="#2e2e2e" />
                <path d="M36 46h13v14H36z" fill="#b9805f" />
                <ellipse cx="42.5" cy="37" rx="13" ry="16" fill="#cf9672" />
                <path d="M28 34c6-1 13-5 16-11 2 6 6 9 12 11 0-12-5-18-14-18s-14 7-14 18z" fill="#2e2e2e" />
                <path d="M10 84c0-17 11-25 26-27l6.500 8 6.500-8c15 2 26 10 26 27z" fill="#fbf7f1" />
                <path d="M36 57l6.500 9L49 57l5 2-11.500 22L31 59z" fill="#6b0f1a" />
                <path d="M37 42c3 4 8 4 11 0" fill="none" stroke="#6b0f1a" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            </svg>
          </div>
          <div className="flex min-h-[92px] flex-col justify-center text-[15px] leading-[1.4]">
            <strong className="text-[17px]">{base ? "Ana, psicóloga" : "ana.psi"}</strong>
            <span>{base ? "Para mulheres que vivem cansadas e querem se ouvir de novo. Online e presencial. CRP 00/00000" : "Psi. Amo café e viagens. Um dia de cada vez."}</span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 text-center text-[13px] leading-tight text-grafite-suave">
          {DESTAQUES.map((d) => (
            <span key={d}>
              <i className={`mx-auto mb-1.5 block size-[46px] rounded-full border-2 transition-all duration-500 ${base ? "border-ouro bg-bordo shadow-[inset_0_0_0_3px_var(--color-papel)]" : "border-dashed border-[#b9aea3]"}`} />
              {base ? d : "Novo"}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-[5px]" aria-hidden="true">
          {POSTS.map(([texto, cor], i) => (
            <span key={texto} style={{ transitionDelay: linguagem ? `${i * 50}ms` : "0ms" }} className={`flex h-[66px] items-end rounded p-2 text-[13px] leading-[1.15] font-semibold transition-colors duration-500 ${linguagem ? cor : `text-transparent ${i % 2 ? "bg-[#d8d1c8]" : "bg-[#e4ded6]"}`}`}>
              {texto}
            </span>
          ))}
        </div>
        <div className="relative flex min-h-[92px] flex-col justify-center gap-1.5 text-sm leading-[1.35]" aria-hidden="true">
          <span className={`absolute inset-0 grid place-items-center rounded-xl border-2 border-dashed border-[#cfc5ba] text-grafite-suave transition-opacity duration-300 ${troca ? "opacity-0" : ""}`}>Nenhuma conversa ainda</span>
          <p className={`max-w-[86%] self-start rounded-xl bg-areia px-3 py-2 transition duration-500 ${troca ? "" : "translate-y-2 opacity-0"}`}>Oi, Ana! Vi seu post sobre sono. Como funciona a primeira sessão?</p>
          <p className={`max-w-[86%] self-end rounded-xl bg-bordo px-3 py-2 text-papel transition duration-500 ${troca ? "delay-300" : "translate-y-2 opacity-0"}`}>Oi! Que bom que você escreveu. Te explico por aqui.</p>
        </div>
        <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[5px]" aria-hidden="true">
          {Array.from({ length: 30 }, (_, d) => (
            <b key={d} className={`h-3 rounded-[3px] transition-colors duration-500 ${alcance && [0, 2, 4].includes(d % 7) ? "bg-bordo" : "bg-[#e0d9d0]"}`} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-1.5" role="group" aria-label="Etapas do método no perfil de exemplo">
        {PASSOS.map((p, i) => (
          <button
            key={p.nome}
            type="button"
            aria-label={p.nome}
            aria-pressed={i === passo}
            onClick={() => {
              setAutomatico(false);
              setPasso(i);
            }}
            className={`min-h-[52px] rounded-md border transition-colors ${i ? "font-titulo text-[26px] font-semibold" : "text-[15px] font-semibold"} ${i === passo ? "border-ouro bg-papel text-bordo" : "border-papel/40 text-papel hover:border-ouro"}`}
          >
            {p.botao}
          </button>
        ))}
      </div>
      <p className="min-h-[82px] sm:min-h-14" aria-live={automatico ? "off" : "polite"} data-testid="etapa">
        <strong>{PASSOS[passo].titulo}</strong> {PASSOS[passo].texto} <span className="text-papel/80">Perfil ilustrativo.</span>
      </p>
    </div>
  );
}
