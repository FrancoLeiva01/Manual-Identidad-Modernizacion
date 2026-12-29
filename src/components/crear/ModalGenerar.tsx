import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Download, ExternalLink, X } from "lucide-react";
import { slug, type Pedido } from "../../content/pedido";
import { TASTE_CARPETA, TASTE_COMANDO } from "../../content/taste";
import { crearZip, descargar } from "../../lib/zip";

// Se abre al copiar el prompt: explica cómo convertirlo en el proyecto con
// Claude Code en VS Code. Dos caminos:
//   1. Link vscode://anthropic.claude-code/open?prompt=… → la extensión de
//      Claude Code se abre con el prompt ya escrito (solo falta Enter).
//   2. Un .zip con PROMPT.md + CLAUDE.md + el comando /generar, para abrir la
//      carpeta en VS Code y escribir /generar.

const EXTENSION = "anthropic.claude-code";

// Se monta solo mientras está abierto: al cerrarlo, su estado se reinicia
export function ModalGenerar({
  onCerrar,
  pedido,
  prompt,
  copiado,
  onCopiar,
}: {
  onCerrar: () => void;
  pedido: Pedido;
  prompt: string;
  copiado: boolean;
  onCopiar: () => void;
}) {
  const tituloId = useId();
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const [bajado, setBajado] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    cerrarRef.current?.focus();
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", onKey);
    };
  }, [onCerrar]);

  const carpeta = slug(pedido.nombre).slice(1) || "mi-proyecto";
  const linkClaude = `vscode://${EXTENSION}/open?prompt=${encodeURIComponent(prompt)}`;

  function bajarZip() {
    descargar(crearZip(archivosDelProyecto(pedido, prompt)), `${carpeta}.zip`);
    setBajado(true);
  }

  // Portal al body: la barra del celular tiene backdrop-blur y atraparía el fixed
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6">
      <div aria-hidden="true" onClick={onCerrar} className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-borde bg-superficie shadow-2xl"
      >
        {/* Cabecera */}
        <div className="flex items-start gap-4 border-b border-borde px-5 py-4 sm:px-6">
          <span
            className={
              "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors " +
              (copiado ? "bg-green-600 text-white" : "bg-marca/10 text-marca")
            }
          >
            {copiado ? <Check size={20} strokeWidth={3} /> : <Copy size={18} />}
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={tituloId} className="text-lg font-black uppercase tracking-wide text-texto">
              {copiado ? "Prompt copiado" : "Tu prompt está listo"}
            </h2>
            <p className="text-sm text-texto-suave">
              Ahora generá el proyecto con Claude Code en VS Code. Elegí el camino que te quede más cómodo.
            </p>
          </div>
          <button
            ref={cerrarRef}
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="rounded-lg p-2 text-texto-suave transition-colors hover:bg-hover hover:text-texto active:scale-95 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Los dos caminos */}
        <div className="grid gap-4 overflow-y-auto p-5 sm:p-6 md:grid-cols-2">
          <Camino
            letra="A"
            titulo="Abrir directo en Claude Code"
            recomendado
            pasos={[
              <>
                Creá una carpeta vacía para el proyecto y abrila en VS Code: <Tecla>Archivo → Abrir carpeta</Tecla>.
              </>,
              <>Tocá el botón de abajo. Claude Code se abre con el prompt ya escrito.</>,
              <>
                Revisalo y apretá <Tecla>Enter</Tecla>. Claude arma todo en esa carpeta.
              </>,
            ]}
            nota={
              <>
                ¿No se abrió? Abrí Claude Code (el ícono de Claude arriba a la derecha) y pegá con{" "}
                <Tecla>Ctrl + V</Tecla>: el prompt ya está copiado.
              </>
            }
          >
            <a
              href={linkClaude}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-marca px-4 py-3 text-sm font-black uppercase tracking-wide text-white no-underline shadow-lg transition-all hover:-translate-y-px hover:brightness-110 active:translate-y-0 active:scale-[0.98]"
            >
              <ExternalLink size={16} /> Abrir en Claude Code
            </a>
          </Camino>

          <Camino
            letra="B"
            titulo="Bajar la carpeta del proyecto"
            pasos={[
              <>
                Bajá el <Tecla>{carpeta}.zip</Tecla> y descomprimilo donde quieras.
              </>,
              <>
                En VS Code: <Tecla>Archivo → Abrir carpeta</Tecla> y elegí la carpeta descomprimida.
              </>,
              <>
                Abrí Claude Code y escribí <Tecla>/generar</Tecla>. Lee el pedido y arma todo.
              </>,
            ]}
            nota={
              <>
                Trae el pedido (<code className="font-mono">PROMPT.md</code>), las reglas para Claude (
                <code className="font-mono">CLAUDE.md</code>) y el comando <code className="font-mono">/generar</code>. Si
                te falta la extensión, VS Code te ofrece instalarla.
              </>
            }
          >
            <button
              type="button"
              onClick={bajarZip}
              className={
                "flex w-full items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-black uppercase tracking-wide transition-all hover:-translate-y-px active:translate-y-0 active:scale-[0.98] cursor-pointer " +
                (bajado
                  ? "border-green-600 bg-green-600 text-white"
                  : "border-texto text-texto hover:bg-texto hover:text-superficie")
              }
            >
              {bajado ? <Check size={16} strokeWidth={3} /> : <Download size={16} />}
              {bajado ? "Descargado" : "Descargar .zip"}
            </button>
          </Camino>
        </div>

        {pedido.taste && (
          <p className="m-0 border-t border-borde px-5 py-3 text-xs leading-relaxed text-texto-suave sm:px-6">
            <b className="text-texto">Incluye la taste skill.</b> Al arrancar, Claude te va a pedir permiso para
            instalarla con <code className="font-mono">npx skills add</code>. Aceptá y sigue solo; si decís que no, arma
            la página igual.
          </p>
        )}

        {/* Pie */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-borde bg-superficie-suave px-5 py-3 text-xs text-texto-suave sm:px-6">
          <span>
            ¿Usás otra IA? Pegá el prompt en el chat y listo.
          </span>
          <button
            type="button"
            onClick={onCopiar}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-semibold text-texto transition-colors hover:bg-hover active:scale-95 cursor-pointer"
          >
            {copiado ? <Check size={13} /> : <Copy size={13} />}
            {copiado ? "Copiado" : "Copiar de nuevo"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Camino({
  letra,
  titulo,
  recomendado,
  pasos,
  nota,
  children,
}: {
  letra: string;
  titulo: string;
  recomendado?: boolean;
  pasos: ReactNode[];
  nota: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      className={
        "flex flex-col gap-4 rounded-xl border-2 p-4 " + (recomendado ? "border-marca bg-marca/5" : "border-borde")
      }
    >
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-texto text-sm font-black text-superficie">
          {letra}
        </span>
        <h3 className="flex-1 text-sm font-black uppercase tracking-wide text-texto">{titulo}</h3>
        {recomendado && (
          <span className="rounded-full bg-marca px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Más rápido
          </span>
        )}
      </div>
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {pasos.map((p, i) => (
          <li key={i} className="flex gap-3 text-sm leading-snug text-texto">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-borde text-[11px] font-bold text-texto-suave">
              {i + 1}
            </span>
            <span className="min-w-0">{p}</span>
          </li>
        ))}
      </ol>
      <div className="mt-auto flex flex-col gap-3">
        {children}
        <p className="m-0 text-xs leading-relaxed text-texto-suave">{nota}</p>
      </div>
    </section>
  );
}

function Tecla({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-md border border-borde bg-superficie-suave px-1.5 py-0.5 font-mono text-[12px] font-semibold text-texto">
      {children}
    </kbd>
  );
}

// ─── Lo que va adentro del .zip ───────────────────────────────────────
// Archivos en la raíz: "Extraer todo" de Windows ya crea la carpeta con el
// nombre del zip, así no queda una carpeta dentro de otra.
function archivosDelProyecto(pedido: Pedido, prompt: string) {
  const nombre = pedido.nombre.trim() || "Mi proyecto";
  return [
    { nombre: "PROMPT.md", contenido: prompt },
    {
      nombre: "CLAUDE.md",
      contenido: `# ${nombre}

Este proyecto se arma a partir del pedido en \`PROMPT.md\`, hecho con la página
"Crear tu página" del Manual de Identidad de la Secretaría de Modernización.

- \`PROMPT.md\` es la especificación: paleta, esqueletos, rutas, textos, funciones y stack.
  Seguila al pie de la letra; lo que no diga, decidilo vos con criterio.
- Generá el proyecto en ESTA carpeta (no en una subcarpeta). Si usás un
  scaffolder, corrélo sobre la carpeta actual (por ejemplo \`npm create vite@latest .\`).
- No borres \`PROMPT.md\` ni este archivo: sirven para cambios futuros.
${
        pedido.taste
          ? `- Para todo lo visual usá la skill \`design-taste-frontend\` (\`${TASTE_CARPETA}\`). Si falta, instalala con
  \`${TASTE_COMANDO}\`.
  Si contradice a \`PROMPT.md\`, gana \`PROMPT.md\`.
`
          : ""
      }- Al terminar, instalá las dependencias, verificá que compile y explicá cómo
  levantarlo en modo desarrollo.
`,
    },
    {
      nombre: ".claude/commands/generar.md",
      contenido: `---
description: Genera el proyecto completo a partir de PROMPT.md
---

Leé \`PROMPT.md\` y \`CLAUDE.md\` de esta carpeta y armá el proyecto completo acá,
siguiendo todo lo que pide el prompt. Si la carpeta ya tiene código, continuá
desde lo que hay en vez de empezar de cero.

$ARGUMENTS
`,
    },
    // La skill pesa más de 100 MB y se vuelve a instalar con un comando: no se sube al repo
    ...(pedido.taste
      ? [{ nombre: ".gitignore", contenido: `node_modules\ndist\n.env\n.taste-skill\n${TASTE_CARPETA}\n` }]
      : []),
    {
      // Si falta la extensión, VS Code ofrece instalarla al abrir la carpeta
      nombre: ".vscode/extensions.json",
      contenido: JSON.stringify({ recommendations: [EXTENSION] }, null, 2) + "\n",
    },
    {
      nombre: "LEEME.txt",
      contenido: `${nombre}

Cómo generar el proyecto:
1. Abrí esta carpeta en VS Code (Archivo > Abrir carpeta).
2. Abrí Claude Code (el ícono de Claude arriba a la derecha).
3. Escribí /generar y apretá Enter.

Si no tenés Claude Code: instalá la extensión "Claude Code" de Anthropic
desde el panel de extensiones de VS Code.
`,
    },
  ];
}
