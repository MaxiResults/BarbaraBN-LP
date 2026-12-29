# BarbaraBN · LP do Método ALTA

Página de vendas do curso, em `/metodo-alta`. Next.js, TypeScript, Tailwind e Docker.

## Rodar

```bash
npm install
npm run dev                     # http://localhost:3000/metodo-alta
npm run lint && npm run typecheck
npm run build
npx playwright install chromium # só na primeira vez
npm test                        # celular e desktop
```

## Docker

```bash
docker build -t barbarabn-lp --build-arg NEXT_PUBLIC_SITE_URL=https://seu-dominio .
docker run -p 3000:3000 barbarabn-lp
```

As variáveis de `.env.example` entram no build. No Docker, passe cada uma com `--build-arg`.

## Onde trocar as coisas

| O quê | Onde |
| --- | --- |
| Dados pendentes, fotos, vídeo, casos, aprovações | `src/content/config.ts` |
| Módulos, bônus, dúvidas, triagem | `src/content/curso.ts` |
| Demais textos da página | `src/app/metodo-alta/page.tsx` |
| Preço, Pix e parcelas | `src/lib/preco.ts` |
| Cores do manual | `src/app/globals.css` (bloco `@theme`) |
| Logo | `src/imagens` e `src/components/Logo.tsx` |
| Fontes | `src/app/layout.tsx` |

## Publicação

Por padrão o site sai em modo prévia: mostra os espaços reservados e fica fora do Google.
Com `NEXT_PUBLIC_PUBLICADO=true`, o build falha enquanto houver pendências em
`src/content/config.ts` e lista o que falta. Casos, depoimentos e vídeo são opcionais:
sem eles, o espaço some.

Pixel e GA4 só carregam depois que a visitante aceita os cookies.
