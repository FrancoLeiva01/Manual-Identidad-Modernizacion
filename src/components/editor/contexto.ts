import { createContext, useContext } from "react";
import { itemsConClave, nombreCampo, textoOriginal, type Pieza } from "../../content/contenidoEditor";

export interface ContextoEditor {
  textos: Record<string, string>;
  quitados: Set<string>;
  escribir: (clave: string, texto: string, original: string) => void;
  quitar: (clave: string) => void;
  nombre: string;
  cambiarNombre: (nombre: string) => void;
}

export const EditorContexto = createContext<ContextoEditor | null>(null);
export const PiezaContexto = createContext<Pieza | null>(null);

export function useEditor() {
  const ctx = useContext(EditorContexto);
  if (!ctx) throw new Error("Las piezas del editor van dentro de <Editor>");
  return ctx;
}

// La pieza actual (home, navbar…) y cómo leer sus campos: "titulo", "cards.0.texto"
export function usePieza() {
  const ed = useEditor();
  const pz = useContext(PiezaContexto);
  if (!pz) throw new Error("Falta <PiezaContexto>");
  const clave = (c: string) => `${pz.base}.${c}`;
  return {
    clave,
    // Un campo desaparece si se borró él o el bloque que lo contiene
    esta: (c: string) => {
      const partes = c.split(".");
      return !partes.some((_, i) => ed.quitados.has(clave(partes.slice(0, i + 1).join("."))));
    },
    original: (c: string) => textoOriginal(c, pz.contenido),
    valor: (c: string) => ed.textos[clave(c)] ?? textoOriginal(c, pz.contenido),
    nombre: (c: string) => nombreCampo(c, pz.contenido),
    // Claves de los items de una lista que siguen en la página
    items: (c: string) => {
      const v = pz.contenido[c];
      if (!Array.isArray(v) || ed.quitados.has(clave(c))) return [];
      return itemsConClave(v)
        .map(({ k }) => `${c}.${k}`)
        .filter((r) => !ed.quitados.has(clave(r)));
    },
  };
}
