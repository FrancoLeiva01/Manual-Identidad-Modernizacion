import type { ReactNode } from "react";
import {
  Bell,
  Calendar,
  ChartColumn,
  CreditCard,
  FileText,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Plus,
  Search,
  Settings,
  Smartphone,
  Users,
  Zap,
} from "lucide-react";
import { Boton, Foto, Q, T, Texto } from "./basicas";
import { usePieza } from "./contexto";

export const SECCION = "px-5 py-12 @3xl:px-10 @3xl:py-16";

export function Buscador({ conBoton = false, className = "" }: { conBoton?: boolean; className?: string }) {
  return (
    <Q c="buscador" className={"ed-campo ed flex items-center gap-3 p-2 pl-4 " + className}>
      <Search size={18} aria-hidden="true" className="shrink-0" />
      <span className="min-w-0 flex-1 py-1.5 text-left">
        <T c="buscador" />
      </span>
      {conBoton && <Boton c="boton" chico className="mr-6" />}
    </Q>
  );
}

export function HeroCentrado() {
  const { items } = usePieza();
  const iconos = [Zap, Smartphone, HeartHandshake];
  return (
    <>
      <div className={SECCION + " flex flex-col items-center gap-5 text-center @3xl:pt-24"}>
        <Q c="etiqueta" afuera className="ed-card w-fit rounded-full! px-3.5 py-1 text-sm font-semibold">
          <T c="etiqueta" />
        </Q>
        <Texto c="titulo" className="ed-tit ed-t1 @3xl:max-w-4xl" />
        <Texto c="bajada" className="ed-suave text-lg @3xl:max-w-xl" />
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Boton c="boton" />
          <Boton c="boton2" segundo />
        </div>
      </div>
      {items("cards").length > 0 && (
        <div className="grid gap-4 px-5 pb-16 @3xl:grid-flow-col @3xl:auto-cols-fr @3xl:px-10">
          {items("cards").map((r, i) => {
            const Icono = iconos[i % 3];
            return (
              <Q key={r} c={r} className="ed-card flex flex-col items-start gap-3 p-6">
                <span className="ed-icono">
                  <Icono size={20} aria-hidden="true" />
                </span>
                <span className="ed-tit ed-t3">
                  <T c={`${r}.titulo`} />
                </span>
                <span className="ed-suave">
                  <T c={`${r}.texto`} />
                </span>
              </Q>
            );
          })}
        </div>
      )}
    </>
  );
}

export function HeroDividido() {
  const { esta } = usePieza();
  return (
    <div className={"grid @3xl:min-h-140 " + (esta("foto") ? "@3xl:grid-cols-2" : "")}>
      {esta("foto") && (
        <Q c="foto" className="order-2 grid @3xl:order-none">
          <Foto c="foto" redonda={false} className="min-h-72" />
        </Q>
      )}
      <div className="flex flex-col justify-center gap-5 px-5 py-14 @3xl:px-14">
        <Texto c="titulo" className="ed-tit ed-t1" />
        <Texto c="bajada" className="ed-suave text-lg" />
        <div className="mt-2 flex w-full max-w-72 flex-col gap-3">
          <Boton c="boton" className="w-full!" />
          <Boton c="boton2" segundo className="w-full!" />
        </div>
      </div>
    </div>
  );
}

