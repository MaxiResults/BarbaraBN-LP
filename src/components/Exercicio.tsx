"use client";

import { useState } from "react";

const CAMPOS = [
  { id: "quem", rotulo: "Quem você é", exemplo: "fisioterapeuta" },
  { id: "publico", rotulo: "Quem você atende", exemplo: "mulheres no pós-parto" },
  { id: "ajuda", rotulo: "Com o que você ajuda", exemplo: "voltar a se movimentar com segurança" },
];

export function Exercicio() {
  const [valores, setValores] = useState(["", "", ""]);
  const [quem, publico, ajuda] = CAMPOS.map((c, i) => (valores[i].trim() || c.exemplo).replace(/[.\s]+$/, ""));

  return (
    <div className="grid gap-[18px] rounded-xl bg-papel p-[22px] shadow-[0_20px_50px_-28px_rgba(63,9,20,.45)] sm:p-9">
      {CAMPOS.map((c, i) => (
        <label key={c.id} htmlFor={c.id} className="grid gap-1.5 text-[15px] font-semibold">
          {c.rotulo}
          <input
            id={c.id}
            value={valores[i]}
            maxLength={80}
            autoComplete="off"
            placeholder={`Ex.: ${c.exemplo}`}
            onChange={(e) => {
              const novo = e.target.value;
              setValores((atual) => atual.map((v, j) => (j === i ? novo : v)));
            }}
            className="h-[52px] w-full rounded-md border-[1.5px] border-[#a08a80] px-3.5 text-[17px] font-normal placeholder:text-grafite-suave"
          />
        </label>
      ))}
      <p data-testid="frase" aria-live="polite" className="rounded-lg bg-bordo p-[22px] font-titulo text-[27px] leading-[1.2] font-semibold wrap-anywhere text-papel">
        Sou {quem}, atendo {publico} e ajudo a {ajuda.replace(/^a /i, "")}.
      </p>
    </div>
  );
}
