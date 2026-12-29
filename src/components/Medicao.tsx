"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { GA4_ID, PIXEL_ID, guardarOrigem, lerAceite, ouvirAceite, salvarAceite, temMedicao } from "@/lib/medicao";

export function Medicao() {
  // No servidor assume "nao" para o aviso não piscar no HTML inicial.
  const aceite = useSyncExternalStore(ouvirAceite, lerAceite, () => "nao" as const);
  useEffect(guardarOrigem, []);

  if (!temMedicao) return null;
  if (aceite === null) {
    return (
      <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-0 bottom-0 z-20 border-t border-linha bg-papel">
        <div className="faixa flex flex-wrap items-center justify-between gap-3 py-4 text-base">
          <p className="max-w-[60ch] leading-snug">
            Posso usar cookies para entender de onde vêm as visitas e melhorar os anúncios? <Link href="/privacidade" className="underline">Saiba mais</Link>
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => salvarAceite("nao")} className="min-h-11 rounded-md border border-bordo px-5 font-semibold text-bordo">Não aceito</button>
            <button type="button" onClick={() => salvarAceite("sim")} className="min-h-11 rounded-md border border-bordo px-5 font-semibold text-bordo">Aceito</button>
          </div>
        </div>
      </div>
    );
  }
  if (aceite !== "sim") return null;
  return (
    <>
      {PIXEL_ID && (
        <Script id="meta-pixel">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(PIXEL_ID)});fbq('track','PageView');`}</Script>
      )}
      {GA4_ID && (
        <>
          <Script id="ga4">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',${JSON.stringify(GA4_ID)});`}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`} />
        </>
      )}
    </>
  );
}
