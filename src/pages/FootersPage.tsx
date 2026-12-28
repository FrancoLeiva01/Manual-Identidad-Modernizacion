import { Galeria } from "../components/esqueletos/Galeria";
import { TituloBloque } from "../components/tecnologias/piezas";
import { footers } from "../content/esqueletos";
import { CodeBlockColapsable } from "../components/proyectoPage/codeBlockColapsable";
import { SeccionLayout, Subtitulo } from "../components/seccionLayout";
import footerSimpleCode from "../snippets/footers/footerSimple.tsx.txt?raw";
import footerHemerotecaCode from "../snippets/footers/footerHemeroteca.tsx.txt?raw";
import footerInstitucionalCode from "../snippets/footers/footerInstitucional.tsx.txt?raw";
import footerSimpaticoCode from "../snippets/footers/footerSimpatico.tsx.txt?raw";

export function Footers() {
  return (
    <SeccionLayout
      titulo="Footers"
      ejemplo={{ src: "/cardsHome/footers.png", alt: "Ejemplo de footer ilustrado con montañas y tres columnas de links" }}
      descripcion="Footers listos para reutilizar. Copiá el código y pegalo en tu proyecto."
    >
      <div className="flex flex-col gap-2">
        <TituloBloque>Esqueletos para tu página</TituloBloque>
        <p className="-mt-2 mb-2 text-base text-sobre-fondo-suave sm:text-lg">
          Tocá "Usar en mi página" en el que quieras y queda guardado en Crear +. Si tu página no lleva footer, lo marcás ahí.
        </p>
        <Galeria lista={footers} destino="footer" />
        <div className="mt-14">
          <TituloBloque>Con código listo (No son los de arriba)</TituloBloque>
        </div>
        {/* ================= SIMPLE ================= */}
        <Subtitulo>El Basicon</Subtitulo>
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1">
          Logo, links y copyright en una sola fila. Rapido y sencillo.
        </p>
        <CodeBlockColapsable
          codigo={footerSimpleCode}
          lenguaje="footer-simple.tsx"
        />

        {/* ================= HEMEROTECA ================= */}
        <Subtitulo>Hemeroteca</Subtitulo>
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1">
          Footer usado en el proyecto Hemeroteca. Mas claro y con una estetica
          de periodico y tipografia serif.
        </p>
        <CodeBlockColapsable
          codigo={footerHemerotecaCode}
          lenguaje="footer-hemeroteca.tsx"
        />

        {/* ================= INSTITUCIONAL ================= */}
        <Subtitulo>El Institucional</Subtitulo>
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1">
          Oscuro y en 4 columnas: marca, navegacion, contacto y horario de
          atencion. Franja de colores arriba y boton para volver al inicio.
        </p>
        <CodeBlockColapsable
          codigo={footerInstitucionalCode}
          lenguaje="footer-institucional.tsx"
        />

        {/* ================= SIMPATICO ================= */}
        <Subtitulo>El Simpatico</Subtitulo>
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1">
          Claro, con una ola arriba, tarjeta para reportar bugs, links tipo
          pastilla e indicador de "sistemas funcionando". Serio, pero no tanto.
        </p>
        <CodeBlockColapsable
          codigo={footerSimpaticoCode}
          lenguaje="footer-simpatico.tsx"
        />
      </div>
    </SeccionLayout>
  );
}
