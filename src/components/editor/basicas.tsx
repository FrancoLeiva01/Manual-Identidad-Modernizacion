import { useLayoutEffect, useRef, type CSSProperties, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { Image as IconoFoto, X } from "lucide-react";
import { useEditor, usePieza } from "./contexto";

const limpio = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();

// Texto que se edita en el lugar: Enter o salir guarda, Escape vuelve atrás
export function Editable({
  valor,
  etiqueta,
  onGuardar,
  className = "",
}: {
  valor: string;
  etiqueta: string;
  onGuardar: (texto: string) => void;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  // El texto lo maneja el navegador mientras se escribe; React solo lo pone al cambiar el valor
  useLayoutEffect(() => {
    if (ref.current && ref.current.textContent !== valor) ref.current.textContent = valor;
  }, [valor]);

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      e.currentTarget.blur();
    } else if (e.key === "Escape") {
      e.currentTarget.textContent = valor;
      e.currentTarget.blur();
    }
  }

  function onBlur(e: FocusEvent<HTMLElement>) {
    const nuevo = limpio(e.currentTarget.textContent);
    if (nuevo !== valor) onGuardar(nuevo);
    else e.currentTarget.textContent = valor;
  }

  return (
    <span
      ref={ref}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      role="textbox"
      tabIndex={0}
      aria-label={etiqueta}
      spellCheck={false}
      className={"ed-texto " + className}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    />
  );
}

// Un texto de la pieza. Si se deja vacío, se quita.
export function T({ c, className }: { c: string; className?: string }) {
  const { escribir, quitar } = useEditor();
  const pz = usePieza();
  if (!pz.esta(c)) return null;
  return (
    <Editable
      valor={pz.valor(c)}
      etiqueta={pz.nombre(c)}
      className={className}
      onGuardar={(t) => (t ? escribir(pz.clave(c), t, pz.original(c)) : quitar(pz.clave(c)))}
    />
  );
}

// Algo que se puede borrar con la ×
export function Q({
  c,
  afuera = false,
  className = "",
  style,
  children,
}: {
  c: string;
  // La × va por fuera de la esquina (cosas chicas: botones, links)
  afuera?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const { quitar } = useEditor();
  const pz = usePieza();
  if (!pz.esta(c)) return null;
  const nombre = `Quitar ${pz.nombre(c).toLowerCase()}`;
  return (
    <div className={"ed-q " + className} style={style}>
      {children}
      <button
        type="button"
        className={"ed-x" + (afuera ? " ed-x-afuera" : "")}
        title={nombre}
        aria-label={nombre}
        onClick={() => quitar(pz.clave(c))}
      >
        <X size={13} strokeWidth={3} />
      </button>
    </div>
  );
}

// Título, bajada o etiqueta suelta, con su ×
export function Texto({ c, className = "" }: { c: string; className?: string }) {
  return (
    <Q c={c} afuera className={"w-fit max-w-full " + className}>
      <T c={c} />
    </Q>
  );
}

export function Boton({ c, segundo = false, chico = false, className = "" }: { c: string; segundo?: boolean; chico?: boolean; className?: string }) {
  return (
    <Q c={c} afuera className={"w-fit " + className}>
      <span className={"ed-boton w-full " + (segundo ? "ed-boton-2 " : "") + (chico ? "ed-chico" : "")}>
        <T c={c} />
      </span>
    </Q>
  );
}

// El lugar de una foto. El texto le cuenta a la IA qué imagen poner.
export function Foto({ c, className = "", style, redonda = true }: { c: string; className?: string; style?: CSSProperties; redonda?: boolean }) {
  return (
    <div className={"ed-foto " + className} style={{ borderRadius: redonda ? "var(--e-r)" : 0, ...style }}>
      <IconoFoto size={22} strokeWidth={1.6} aria-hidden="true" />
      <T c={c} />
    </div>
  );
}

// Nombre del sitio: es el mismo del paso 1
export function Marca({ grande = false, soloIcono = false }: { grande?: boolean; soloIcono?: boolean }) {
  const { nombre, cambiarNombre } = useEditor();
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <span aria-hidden="true" className={"ed-icono ed-tit " + (grande ? "" : "h-8! w-8! text-sm")}>
        {nombre[0].toUpperCase()}
      </span>
      {!soloIcono && (
        <Editable
          valor={nombre}
          etiqueta="Nombre del sitio"
          className={"ed-tit " + (grande ? "text-xl" : "text-base")}
          onGuardar={cambiarNombre}
        />
      )}
    </span>
  );
}