export function Portal() {
  const { items } = usePieza();
  const iconos = [Calendar, CreditCard, FileText, MessageCircle, MapPin, Users];
  return (
    <>
      <div className="ed-inv flex flex-col items-center gap-5 px-5 py-14 text-center @3xl:px-10 @3xl:py-20">
        <Texto c="titulo" className="ed-tit ed-t1" />
        <Texto c="bajada" className="ed-suave text-lg @3xl:max-w-xl" />
        <Buscador conBoton className="w-full max-w-2xl" />
      </div>
      {items("categorias").length > 0 && (
        <div className={SECCION + " grid gap-4 pb-6! @xl:grid-cols-2 @4xl:grid-cols-3"}>
          {items("categorias").map((r, i) => {
            const Icono = iconos[i % 6];
            return (
              <Q key={r} c={r} className="ed-card flex items-center gap-4 p-5 pr-9">
                <span className="ed-icono">
                  <Icono size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <T c={`${r}.titulo`} className="font-bold" />
                  <span className="ed-suave block text-[15px]">
                    <T c={`${r}.texto`} />
                  </span>
                </span>
              </Q>
            );
          })}
        </div>
      )}
      {items("novedades").length > 0 && (
        <Q c="novedades" className={SECCION}>
          <Texto c="tituloNovedades" className="ed-tit ed-t2 mb-6" />
          <div className="grid gap-6 @3xl:grid-flow-col @3xl:auto-cols-fr">
            {items("novedades").map((r) => (
              <Q key={r} c={r} className="flex items-start gap-4 pr-7">
                <span aria-hidden="true" className="ed-foto h-20 w-20 shrink-0" style={{ borderRadius: "var(--e-r)" }} />
                <span className="min-w-0">
                  <T c={`${r}.titulo`} className="font-bold" />
                  <span className="ed-suave mt-1 block text-[15px]">
                    <T c={`${r}.texto`} />
                  </span>
                </span>
              </Q>
            ))}
          </div>
        </Q>
      )}
    </>
  );
}

export function FullBleed() {
  return (
    <div className="ed-foto relative min-h-150 items-start! justify-between! gap-20! p-5! text-left! @3xl:p-10!">
      <Foto c="foto" className="bg-none! bg-transparent! p-0!" />
      <div
        className="ed-inv -m-5 flex flex-col items-start gap-4 self-stretch bg-transparent! p-5 pt-24 text-base @3xl:-m-10 @3xl:p-10 @3xl:pt-28"
        style={{ "--e-f": "#0b0b0b", "--e-t": "#ffffff", color: "#fff", background: "linear-gradient(to top, rgb(0 0 0 / 0.86) 55%, transparent)" } as object}
      >
        <Texto c="etiqueta" className="font-semibold" />
        <Texto c="titulo" className="ed-tit ed-t1 @3xl:max-w-3xl" />
        <Texto c="bajada" className="text-lg @3xl:max-w-xl" />
        <Boton c="boton" className="mt-2" />
      </div>
    </div>
  );
}

export function Asimetrico() {
  const { esta } = usePieza();
  const foto = (k: number, clase: string) =>
    esta(`fotos.${k}`) && (
      <Q c={`fotos.${k}`} className={"grid " + clase}>
        <Foto c={`fotos.${k}.foto`} />
      </Q>
    );
  return (
    <div className={SECCION + " grid grid-cols-2 gap-5 @3xl:grid-cols-12 @3xl:gap-x-8"}>
      {foto(0, "min-h-44 @3xl:col-span-3 @3xl:mb-24")}
      <div className="order-first col-span-2 flex flex-col items-start gap-4 @3xl:order-none @3xl:col-span-5 @3xl:self-center">
        <div className="ed-tit ed-t1 flex flex-col uppercase">
          <Texto c="titulo" />
          <Texto c="destacado" className="italic" />
        </div>
        <Texto c="bajada" className="ed-suave" />
        <Boton c="boton" />
      </div>
      {foto(1, "min-h-44 @3xl:col-span-4 @3xl:row-span-2 @3xl:min-h-130")}
      {foto(2, "col-span-2 min-h-52 @3xl:col-span-6 @3xl:col-start-2")}
    </div>
  );
}

const ALTOS = [15, 21, 12, 19, 13, 17, 20, 14, 16];

export function FotosLadrillo() {
  const { items } = usePieza();
  return (
    <div className="columns-2 gap-4 @3xl:columns-3">
      {items("fotos").map((r) => (
        <Q key={r} c={r} className="mb-4 break-inside-avoid">
          <Foto c={`${r}.foto`} style={{ height: `${ALTOS[Number(r.split(".")[1]) % 9]}rem` }} />
        </Q>
      ))}
    </div>
  );
}

export function Masonry() {
  return (
    <div className={SECCION}>
      <div className="mb-10 flex flex-col items-center gap-4 text-center">
        <Texto c="titulo" className="ed-tit ed-t1" />
        <Texto c="bajada" className="ed-suave text-lg @3xl:max-w-xl" />
        <Buscador className="w-full max-w-xl rounded-full!" />
      </div>
      <FotosLadrillo />
    </div>
  );
}

