import { Galeria } from "../components/esqueletos/Galeria";
import { CodeBlockColapsable } from "../components/proyectoPage/codeBlockColapsable";
import { SeccionLayout, Subtitulo } from "../components/seccionLayout";
import { homes, paginas, pantallasMoviles } from "../content/esqueletos";
import homeBasicoCode from "../snippets/homes/homeBasico.tsx.txt?raw";
import homeSimpaticoCode from "../snippets/homes/homeSimpatico.tsx.txt?raw";
import homeModernoCode from "../snippets/homes/homeModerno.tsx.txt?raw";

const TEXTO =
  "text-slate-600 dark:text-slate-200 leading-relaxed text-base sm:text-xl my-1";

export function Layouts() {
  return (
    <SeccionLayout
      titulo="Layouts"
      ejemplo={{
        src: "/cardsHome/homes.jpg",
        alt: "Ejemplo de home con foto a pantalla completa, título centrado y botón",
      }}
      descripcion="Esqueletos de páginas para arrancar: elegí cómo es tu Home, sumá otras páginas como rutas y llevate todo en un prompt desde Crear +."
    >
      <div className="flex flex-col gap-2 -mt-10">
        <Subtitulo>Homes</Subtitulo>
        <p className={TEXTO}>
          La primera pantalla de tu sitio. Elegí una sola.
        </p>
        <Galeria lista={homes} destino="home" />

        <Subtitulo>Otras páginas</Subtitulo>
        <p className={TEXTO}>
          Sumá las que necesites como rutas extra (listado, contacto, login…).
        </p>
        <Galeria lista={paginas} destino="ruta" />

        <Subtitulo>Pantallas de celular</Subtitulo>
        <p className={TEXTO}>
          Para apps o sitios pensados para el teléfono. También se suman como
          rutas.
        </p>
        <Galeria lista={pantallasMoviles} destino="ruta" />

        <Subtitulo>Con código listo (No son los de arriba)</Subtitulo>
        <p className={TEXTO}>Homes que ya armamos, para copiar y pegar.</p>

        <p className="mt-4 text-xl font-bold text-sobre-fondo">El Basicon</p>
        <p className={TEXTO}>
          Titulo, 3 indicadores y una tabla con las ultimas cargas. Sin
          animaciones ni degradados: se ve bien en cualquier monitor.
        </p>
        <CodeBlockColapsable
          codigo={homeBasicoCode}
          lenguaje="home-basico.tsx"
        />

        <p className="mt-4 text-xl font-bold text-sobre-fondo">El Simpatico</p>
        <p className={TEXTO}>
          Saludo segun la hora, barra de progreso del mes, indicadores con
          iconos, accesos rapidos y un "tip del dia".
        </p>
        <CodeBlockColapsable
          codigo={homeSimpaticoCode}
          lenguaje="home-simpatico.tsx"
        />

        <p className="mt-4 text-xl font-bold text-sobre-fondo">El Moderno</p>
        <p className={TEXTO}>
          Grilla tipo bento: hero oscuro con degradados difuminados, grafico de
          visitas y anillo de progreso en SVG puro, timeline de actividad y
          tarjeta de proximo evento. Para sitios publicos.
        </p>
        <CodeBlockColapsable
          codigo={homeModernoCode}
          lenguaje="home-moderno.tsx"
        />
      </div>
    </SeccionLayout>
  );
}
