import type { Paleta } from "../../content/paletas";
import type { Personalidad } from "../../content/personalidades";
import { textoSobre } from "../../lib/color";
import "./fuentes.css";

// Un título y un botón con la tipografía y las formas de la personalidad
export function MuestraPersonalidad({ x, paleta }: { x: Personalidad; paleta?: Paleta }) {
  const fondo = paleta?.fondo.hex ?? "#f8fafc";
  const texto = paleta?.texto.hex ?? "#0f172a";
  const acento = paleta?.acento.hex ?? "#f97316";
  const { titulo, boton, fuente, estiloTitulo, estiloBoton } = x.muestra;
  return (
    <span
      aria-hidden="true"
      className="flex aspect-16/10 w-full flex-col items-start justify-center gap-3 overflow-hidden rounded-lg px-4 [container-type:inline-size]"
      style={{ background: fondo, color: texto, fontFamily: `"${fuente}", sans-serif`, fontWeight: "normal" }}
    >
      <span className="block text-[11cqw] leading-tight whitespace-nowrap">
        <span className="block" style={estiloTitulo}>
          {titulo}
        </span>
      </span>
      <span
        className="block px-3 py-1.5 text-[min(0.875rem,8.5cqw)] leading-tight whitespace-nowrap"
        style={{ background: acento, color: textoSobre(acento), ...estiloBoton }}
      >
        {boton}
      </span>
    </span>
  );
}