export function Diario() {
  const { items, esta } = usePieza();
  return (
    <div className={SECCION + " @3xl:pt-10!"}>
      <div className="grid gap-8 @3xl:grid-cols-[2fr_1fr]">
        <div className="flex flex-col items-start gap-3">
          {esta("foto") && (
            <Q c="foto" className="grid w-full">
              <Foto c="foto" className="aspect-video" />
            </Q>
          )}
          <Q c="etiqueta" afuera className="ed-acento w-fit rounded-sm px-2 py-0.5 text-sm font-bold">
            <T c="etiqueta" />
          </Q>
          <Texto c="titulo" className="ed-tit ed-t2" />
          <Texto c="bajada" className="ed-suave" />
        </div>
        <div className="flex flex-col">
          {items("notas").map((r) => (
            <Q key={r} c={r} className="ed-linea flex items-start gap-4 border-b py-4 pr-7 first:pt-0">
              <span aria-hidden="true" className="ed-foto h-16 w-20 shrink-0" style={{ borderRadius: "var(--e-r)" }} />
              <span className="min-w-0">
                <span className="ed-suave block text-sm">
                  <T c={`${r}.etiqueta`} />
                </span>
                <T c={`${r}.titulo`} className="font-bold" />
              </span>
            </Q>
          ))}
        </div>
      </div>
      <div className="mt-10 grid gap-5 @lg:grid-cols-2 @3xl:grid-flow-col @3xl:auto-cols-fr @3xl:grid-cols-none">
        {items("masNotas").map((r) => (
          <Q key={r} c={r} className="flex flex-col gap-3">
            <span aria-hidden="true" className="ed-foto aspect-4/3" style={{ borderRadius: "var(--e-r)" }} />
            <T c={`${r}.titulo`} className="font-bold" />
          </Q>
        ))}
      </div>
    </div>
  );
}

export function Bento() {
  const { items } = usePieza();
  const cajas: Record<string, { clase: string; ver: (r: string) => ReactNode }> = {
    grande: {
      clase: "@3xl:col-span-2 @3xl:row-span-2 min-h-80 flex flex-col",
      ver: (r) => (
        <>
          <Foto c={`${r}.foto`} redonda={false} className="flex-1" />
          <span className="ed-tit ed-t2 block p-6">
            <T c={`${r}.titulo`} />
          </span>
        </>
      ),
    },
    mensaje: { clase: "ed-acento @3xl:col-span-2 flex items-end p-6 ed-tit ed-t2", ver: (r) => <T c={`${r}.titulo`} /> },
    dato: {
      clase: "flex flex-col justify-end p-6",
      ver: (r) => (
        <>
          <span className="ed-tit ed-t2">
            <T c={`${r}.numero`} />
          </span>
          <span className="ed-suave">
            <T c={`${r}.texto`} />
          </span>
        </>
      ),
    },
    foto: { clase: "grid", ver: (r) => <Foto c={`${r}.foto`} redonda={false} /> },
    foto2: { clase: "grid @3xl:col-span-1", ver: (r) => <Foto c={`${r}.foto`} redonda={false} /> },
    cierre: {
      clase: "ed-inv @3xl:col-span-3 flex flex-wrap items-center justify-between gap-5 p-6 pr-10",
      ver: (r) => (
        <>
          <span className="ed-tit ed-t2">
            <T c={`${r}.titulo`} />
          </span>
          <Boton c={`${r}.boton`} />
        </>
      ),
    },
  };
  return (
    // dense: al borrar una card, las demás ocupan el hueco
    <div className={SECCION + " grid auto-rows-[minmax(11rem,auto)] grid-flow-dense gap-4 @3xl:grid-cols-4 @3xl:py-10!"}>
      {items("cards").map((r) => {
        const { clase, ver } = cajas[r.split(".")[1]];
        return (
          <Q key={r} c={r} className={"ed-card overflow-hidden " + clase}>
            {ver(r)}
          </Q>
        );
      })}
    </div>
  );
}

const BARRAS = [40, 62, 50, 78, 55, 92, 70, 60];

