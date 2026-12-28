import { Galeria } from "../components/esqueletos/Galeria";
import { TituloBloque } from "../components/tecnologias/piezas";
import { navbars, navsMoviles } from "../content/esqueletos";
import { CodeBlockColapsable } from "../components/proyectoPage/codeBlockColapsable";
import { SeccionLayout, Subtitulo } from "../components/seccionLayout";
import navbarBasicoCode from "../snippets/navbars/navbarBasico.tsx.txt?raw";
import navbarSimpaticoCode from "../snippets/navbars/navbarSimpatico.tsx.txt?raw";
import navbarModernoCode from "../snippets/navbars/navbarModerno.tsx.txt?raw";

export function Navbars() {
  return (
    <SeccionLayout
      titulo="Navbars"
      ejemplo={{ src: "/cardsHome/navbars.png", alt: "Ejemplos de navbars de sitios conocidos, con la altura de cada una en píxeles" }}
      descripcion="Barras de navegación listas para reutilizar. Copiá el código y pegalo en tu proyecto."
    >
      <div className="flex flex-col gap-2">
        <TituloBloque>Esqueletos para tu página</TituloBloque>
        <p className="-mt-2 mb-2 text-base text-sobre-fondo-suave sm:text-lg">
          Tocá "Usar en mi página" en el que quieras y queda guardado en Crear +. Si tu página no lleva navbar, lo marcás ahí.
        </p>
        <Galeria lista={navbars} destino="navbar" />
        <div id="menus-pestanas" className="mt-14 scroll-mt-20">
          <TituloBloque>Menús de pestañas</TituloBloque>
        </div>
        <p className="-mt-2 mb-2 text-base text-sobre-fondo-suave sm:text-lg">
          Barras de íconos que podés usar abajo en el celular, flotando abajo siempre o arriba a la derecha / al centro en la compu. Dónde va se elige en Crear +.
        </p>
        <Galeria lista={navsMoviles} destino="menuMovil" />
        <div className="mt-14">
          <TituloBloque>Con código listo (No son los de arriba)</TituloBloque>
        </div>
        {/* ================= BASICO ================= */}
        <Subtitulo>El Basicon</Subtitulo>
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1">
          Logo, links y boton de ingresar, con menu hamburguesa en el celular.
          Ideal para sistemas internos.
        </p>
        <CodeBlockColapsable
          codigo={navbarBasicoCode}
          lenguaje="navbar-basico.tsx"
        />

        {/* ================= SIMPATICO ================= */}
        <Subtitulo>El Simpatico</Subtitulo>
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1">
          Barra flotante tipo pastilla, link activo resaltado, campanita con
          contador y menu de usuario que saluda segun la hora del dia.
        </p>
        <CodeBlockColapsable
          codigo={navbarSimpaticoCode}
          lenguaje="navbar-simpatico.tsx"
        />

        {/* ================= MODERNO ================= */}
        <Subtitulo>El Moderno</Subtitulo>
        <p className="text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1">
          Transparente arriba y efecto vidrio al scrollear, indicador que se
          desliza entre links, buscador con atajo Ctrl K y toggle de tema
          animado. Para sitios publicos.
        </p>
        <CodeBlockColapsable
          codigo={navbarModernoCode}
          lenguaje="navbar-moderno.tsx"
        />
      </div>
    </SeccionLayout>
  );
}
