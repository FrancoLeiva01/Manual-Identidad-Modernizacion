import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { FondoFoto } from "./home/fondoFoto";

// Layout común de las secciones de componentes (/footers, /navbars, /homes, /sidebars)
interface SeccionLayoutProps {
  titulo: string;
  descripcion: string;
  // Imagen de ejemplo que acompaña al título
  ejemplo?: { src: string; alt: string };
  children?: ReactNode;
}

export function SeccionLayout({
  titulo,
  descripcion,
  ejemplo,
  children,
}: SeccionLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* FONDO: mismo que el Home */}
      <FondoFoto />

      {/* CONTENIDO */}
      <div className="relative px-4 pt-20 pb-12 max-w-full mx-auto sm:px-8">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-sobre-fondo-suave hover:text-sobre-fondo"
        >
          <ArrowLeft size={16} /> Volver al inicio
        </Link>

        <section
          className={
            ejemplo
              ? "mb-10 grid items-center gap-8 xl:grid-cols-2"
              : "mb-6 max-w-3xl"
          }
        >
          <div>
            <div className="mb-6 h-1 w-16 rounded-full bg-marca" />
            <h1 className="text-4xl font-black uppercase leading-[0.9] text-sobre-fondo dark:drop-shadow-lg sm:text-5xl md:text-7xl">
              {titulo}
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed font-medium text-sobre-fondo-suave">
              {descripcion}
            </p>
          </div>
          {ejemplo && (
            <img
              src={ejemplo.src}
              alt={ejemplo.alt}
              className="max-h-96 max-w-full rounded-xl border border-sobre-fondo-borde shadow-lg xl:justify-self-end"
            />
          )}
        </section>

        {children ?? (
          <div className="mt-10 max-w-3xl rounded-xl border border-dashed border-sobre-fondo-borde bg-panel-foto p-5 sm:p-8 text-texto">
            Todavía no hay componentes cargados en esta sección. Pronto...
            (palabra oficial de la administración pública).
          </div>
        )}
      </div>
    </div>
  );
}

export function Subtitulo({ children }: { children: string }) {
  return (
    <p className="mt-10 text-2xl sm:text-3xl font-bold uppercase tracking-wide text-cyan-400">
      {children}
    </p>
  );
}
