"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "@/content/config";
import { linkCheckout, registrar } from "@/lib/medicao";
import { PARCELAS, preco } from "@/lib/preco";
import { Falta } from "./Reservado";

type Pagamento = "cartao" | "pix";

export function Oferta() {
  const [pagamento, setPagamento] = useState<Pagamento>("cartao");
  const [aviso, setAviso] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  const pix = pagamento === "pix";

  useEffect(() => {
    if (!caixa.current) return;
    const visao = new IntersectionObserver(([alvo]) => {
      if (!alvo.isIntersecting) return;
      registrar("verOferta", preco.numero);
      visao.disconnect();
    });
    visao.observe(caixa.current);
    return () => visao.disconnect();
  }, []);

  function comprar() {
    if (!config.checkoutUrl) return setAviso(true);
    registrar("iniciarCompra", pix ? preco.numeroPix : preco.numero);
    window.location.assign(linkCheckout(config.checkoutUrl, pagamento));
  }

  return (
    <div ref={caixa} className="flex flex-col gap-5 rounded-2xl bg-papel p-[22px] text-grafite sm:p-9" data-testid="oferta">
      <h3>Curso Método ALTA</h3>
      <div className="grid grid-cols-2 rounded-lg bg-areia p-[5px]" role="group" aria-label="Forma de pagamento">
        {(["cartao", "pix"] as const).map((forma) => (
          <button key={forma} type="button" aria-pressed={pagamento === forma} onClick={() => setPagamento(forma)} className={`min-h-12 rounded-[5px] font-semibold ${pagamento === forma ? "bg-bordo text-papel" : ""}`}>
            {forma === "pix" ? "Pix" : "Cartão"}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="text-[clamp(50px,6vw,76px)] leading-none font-bold tracking-tight text-bordo">{pix ? preco.pix : preco.cheio}</p>
        <p className="mt-2.5 text-lg">{pix ? "À vista no Pix, com 10% de desconto." : `Em até ${PARCELAS}x de ${preco.parcela} sem juros.`}</p>
      </div>
      <button type="button" onClick={comprar} className="botao bg-bordo text-papel hover:bg-grafite">Quero o Método ALTA</button>
      {aviso && <p role="status" className="rounded-lg border border-ouro bg-areia px-4 py-3.5 text-[15px] text-grafite">As inscrições ainda não abriram. Nada foi cobrado.</p>}
      <p><strong>7 dias de garantia.</strong> Se não gostar, peça o reembolso e receba 100% do valor.</p>
      <p>Acesso ao curso: {config.prazoAcesso ?? <Falta>prazo a definir</Falta>}</p>
    </div>
  );
}
