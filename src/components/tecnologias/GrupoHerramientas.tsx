import type { ComponentType } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Herramienta } from "../../content/tecnologias";
import { vistasHerramientas } from "./mapaHerramientas";
import { TituloBloque } from "./piezas";

// Grilla de links externos recomendados. Toma el color de --tec.
// Si la herramienta tiene mini vista (mapaHerramientas.ts), la card la muestra arriba.
export function GrupoHerramientas({ grupo, items }: { grupo: string; items: Herramienta[] }) {
  return (
    <section>
      <TituloBloque>{grupo}</TituloBloque>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((h) => {
          const Vista = vistasHerramientas[h.nombre];
          return Vista ? <CardConVista key={h.url} h={h} Vista={Vista} /> : <CardSimple key={h.url} h={h} />;
        })}
      </div>
    </section>
  );
}

function CardConVista({ h, Vista }: { h: Herramienta; Vista: ComponentType }) {
  return (
    <a
      href={h.url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-borde bg-superficie no-underline shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-(--tec) hover:shadow-xl"
    >
      <div aria-hidden="true" className="h-36 overflow-hidden border-b border-borde">
        <Vista />
      </div>
      <div className="flex flex-1 items-start gap-3 p-4">
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-texto">{h.nombre}</span>
          <span className="mt-0.5 block text-sm leading-snug text-texto-suave">{h.descripcion}</span>
        </span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-borde text-texto-suave transition-all group-hover:border-(--tec) group-hover:bg-(--tec) group-hover:text-white">
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-px group-hover:-translate-y-px" />
        </span>
      </div>
    </a>
  );
}

function CardSimple({ h }: { h: Herramienta }) {
  return (
    <a
      href={h.url}
      target="_blank"
      rel="noreferrer"
      className="group flex gap-3 rounded-xl border border-borde bg-superficie p-4 no-underline shadow-md transition-all hover:-translate-y-0.5 hover:border-(--tec) hover:shadow-xl"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-(--tec)/15 text-lg font-black text-(--tec)">
        {h.nombre[0]}
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-semibold text-texto">
          {h.nombre}
          <ExternalLink size={13} className="text-texto-suave opacity-0 transition-opacity group-hover:opacity-100" />
        </span>
        <span className="mt-0.5 block text-sm leading-snug text-texto-suave">{h.descripcion}</span>
      </span>
    </a>
  );
}