export function Dashboard() {
  const { items, esta } = usePieza();
  const dos = esta("grafico") && items("actividad").length > 0;
  return (
    <div className="flex flex-col gap-6 px-5 py-8 @3xl:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Texto c="titulo" className="ed-tit ed-t2" />
          <Texto c="bajada" className="ed-suave" />
        </div>
        <Boton c="boton" />
      </div>
      <div className="grid grid-cols-2 gap-4 @3xl:grid-flow-col @3xl:auto-cols-fr @3xl:grid-cols-none">
        {items("indicadores").map((r, i) => (
          <Q key={r} c={r} className="ed-card flex flex-col gap-1 p-5">
            <span className="ed-suave text-sm">
              <T c={`${r}.titulo`} />
            </span>
            <span className="ed-tit ed-t2">
              <T c={`${r}.numero`} />
            </span>
            <span aria-hidden="true" className="mt-2 block h-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--e-t) 15%, transparent)" }}>
              <span className="block h-full rounded-full" style={{ width: `${[45, 60, 85, 20][i % 4]}%`, background: "var(--e-a)" }} />
            </span>
          </Q>
        ))}
      </div>
      <div className={"grid gap-4 " + (dos ? "@3xl:grid-cols-[2fr_1fr]" : "")}>
        {esta("grafico") && (
          <Q c="grafico" className="ed-card flex min-h-72 flex-col gap-5 p-6">
            <T c="grafico" className="w-fit font-bold" />
            <div aria-hidden="true" className="flex flex-1 items-end gap-3">
              {BARRAS.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{ height: `${h * 0.12}rem`, background: i === 5 ? "var(--e-a)" : "color-mix(in srgb, var(--e-t) 28%, var(--e-f))" }}
                />
              ))}
            </div>
          </Q>
        )}
        {items("actividad").length > 0 && (
          <Q c="actividad" className="ed-card flex flex-col gap-4 p-6">
            <Texto c="tituloActividad" className="font-bold" />
            {items("actividad").map((r) => (
              <Q key={r} c={r} className="flex gap-3 pr-7 text-[15px]">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ background: "var(--e-a)" }} />
                <span className="min-w-0">
                  <T c={`${r}.texto`} />
                  <span className="ed-suave block text-sm">
                    <T c={`${r}.fecha`} />
                  </span>
                </span>
              </Q>
            ))}
          </Q>
        )}
      </div>
    </div>
  );
}

export function Accesos() {
  const { items } = usePieza();
  const iconos = [Plus, Search, FileText, ChartColumn, Calendar, MessageCircle, Users, Settings];
  const avisos = items("avisos");
  return (
    <div className="flex flex-col gap-7 px-5 py-8 @3xl:px-8">
      <div>
        <Texto c="titulo" className="ed-tit ed-t2" />
        <Texto c="bajada" className="ed-suave" />
      </div>
      <div className={"grid items-start gap-5 " + (avisos.length ? "@3xl:grid-cols-[1fr_18rem]" : "")}>
        <div className="grid grid-cols-2 gap-4 @5xl:grid-cols-4">
          {items("accesos").map((r) => {
            const Icono = iconos[Number(r.split(".")[1]) % 8];
            return (
              <Q key={r} c={r} className="ed-card flex flex-col items-start gap-3 p-5">
                <span className="ed-icono">
                  <Icono size={20} aria-hidden="true" />
                </span>
                <span>
                  <T c={`${r}.titulo`} className="font-bold" />
                  <span className="ed-suave block text-sm">
                    <T c={`${r}.texto`} />
                  </span>
                </span>
              </Q>
            );
          })}
        </div>
        {avisos.length > 0 && (
          <Q c="avisos" className="ed-card flex flex-col gap-4 p-5">
            <span className="flex items-center gap-2 font-bold">
              <Bell size={18} aria-hidden="true" />
              <T c="tituloAvisos" />
            </span>
            {avisos.map((r, i) => (
              <Q key={r} c={r} className="flex gap-3 pr-7 text-[15px]">
                <span
                  aria-hidden="true"
                  className="w-1 shrink-0 rounded-full"
                  style={{ background: i === 0 ? "var(--e-a)" : "color-mix(in srgb, var(--e-t) 28%, transparent)" }}
                />
                <T c={`${r}.texto`} />
              </Q>
            ))}
          </Q>
        )}
      </div>
    </div>
  );
}
