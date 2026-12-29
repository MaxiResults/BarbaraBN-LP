import type { NextConfig } from "next";
import { pendencias, publicado } from "./src/content/config";

// Trava de publicação: com NEXT_PUBLIC_PUBLICADO=true o build falha enquanto
// faltar aprovação, dado da empresa ou checkout.
if (publicado && pendencias.length > 0) {
  throw new Error(`Não dá para publicar ainda. Falta:\n- ${pendencias.join("\n- ")}`);
}

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    // Temporário: a Home institucional entra aqui depois.
    return [{ source: "/", destination: "/metodo-alta", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
