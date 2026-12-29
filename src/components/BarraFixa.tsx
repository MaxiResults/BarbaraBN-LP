"use client";

import { useEffect, useState } from "react";
import { PARCELAS, preco } from "@/lib/preco";

/** Botão de compra sempre à mão no celular. Some quando a oferta está na tela. */
export function BarraFixa() {
  const [naOferta, setNaOferta] = useState(false);
  useEffect(() => {
    const oferta = document.getElementById("oferta");
    if (!oferta) return;
    const visao = new IntersectionObserver(([alvo]) => setNaOferta(alvo.isIntersecting));
    visao.observe(oferta);
    return () => visao.disconnect();
  }, []);

  return (
    <div className={`sticky bottom-0 z-10 flex items-center justify-between gap-3.5 border-t border-linha bg-papel px-5 py-2.5 text-[15px] leading-tight sm:hidden ${naOferta ? "invisible" : ""}`}>
      <span><strong>{preco.cheio}</strong><br />até {PARCELAS}x sem juros</span>
      <a href="#oferta" className="inline-flex min-h-12 items-center rounded-md bg-bordo px-[18px] text-base font-bold text-papel">Quero começar</a>
    </div>
  );
}
