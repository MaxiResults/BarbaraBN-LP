"use client";

import { reverAceite, temMedicao } from "@/lib/medicao";

export function ReverCookies({ className }: { className: string }) {
  if (!temMedicao) return null;
  return <button type="button" onClick={reverAceite} className={className}>Rever cookies</button>;
}
