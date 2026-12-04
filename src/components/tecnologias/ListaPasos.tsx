import type { Paso } from "../../content/tecnologias";
import { CodeBlockColapsable } from "../proyectoPage/codeBlockColapsable";
import { PromptIA } from "./PromptIA";
import { TextoRico } from "./TextoRico";

// Paso a paso numerado con línea vertical. Toma el color de --tec.
export function ListaPasos({ pasos }: { pasos: Paso[] }) {
  return (
    <ol className="relative m-0 list-none space-y-6 p-0">
      {/* Línea vertical que une los pasos */}
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[19px] w-0.5 bg-linear-to-b from-(--tec) via-white/30 to-transparent"
      />
      {pasos.map((p, i) => (
        <li key={p.titulo} id={`paso-${i + 1}`} className="relative flex scroll-mt-24 gap-4">
          <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-(--tec) bg-slate-900 text-sm font-black text-white shadow-lg">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1 rounded-2xl border border-borde bg-superficie p-5 shadow-lg sm:p-6">
            <h3 className="text-lg font-bold text-texto sm:text-xl">{p.titulo}</h3>
            <TextoRico texto={p.texto} className="mt-2 text-[15px] text-texto-suave" />
            {p.codigo && (
              <div className="mt-4 flex flex-col gap-3">
                {p.codigo.map((c, j) => (
                  <CodeBlockColapsable key={j} codigo={c.contenido} lenguaje={c.lenguaje} />
                ))}
              </div>
            )}
            {p.prompt && (
              <div className="mt-4">
                <PromptIA prompt={p.prompt} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
