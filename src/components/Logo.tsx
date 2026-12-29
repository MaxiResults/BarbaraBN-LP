import Image from "next/image";
import dourada from "@/imagens/logo-dourada.png";
import offWhite from "@/imagens/logo-off-white.png";

/** Off-white sobre bordô, dourada sobre grafite. O manual pede no mínimo 160 px de largura. */
export function Logo({ versao, className }: { versao: "off-white" | "dourada"; className: string }) {
  return <Image src={versao === "dourada" ? dourada : offWhite} alt="Bárbara Neves, mentoria e estratégia digital" sizes="240px" loading="eager" className={`h-auto ${className}`} />;
}
