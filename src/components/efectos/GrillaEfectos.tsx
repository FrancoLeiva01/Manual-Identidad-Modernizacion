import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Pause, Play } from "lucide-react";
import type { Paleta } from "../../content/paletas";
import { EFECTOS_RECOMENDADOS, type Efecto } from "../../content/efectos";
import { paletaDe } from "../../content/pedido";
import { usePedido } from "../../context/pedido";

const reduceMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Grupos de efectos con su demo en vivo. Tocar uno lo suma a tu página.
// Se usa en el paso "Efectos" de Crear + y en /efectos (con `grande`).
export function GrillaEfectos({
  grupos,
  grande = false,
}: {
  grupos: { titulo: string; lista: Efecto[] }[];
  grande?: boolean;
}) {
  const { pedido, actualizar } = usePedido();
  const [pausado, setPausado] = useState(reduceMovimiento);
  const paleta = paletaDe(pedido);
  const pasado = pedido.efectos.length > EFECTOS_RECOMENDADOS;

  const alternar = (id: string) =>
    actualizar({
      efectos: pedido.efectos.includes(id) ? pedido.efectos.filter((x) => x !== id) : [...pedido.efectos, id],
    });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className={"m-0 text-sm " + (pasado ? "font-semibold text-texto" : "text-texto-suave")}>
          {pasado
            ? `Ya elegiste ${pedido.efectos.length}. Con más de ${EFECTOS_RECOMENDADOS} la página marea: quedate con los mejores.`
            : `Con uno a ${EFECTOS_RECOMENDADOS} por página alcanza.`}
        </p>
        <button
          type="button"
          onClick={() => setPausado((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full border border-borde px-3 py-1.5 text-xs font-semibold text-texto transition-colors hover:border-marca hover:text-marca active:scale-[0.98] cursor-pointer"
        >
          {pausado ? <Play size={13} /> : <Pause size={13} />}
          {pausado ? "Ver animados" : "Pausar todo"}
        </button>
      </div>

      {grupos.map((g) => (
        <div key={g.titulo}>
          <h3 className="mb-3 text-base font-bold text-texto">{g.titulo}</h3>
          <div
            className={
              "grid grid-cols-2 gap-2 sm:gap-3 " +
              (grande ? "md:grid-cols-3 2xl:grid-cols-5" : "sm:grid-cols-3 xl:grid-cols-4")
            }
          >
            {g.lista.map((e) => (
              <FichaEfecto
                key={e.id}
                e={e}
                paleta={paleta}
                pausado={pausado}
                activo={pedido.efectos.includes(e.id)}
                onClick={() => alternar(e.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function FichaEfecto({
  e,
  paleta,
  pausado,
  activo,
  onClick,
}: {
  e: Efecto;
  paleta?: Paleta;
  pausado: boolean;
  activo: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  // Solo se mueven las que están en pantalla: son 25 y hay compus viejas
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entrada]) => setVisible(entrada.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const anda = visible && !pausado;
  const vars = paleta
    ? ({ "--sk-f0": paleta.fondo.hex, "--sk-t0": paleta.texto.hex, "--sk-a": paleta.acento.hex } as CSSProperties)
    : undefined;

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={
        "group flex flex-col overflow-hidden rounded-xl border-2 bg-superficie text-left transition-all hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer " +
        (activo ? "border-marca" : "border-borde hover:border-texto-suave")
      }
    >
      <span aria-hidden="true" className="sk-marco block w-full" style={vars}>
        <span
          className={
            "sk relative grid aspect-16/10 place-items-center overflow-hidden " +
            (e.oscuro ? "sk-d " : "") +
            (anda ? "ef-anda" : "")
          }
          style={{ color: "var(--sk-t)" }}
        >
          <e.Demo anda={anda} />
        </span>
      </span>
      <span className={"flex w-full flex-1 items-start justify-between gap-2 px-3 py-2.5 " + (activo ? "bg-marca/10" : "")}>
        <span className="min-w-0">
          <span className="block text-sm font-bold text-texto">{e.nombre}</span>
          <span className="block text-xs leading-snug text-texto-suave">{e.descripcion}</span>
        </span>
        <span
          className={
            "grid h-5 w-5 shrink-0 place-items-center rounded-full " +
            (activo ? "bg-marca text-white" : "border border-borde text-transparent")
          }
        >
          <Check size={11} strokeWidth={3} />
        </span>
      </span>
    </button>
  );
}
