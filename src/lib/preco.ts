const PRECO_CENTAVOS = 19900;
const DESCONTO_PIX = 0.1;
export const PARCELAS = 6;

function reais(centavos: number) {
  const casas = centavos % 100 === 0 ? 0 : 2;
  const valor = (centavos / 100).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  return `R$\u00a0${valor}`;
}

export const preco = {
  numero: PRECO_CENTAVOS / 100,
  numeroPix: Math.round(PRECO_CENTAVOS * (1 - DESCONTO_PIX)) / 100,
  cheio: reais(PRECO_CENTAVOS),
  pix: reais(Math.round(PRECO_CENTAVOS * (1 - DESCONTO_PIX))),
  parcela: reais(Math.round(PRECO_CENTAVOS / PARCELAS)),
};
