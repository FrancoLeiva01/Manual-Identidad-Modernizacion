import { useState } from "react";
import { Dices, Undo2 } from "lucide-react";
import { Marco } from "../esqueletos/Marco";
import { aplicarCombo, combos, sorprender } from "../../content/combos";
import { paletas } from "../../content/paletas";
import { personalidadDe } from "../../content/personalidades";
import { usePedido } from "../../context/pedido";
import type { Pedido } from "../../content/pedido";
import { piezasDe } from "./piezas";

// Combos listos y "Sorprendeme". Reemplazan lo elegido, así que cada uno se
// puede deshacer (mientras no se haya tocado otra cosa después).
export function ArranqueRapido() {
  const { pedido, actualizar } = usePedido();
  const [historial, setHistorial] = useState<{ antes: Pedido; despues: Pedido; texto: string }[]>([]);

  const ultimo = historial.at(-1);
  const vigente = ultimo && JSON.stringify(ultimo.despues) === JSON.stringify(pedido) ? ultimo : undefined;

  function aplicar(despues: Pedido, texto: string) {
    setHistorial((h) => [...h, { antes: pedido, despues, texto }]);
    actualizar(despues);
  }

  function deshacer() {
    if (!vigente) return;
    actualizar(vigente.antes);
    setHistorial((h) => h.slice(0, -1));
  }

  function tirarDados() {
    const nuevo = sorprender(pedido);
    aplicar(nuevo, `Salió ${personalidadDe(nuevo.personalidad)?.nombre.toLowerCase()} con la paleta ${nuevo.paleta}.`);
  }

  return (
    <section
      id="crear-rapido"
      className="scroll-mt-24 rounded-2xl border border-borde bg-superficie p-5 shadow-lg sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-lg font-black uppercase tracking-wide text-texto">Arrancá con un combo</h2>
          <p className="text-sm text-texto-suave">Completa todo de una y después cambiás lo que quieras.</p>
        </div>
        <button
          type="button"
          onClick={tirarDados}
          className="group inline-flex items-center gap-2 rounded-xl bg-texto px-4 py-2.5 text-sm font-bold text-superficie transition-all hover:-translate-y-px active:translate-y-0 active:scale-[0.98] cursor-pointer"
        >
          <Dices size={18} className="transition-transform duration-300 group-hover:rotate-12 group-active:rotate-180 motion-reduce:transform-none" />
          Sorprendeme
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-3">
        {combos.map((c) => {
          const { Navbar, Sidebar, Footer, Cuerpo } = piezasDe(c.diseno);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => aplicar(aplicarCombo(pedido, c), `Combo ${c.nombre} aplicado.`)}
              className="flex flex-col gap-2 rounded-xl border-2 border-borde p-2 text-left transition-all hover:-translate-y-0.5 hover:border-marca active:scale-[0.99] cursor-pointer"
            >
              <Marco
                paleta={paletas.find((x) => x.nombre === c.diseno.paleta)}
                barra={false}
                className="w-full"
                Navbar={Navbar}
                Sidebar={Sidebar}
                Footer={Footer}
                Cuerpo={Cuerpo}
              />
              <span className="block px-1 pb-0.5">
                <span className="block text-sm font-bold text-texto">{c.nombre}</span>
                <span className="block text-xs leading-snug text-texto-suave">{c.descripcion}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <p role="status" className="m-0 text-texto-suave">
          {vigente ? vigente.texto : "No toca el nombre, la descripción ni el stack."}
        </p>
        {vigente && (
          <button
            type="button"
            onClick={deshacer}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-semibold text-acento transition-colors hover:bg-hover active:scale-[0.98] cursor-pointer"
          >
            <Undo2 size={15} /> Deshacer
          </button>
        )}
      </div>
    </section>
  );
}
