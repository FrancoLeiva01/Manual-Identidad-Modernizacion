import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const Editor = lazy(() => import("../editor/Editor"));

// El editor se baja recién cuando la persona se acerca al final de la página
export function ResultadoFinal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cerca, setCerca] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setCerca(true), { rootMargin: "800px" });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const espera = <div className="h-[min(85dvh,58rem)] animate-pulse rounded-xl bg-superficie-suave motion-reduce:animate-none" />;

  return (
    <section
      id="crear-resultado"
      className="mt-8 scroll-mt-20 rounded-2xl border border-borde bg-superficie p-4 shadow-lg sm:p-6"
    >
      <h2 className="text-lg font-black uppercase tracking-wide text-texto">Resultado final</h2>
      <p className="mb-5 text-sm text-texto-suave">
        Tocá un texto para cambiarlo y usá la × para sacar lo que no va. La IA recibe la página como la dejes acá.
      </p>
      <div ref={ref}>{cerca ? <Suspense fallback={espera}><Editor /></Suspense> : espera}</div>
      {children}
    </section>
  );
}
