import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Método ALTA, do diagnóstico à alta, por Bárbara Neves";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [fonte, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets/CormorantGaramond-SemiBold.woff")),
    readFile(join(process.cwd(), "src/imagens/logo-off-white.png"), "base64"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#6b0f1a", color: "#fbf7f1", padding: 80, fontFamily: "Cormorant Garamond" }}>
        <img src={`data:image/png;base64,${logo}`} width={440} height={128} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, color: "#fbf7f1", lineHeight: 1 }}>Método ALTA</div>
          <div style={{ fontSize: 56, marginTop: 24, paddingTop: 24, borderTop: "3px solid #c89b5b" }}>Do diagnóstico à alta do seu perfil.</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant Garamond", data: fonte, weight: 600, style: "normal" }] },
  );
}
