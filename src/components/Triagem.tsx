"use client";

import { useState } from "react";
import { perguntasTriagem, resultadoTriagem } from "@/content/curso";

const VAZIA: (boolean | null)[] = perguntasTriagem.map(() => null);

export function Triagem() {
  const [respostas, setRespostas] = useState(VAZIA);
  const feitas = respostas.filter((r) => r !== null).length;
  const faltam = respostas.length - feitas;
  const resultado = faltam === 0 ? resultadoTriagem(respostas) : null;

  return (
    <div className="mt-11 grid items-start gap-11 lg:grid-cols-[1.25fr_.75fr] lg:gap-14">
      <div>
        {perguntasTriagem.map((pergunta, i) => (
          <div key={pergunta} role="group" aria-label={pergunta} className="flex flex-col gap-3 border-t border-papel/25 py-4 text-lg leading-snug sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <span>{pergunta}</span>
            <div className="flex flex-none gap-2">
              {[true, false].map((valor) => (
                <button
                  key={String(valor)}
                  type="button"
                  aria-pressed={respostas[i] === valor}
                  onClick={() => setRespostas((atual) => atual.map((r, j) => (j === i ? valor : r)))}
                  className={`min-h-12 flex-1 rounded-md border-[1.5px] px-4 font-semibold sm:min-w-16 ${respostas[i] === valor ? "border-papel bg-papel text-bordo" : "border-papel/50 hover:border-ouro"}`}
                >
                  {valor ? "Sim" : "Não"}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div aria-live="polite" data-testid="ficha" className="flex min-h-[300px] flex-col gap-4 rounded-xl bg-papel p-6 text-grafite sm:min-h-[340px] sm:p-8">
        <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
          {respostas.map((_, i) => (
            <i key={i} className={`h-2 rounded transition-colors ${i < feitas ? "bg-bordo" : "bg-areia"}`} />
          ))}
        </div>
        {resultado ? (
          <>
            <span className="font-titulo text-[110px] font-semibold leading-[.9] text-bordo" aria-hidden="true">{resultado.letra}</span>
            <h3>{resultado.titulo}</h3>
            <p>{resultado.texto}</p>
            <a href="#aulas" className="botao bg-bordo text-papel hover:bg-grafite">Ver as aulas</a>
            <button type="button" onClick={() => setRespostas(VAZIA)} className="min-h-11 font-semibold underline">Refazer a triagem</button>
          </>
        ) : (
          <>
            <h3>A ficha do seu perfil</h3>
            <p>{feitas === 0 ? "São 5 perguntas de sim ou não." : faltam === 1 ? "Falta 1 resposta." : `Faltam ${faltam} respostas.`}</p>
            <p className="text-grafite-suave">Suas respostas ficam só nesta página. Nada é enviado.</p>
          </>
        )}
      </div>
    </div>
  );
}
