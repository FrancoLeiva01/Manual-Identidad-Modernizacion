import type { ReactNode } from "react";

// Título de bloque sobre la foto de fondo
export function TituloBloque({ children, extra }: { children: ReactNode; extra?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h2 className="flex items-center gap-3 text-xl font-black uppercase tracking-wide text-sobre-fondo sm:text-2xl">
        <span className="h-6 w-1.5 rounded-full bg-marca" />
        {children}
      </h2>
      {extra}
    </div>
  );
}
