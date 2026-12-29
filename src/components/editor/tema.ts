import type { CSSProperties } from "react";
import type { Paleta } from "../../content/paletas";
import { personalidadDe } from "../../content/personalidades";
import { textoSobre } from "../../lib/color";

// Formas de cada personalidad: radio de cards y botones, borde y sombra
const FORMAS: Record<string, { card: string; boton: string; borde: string; sombra?: string; peso: number; escala: number; mayus?: boolean }> = {
  simpatica: { card: "22px", boton: "999px", borde: "0px", peso: 800, escala: 1 },
  elegante: { card: "2px", boton: "2px", borde: "1px", peso: 400, escala: 1.18 },
  juguetona: { card: "18px", boton: "14px", borde: "2px", sombra: "0 4px 0 var(--e-t)", peso: 600, escala: 1.05 },
  institucional: { card: "10px", boton: "8px", borde: "1px", peso: 700, escala: 0.92 },
  tecnica: { card: "4px", boton: "4px", borde: "1px", peso: 700, escala: 0.8 },
  audaz: { card: "0px", boton: "0px", borde: "0px", peso: 400, escala: 1.15, mayus: true },
};
const BASE = { card: "14px", boton: "10px", borde: "1px", sombra: undefined, peso: 800, escala: 0.95, mayus: false };

export function temaDe(paleta: Paleta | undefined, personalidad: string | null): CSSProperties {
  const fondo = paleta?.fondo.hex ?? "#ffffff";
  const texto = paleta?.texto.hex ?? "#0f172a";
  const acento = paleta?.acento.hex ?? "#f97316";
  // La identidad de la Muni pide el botón principal en azul institucional
  const boton = paleta?.nombre.startsWith("Muni") ? texto : acento;
  const x = personalidadDe(personalidad);
  const f = { ...BASE, ...FORMAS[personalidad ?? ""] };
  return {
    "--e-f0": fondo,
    "--e-t0": texto,
    "--e-a": acento,
    "--e-at": textoSobre(acento),
    "--e-b0": boton,
    "--e-bt0": textoSobre(boton),
    "--e-letra": x ? `"${x.muestra.fuente}", system-ui, sans-serif` : "inherit",
    "--e-peso": f.peso,
    "--e-escala": f.escala,
    "--e-espaciado": x?.muestra.estiloTitulo?.letterSpacing ?? "-0.02em",
    "--e-mayus": f.mayus ? "uppercase" : "none",
    "--e-r": f.card,
    "--e-rb": f.boton,
    "--e-borde": f.borde,
    "--e-sombra": f.sombra ?? "none",
  } as CSSProperties;
}
