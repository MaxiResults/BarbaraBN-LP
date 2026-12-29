/** Consentimento, UTMs e eventos de medição. Nada vai para terceiros sem aceite. */
export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "";
export const temMedicao = Boolean(PIXEL_ID || GA4_ID);

const CHAVE_ACEITE = "bn-cookies";
const CHAVE_UTM = "bn-origem";
const PARAMETROS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];

export type Aceite = "sim" | "nao" | null;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

// Alguns navegadores bloqueiam o armazenamento. A página segue funcionando.
function ler(area: "localStorage" | "sessionStorage", chave: string) {
  try {
    return window[area].getItem(chave);
  } catch {
    return null;
  }
}
function gravar(area: "localStorage" | "sessionStorage", chave: string, valor: string) {
  try {
    window[area].setItem(chave, valor);
  } catch {}
}

const ouvintes = new Set<() => void>();
let naMemoria: Aceite = null;

export function lerAceite(): Aceite {
  const v = ler("localStorage", CHAVE_ACEITE);
  return v === "sim" || v === "nao" ? v : naMemoria;
}
export function salvarAceite(valor: "sim" | "nao") {
  naMemoria = valor;
  gravar("localStorage", CHAVE_ACEITE, valor);
  ouvintes.forEach((f) => f());
}
/** Volta a perguntar. Recarrega para tirar da página o que já tinha carregado. */
export function reverAceite() {
  naMemoria = null;
  try {
    window.localStorage.removeItem(CHAVE_ACEITE);
  } catch {}
  window.location.reload();
}
export function ouvirAceite(f: () => void) {
  ouvintes.add(f);
  return () => {
    ouvintes.delete(f);
  };
}

/** Guarda a origem da visita na aba, para o checkout registrar no pedido. */
export function guardarOrigem() {
  const atual = new URLSearchParams(window.location.search);
  const origem = new URLSearchParams();
  for (const p of PARAMETROS) {
    const v = atual.get(p);
    if (v) origem.set(p, v.slice(0, 300));
  }
  if (origem.size > 0) gravar("sessionStorage", CHAVE_UTM, origem.toString());
}

export function linkCheckout(base: string, pagamento: "cartao" | "pix") {
  const url = new URL(base, window.location.origin);
  new URLSearchParams(ler("sessionStorage", CHAVE_UTM) ?? "").forEach((v, k) => url.searchParams.set(k, v));
  url.searchParams.set("produto", "metodo-alta");
  url.searchParams.set("pagamento", pagamento);
  return url.toString();
}

/** Nome padrão do Meta e nome equivalente no GA4. */
const EVENTOS = {
  verOferta: ["ViewContent", "view_item"],
  iniciarCompra: ["InitiateCheckout", "begin_checkout"],
} as const;

export function registrar(evento: keyof typeof EVENTOS, valor: number) {
  if (lerAceite() !== "sim") return;
  const [meta, ga4] = EVENTOS[evento];
  window.fbq?.("track", meta, { content_name: "Método ALTA", content_ids: ["metodo-alta"], content_type: "product", value: valor, currency: "BRL" });
  window.gtag?.("event", ga4, { currency: "BRL", value: valor, items: [{ item_id: "metodo-alta", item_name: "Método ALTA", price: valor }] });
}
