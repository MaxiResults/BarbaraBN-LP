import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Método ALTA, do diagnóstico à alta, por Bárbara Neves";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fonte = await readFile(join(process.cwd(), "assets/YoungSerif-Regular.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#5a1020", color: "#fbf3ea", padding: 80, fontFamily: "Young Serif" }}>
        <div style={{ fontSize: 40 }}>Bárbara Neves</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, color: "#d8b368", lineHeight: 1 }}>Método ALTA</div>
          <div style={{ fontSize: 50, marginTop: 28 }}>Do diagnóstico à alta do seu perfil.</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Young Serif", data: fonte, weight: 400, style: "normal" }] },
  );
}
