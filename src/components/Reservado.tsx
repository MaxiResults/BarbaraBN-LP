/** Etiqueta para um dado que ainda não chegou. */
export function Falta({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded border border-ouro bg-areia px-2 py-0.5 text-[15px] font-semibold text-grafite">{children}</span>;
}

/** Espaço reservado para foto ou vídeo. */
export function Vaga({ titulo, detalhe, className = "" }: { titulo: string; detalhe: string; className?: string }) {
  return (
    <div className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-[10px] border-2 border-dashed border-ouro bg-areia p-5 text-center text-[15px] leading-snug ${className}`}>
      <strong>{titulo}</strong>
      <span>{detalhe}</span>
    </div>
  );
}
