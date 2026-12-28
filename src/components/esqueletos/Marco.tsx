import type { ComponentType, CSSProperties } from "react";
import type { Paleta } from "../../content/paletas";

function BarraNavegador() {
  return (
    <div className="relative z-10 flex h-5 items-center gap-1 bg-slate-200 px-2.5 dark:bg-slate-800">
      <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
    </div>
  );
}

// Ventanita donde se arma una página con esqueletos: navbar arriba,
// sidebar a la izquierda, contenido y footer. Si se pasa una paleta,
// todo se pinta con sus colores.
export function Marco({
  paleta,
  Navbar,
  Sidebar,
  Cuerpo,
  Footer,
  relacion = "16 / 10",
  barra = true,
  escala = 1,
  className = "",
}: {
  paleta?: Paleta | null;
  Navbar?: ComponentType | null;
  Sidebar?: ComponentType | null;
  Cuerpo?: ComponentType | null;
  Footer?: ComponentType | null;
  relacion?: string;
  // Barrita de navegador arriba (los tres puntitos)
  barra?: boolean;
  // Agranda los bloques (zoom) para mostrar una sola pieza, ej: solo la navbar
  escala?: number;
  className?: string;
}) {
  const vars = paleta
    ? ({ "--sk-f0": paleta.fondo.hex, "--sk-t0": paleta.texto.hex, "--sk-a": paleta.acento.hex } as CSSProperties)
    : undefined;

  return (
    <div
      aria-hidden="true"
      style={vars}
      className={"sk-marco overflow-hidden rounded-xl ring-1 ring-black/10 dark:ring-white/10 " + className}
    >
      {barra && <BarraNavegador />}
      <div
        className="sk flex flex-col overflow-hidden"
        style={{ aspectRatio: relacion, fontSize: escala === 1 ? undefined : `${escala}cqw` }}
      >
        {Navbar && (
          <div className="shrink-0">
            <Navbar />
          </div>
        )}
        <div className="flex min-h-0 flex-1">
          {Sidebar && <Sidebar />}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-hidden">{Cuerpo && <Cuerpo />}</div>
            {Footer && (
              <div className="shrink-0">
                <Footer />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Captura de un sitio real que usa el layout, con el esquema en la esquina
// (el esquema sí se pinta con la paleta elegida).
export function MarcoFoto({
  paleta,
  foto,
  lado = "center",
  Vista,
  barra = true,
  relacion = "16 / 10",
}: {
  paleta?: Paleta | null;
  foto: string;
  lado?: "left" | "center" | "right";
  Vista: ComponentType;
  barra?: boolean;
  relacion?: string;
}) {
  return (
    <div aria-hidden="true" className="relative overflow-hidden rounded-xl ring-1 ring-black/10 dark:ring-white/10">
      {barra && <BarraNavegador />}
      <img
        src={foto}
        alt=""
        loading="lazy"
        style={{ aspectRatio: relacion, objectPosition: lado }}
        className="block w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
      />
      <div className="absolute right-[3%] bottom-[4%] w-[30%] rounded-xl shadow-lg ring-2 ring-white">
        <Marco paleta={paleta} barra={false} Cuerpo={Vista} />
      </div>
    </div>
  );
}

// Teléfono con isla, barra de estado, la pantalla, el menú inferior (si hay)
// y la rayita de inicio. 1em = 1% del ancho del teléfono.
export function MarcoMovil({
  paleta,
  Pantalla,
  Menu,
  className = "",
}: {
  paleta?: Paleta | null;
  Pantalla?: ComponentType | null;
  Menu?: ComponentType | null;
  className?: string;
}) {
  const vars = paleta
    ? ({ "--sk-f0": paleta.fondo.hex, "--sk-t0": paleta.texto.hex, "--sk-a": paleta.acento.hex } as CSSProperties)
    : undefined;

  return (
    <div aria-hidden="true" style={vars} className={"sk-marco " + className}>
      <div
        className="sk relative flex flex-col overflow-hidden rounded-[13em] border-[2.4em] border-slate-900 shadow-[0_2em_5em_-2em_rgb(0_0_0/0.5)] dark:border-slate-700"
        style={{ aspectRatio: "9 / 19" }}
      >
        {/* Barra de estado + isla */}
        <div className="relative flex h-[11em] shrink-0 items-center justify-between px-[9em]">
          <div className="sk-x h-[2em] w-[10em]" />
          <div className="absolute top-[2.4em] left-1/2 h-[6.4em] w-[27em] -translate-x-1/2 rounded-full bg-slate-900" />
          <div className="flex gap-[1.2em]">
            <div className="sk-x h-[2em] w-[3em]" />
            <div className="sk-x h-[2em] w-[5em]" />
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">{Pantalla && <Pantalla />}</div>
        {Menu && (
          <div className="shrink-0">
            <Menu />
          </div>
        )}
        <div className="flex h-[5em] shrink-0 items-center justify-center">
          <div className="sk-x h-[1.2em] w-[34em] rounded-full! opacity-60" />
        </div>
      </div>
    </div>
  );
}

// Una pieza suelta (ej: el menú de pestañas) para apoyar encima de un Marco.
// Se mide con su propio ancho: 1em = 1% del ancho de esta caja.
export function PiezaSuelta({
  paleta,
  Vista,
  className = "",
}: {
  paleta?: Paleta | null;
  Vista: ComponentType;
  className?: string;
}) {
  const vars = paleta
    ? ({ "--sk-f0": paleta.fondo.hex, "--sk-t0": paleta.texto.hex, "--sk-a": paleta.acento.hex } as CSSProperties)
    : undefined;
  return (
    <div aria-hidden="true" style={vars} className={"sk-marco pointer-events-none " + className}>
      <div className="sk" style={{ background: "transparent" }}>
        <Vista />
      </div>
    </div>
  );
}
