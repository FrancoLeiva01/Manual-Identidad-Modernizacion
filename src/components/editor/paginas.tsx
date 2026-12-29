import {
  Bell,
  Calendar,
  ChevronDown,
  CircleHelp,
  Clock,
  CreditCard,
  Ellipsis,
  House,
  Image as IconoFoto,
  Mail,
  Map as IconoMapa,
  MapPin,
  Mic,
  Pause,
  Plus,
  Search,
  Send,
  SkipBack,
  SkipForward,
  User,
} from "lucide-react";
import { Boton, Foto, Q, T, Texto } from "./basicas";
import { usePieza } from "./contexto";
import { Buscador, FotosLadrillo, SECCION } from "./homes";

// Campo de formulario: label arriba y la caja vacía
function Campo({ r, alto = false, className = "" }: { r: string; alto?: boolean; className?: string }) {
  return (
    <Q c={r} afuera className={"flex flex-col gap-1.5 text-[15px] " + className}>
      <span className="w-fit font-semibold">
        <T c={`${r}.texto`} />
      </span>
      <span aria-hidden="true" className={"ed-campo block " + (alto ? "h-28" : "h-11")} />
    </Q>
  );
}

export function Listado() {
  const { items, esta } = usePieza();
  const columnas = items("columnas");
  // La columna y su dato en cada fila se van juntos
  const datos = ["nombre", "fecha", "estado"].filter((_, i) => esta(`columnas.${i}`));
  const grilla = { gridTemplateColumns: `repeat(${Math.max(columnas.length, 1)}, minmax(0, 1fr)) 1.25rem` };
  return (
    <div className="flex flex-col gap-6 px-5 py-9 @3xl:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Texto c="titulo" className="ed-tit ed-t2" />
        <Boton c="boton" />
      </div>
      <div className="flex flex-wrap gap-3">
        <Buscador className="min-w-52 flex-1" />
        {["filtro", "filtro2"].map((c) => (
          <Q key={c} c={c} afuera className="ed-campo flex items-center gap-3 px-4 py-2.5">
            <T c={c} />
            <ChevronDown size={16} aria-hidden="true" />
          </Q>
        ))}
      </div>
      <div className="ed-card overflow-hidden text-[15px]">
        <div className="ed-linea grid gap-2 border-b px-3 py-3 font-bold @xl:px-5" style={grilla}>
          {columnas.map((r) => (
            <Q key={r} c={r} className="@xl:pr-7">
              <T c={`${r}.texto`} />
            </Q>
          ))}
        </div>
        {items("filas").map((r) => (
          <Q key={r} c={r} className="ed-linea grid items-center gap-2 border-b px-3 py-3.5 @xl:px-5 last:border-b-0" style={grilla}>
            {datos.map((d) => (
              <span key={d} className="min-w-0">
                <span className={d === "estado" ? "inline-block rounded-full border border-current px-2 py-0.5 text-[13px] font-semibold" : ""}>
                  <T c={`${r}.${d}`} />
                </span>
              </span>
            ))}
            <Ellipsis size={18} aria-hidden="true" />
          </Q>
        ))}
      </div>
    </div>
  );
}

export function Detalle() {
  const { items, esta } = usePieza();
  return (
    <div className={SECCION + " @3xl:pt-9!"}>
      <Texto c="miga" className="ed-suave mb-3 text-sm" />
      <Texto c="titulo" className="ed-tit ed-t2 mb-7" />
      <div className="grid items-start gap-8 @3xl:grid-cols-[1fr_19rem]">
        <div className="flex flex-col gap-5">
          {esta("foto") && (
            <Q c="foto" className="grid">
              <Foto c="foto" className="aspect-video" />
            </Q>
          )}
          <Texto c="texto" className="@3xl:max-w-prose" />
          <Texto c="texto2" className="@3xl:max-w-prose" />
        </div>
        <div className="ed-card flex flex-col gap-3 p-6">
          <Texto c="tituloDatos" className="ed-tit ed-t3" />
          {items("datos").map((r) => (
            <Q key={r} c={r} className="ed-linea flex justify-between gap-4 border-b py-2.5 pr-7 text-[15px]">
              <span className="ed-suave">
                <T c={`${r}.etiqueta`} />
              </span>
              <span className="text-right font-semibold">
                <T c={`${r}.valor`} />
              </span>
            </Q>
          ))}
          <Boton c="boton" className="mt-2 w-full!" />
        </div>
      </div>
    </div>
  );
}

export function Formulario() {
  const { items } = usePieza();
  const campos = items("campos");
  return (
    <div className={SECCION}>
      <div className="ed-card mx-auto flex max-w-3xl flex-col gap-7 p-6 @3xl:p-9">
        <Texto c="titulo" className="ed-tit ed-t2" />
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-[15px]">
          {items("pasos").map((r, i) => (
            <Q key={r} c={r} afuera className="flex items-center gap-2.5 font-semibold">
              <span
                className={"grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-sm " + (i === 0 ? "ed-acento border-transparent" : "ed-linea")}
              >
                {i + 1}
              </span>
              <T c={`${r}.texto`} />
            </Q>
          ))}
        </div>
        <div className="grid gap-5 @xl:grid-cols-2">
          {campos.map((r) => {
            const largo = r === "campos.4";
            return <Campo key={r} r={r} alto={largo} className={largo ? "@xl:col-span-2" : ""} />;
          })}
        </div>
        <div className="flex flex-wrap justify-end gap-3">
          <Boton c="volver" segundo />
          <Boton c="boton" />
        </div>
      </div>
    </div>
  );
}

export function Contacto() {
  const { items, esta } = usePieza();
  const iconos = [MapPin, Mail, Clock];
  return (
    <div className={SECCION + " grid items-start gap-10 @3xl:grid-cols-2"}>
      <div className="flex flex-col gap-5">
        <Texto c="titulo" className="ed-tit ed-t2" />
        <Texto c="bajada" className="ed-suave text-lg" />
        {items("datos").map((r) => {
          const Icono = iconos[Number(r.split(".")[1]) % 3];
          return (
            <Q key={r} c={r} className="flex items-center gap-4 pr-8">
              <span className="ed-icono">
                <Icono size={20} aria-hidden="true" />
              </span>
              <span>
                <T c={`${r}.etiqueta`} className="font-bold" />
                <span className="ed-suave block">
                  <T c={`${r}.valor`} />
                </span>
              </span>
            </Q>
          );
        })}
        {esta("mapa") && (
          <Q c="mapa" className="ed-foto min-h-52" style={{ borderRadius: "var(--e-r)" }}>
            <IconoMapa size={22} aria-hidden="true" />
            <T c="mapa" />
          </Q>
        )}
      </div>
      <div className="ed-card flex flex-col gap-5 p-6 @3xl:p-8">
        {items("campos").map((r) => (
          <Campo key={r} r={r} alto={r === "campos.3"} />
        ))}
        <Boton c="boton" className="w-full!" />
      </div>
    </div>
  );
}

export function Nosotros() {
  const { items, esta } = usePieza();
  return (
    <div className={SECCION + " flex flex-col items-center gap-5 text-center"}>
      <Texto c="titulo" className="ed-tit ed-t1" />
      <Texto c="bajada" className="ed-suave text-lg" />
      {esta("foto") && (
        <Q c="foto" className="mt-3 grid w-full">
          <Foto c="foto" className="min-h-72" />
        </Q>
      )}
      <div className="mt-6 grid w-full grid-cols-2 gap-6 @3xl:grid-flow-col @3xl:auto-cols-fr @3xl:grid-cols-none">
        {items("equipo").map((r) => (
          <Q key={r} c={r} className="flex flex-col items-center gap-1">
            <span aria-hidden="true" className="ed-foto mb-2 h-24 w-24 rounded-full">
              <User size={26} />
            </span>
            <T c={`${r}.nombre`} className="font-bold" />
            <span className="ed-suave text-[15px]">
              <T c={`${r}.rol`} />
            </span>
          </Q>
        ))}
      </div>
    </div>
  );
}

export function Noticias() {
  const { items, esta } = usePieza();
  return (
    <div className={SECCION}>
      <div className={"grid items-center gap-8 " + (esta("foto") ? "@3xl:grid-cols-2" : "")}>
        {esta("foto") && (
          <Q c="foto" className="grid">
            <Foto c="foto" className="aspect-4/3" />
          </Q>
        )}
        <div className="flex flex-col items-start gap-4">
          <Q c="etiqueta" afuera className="ed-acento w-fit rounded-sm px-2 py-0.5 text-sm font-bold">
            <T c="etiqueta" />
          </Q>
          <Texto c="titulo" className="ed-tit ed-t2" />
          <Texto c="bajada" className="ed-suave" />
        </div>
      </div>
      <div className="mt-12 grid gap-6 @lg:grid-cols-2 @3xl:grid-cols-3">
        {items("notas").map((r) => (
          <Q key={r} c={r} className="flex flex-col items-start gap-1.5">
            <span aria-hidden="true" className="ed-foto mb-1.5 aspect-video w-full" style={{ borderRadius: "var(--e-r)" }}>
              <IconoFoto size={20} strokeWidth={1.6} />
            </span>
            <span className="ed-suave text-sm">
              <T c={`${r}.fecha`} />
            </span>
            <T c={`${r}.titulo`} className="font-bold" />
          </Q>
        ))}
      </div>
    </div>
  );
}

export function Galeria() {
  const { items } = usePieza();
  return (
    <div className={SECCION}>
      <Texto c="titulo" className="ed-tit ed-t2 mb-5" />
      <div className="mb-8 flex flex-wrap gap-3">
        {items("filtros").map((r, i) => (
          <Q key={r} c={r} afuera className={"rounded-full px-4 py-1.5 text-[15px] font-semibold " + (i === 0 ? "ed-acento" : "ed-linea border")}>
            <T c={`${r}.texto`} />
          </Q>
        ))}
      </div>
      <FotosLadrillo />
    </div>
  );
}

export function Faq() {
  const { items } = usePieza();
  return (
    <div className={SECCION + " mx-auto flex max-w-3xl flex-col gap-4"}>
      <Texto c="titulo" className="ed-tit ed-t2 mx-auto text-center" />
      <Texto c="bajada" className="ed-suave mx-auto mb-5 text-center text-lg" />
      {items("preguntas").map((r) => (
        <Q key={r} c={r} className="ed-card flex flex-col gap-2 p-5 pr-10">
          <span className="flex items-start gap-3 font-bold">
            <CircleHelp size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
            <T c={`${r}.pregunta`} />
          </span>
          <span className="ed-suave pl-8">
            <T c={`${r}.respuesta`} />
          </span>
        </Q>
      ))}
    </div>
  );
}

export function Login() {
  const { items, esta } = usePieza();
  return (
    <div className={"grid min-h-150 " + (esta("foto") ? "@3xl:grid-cols-2" : "")}>
      {esta("foto") && (
        <Q c="foto" className="grid">
          <Foto c="foto" redonda={false} className="min-h-48" />
        </Q>
      )}
      <div className="mx-auto flex w-full max-w-md flex-col justify-center gap-5 px-6 py-12">
        <Texto c="titulo" className="ed-tit ed-t2" />
        <Texto c="bajada" className="ed-suave" />
        {items("campos").map((r) => (
          <Campo key={r} r={r} />
        ))}
        <Boton c="boton" className="mt-2 w-full!" />
        <Texto c="olvide" className="mx-auto text-[15px] underline underline-offset-4" />
      </div>
    </div>
  );
}

// ═════════════════════ PANTALLAS DE CELULAR ═════════════════════

const MOVIL = "flex flex-col gap-5 px-5 py-7";
const APPS = [Calendar, CreditCard, IconoMapa, Bell, Clock, IconoFoto, CircleHelp, User];
const DOCK = [House, Search, Mail, User];

export function MAccesos() {
  const { items } = usePieza();
  const icono = (r: string, lista: typeof APPS, i: number) => {
    const Icono = lista[Number(r.split(".")[1]) % lista.length];
    return (
      <Q key={r} c={r} afuera className="flex flex-col items-center gap-1.5 text-center text-xs font-medium">
        <span className={"grid h-15 w-15 place-items-center rounded-2xl " + (i === 0 ? "ed-acento" : "ed-card rounded-2xl!")}>
          <Icono size={24} aria-hidden="true" />
        </span>
        <T c={`${r}.titulo`} />
      </Q>
    );
  };
  return (
    <div className={MOVIL + " min-h-150"}>
      <Texto c="titulo" className="ed-tit ed-t2" />
      <div className="grid grid-cols-4 gap-x-2 gap-y-6">{items("accesos").map((r, i) => icono(r, APPS, i))}</div>
      {items("dock").length > 0 && (
        <Q c="dock" className="ed-card mt-auto grid grid-cols-4 gap-2 rounded-3xl! px-3 pt-5 pb-3">
          {items("dock").map((r) => icono(r, DOCK, 1))}
        </Q>
      )}
    </div>
  );
}

export function MBilletera() {
  const { items } = usePieza();
  return (
    <div className={MOVIL}>
      <div className="flex items-center justify-between">
        <Texto c="titulo" className="ed-tit ed-t2" />
        <span aria-hidden="true" className="ed-icono rounded-full!">
          <Plus size={20} />
        </span>
      </div>
      <div>
        {items("tarjetas").map((r, i, a) => (
          <Q
            key={r}
            c={r}
            className={
              "ed-linea flex items-start justify-between gap-3 border px-5 py-5 pr-10 " +
              (i % 2 ? "ed-acento " : "ed-inv ") +
              (i === a.length - 1 ? "min-h-48" : "min-h-28") +
              (i ? " -mt-9" : "")
            }
            style={{ borderRadius: "max(var(--e-r), 14px)" }}
          >
            <T c={`${r}.titulo`} className="font-bold" />
            <T c={`${r}.texto`} />
          </Q>
        ))}
      </div>
      <Texto c="resumen" className="ed-suave mx-auto text-[15px]" />
    </div>
  );
}

export function MFormulario() {
  const { items } = usePieza();
  return (
    <div className={MOVIL}>
      <Texto c="titulo" className="ed-tit ed-t2" />
      <Q c="interruptor" className="ed-card flex items-center justify-between gap-3 p-4 pr-9">
        <T c="interruptor" />
        <span aria-hidden="true" className="ed-acento flex h-7 w-12 shrink-0 justify-end rounded-full p-1">
          <span className="h-5 w-5 rounded-full" style={{ background: "var(--e-at)" }} />
        </span>
      </Q>
      {items("campos").map((r) => (
        <Campo key={r} r={r} />
      ))}
      <Boton c="boton" className="w-full!" />
    </div>
  );
}

export function MTarjeta() {
  const { items } = usePieza();
  return (
    <div className={MOVIL}>
      <Texto c="titulo" className="ed-tit ed-t2" />
      {items("tarjetas").map((r) => (
        <Q key={r} c={r} className="ed-card overflow-hidden">
          <Foto c={`${r}.foto`} redonda={false} className="h-52" />
          <div className="flex items-end justify-between gap-3 p-5">
            <span>
              <span className="ed-tit ed-t3">
                <T c={`${r}.titulo`} />
              </span>
              <span className="ed-suave block text-[15px]">
                <T c={`${r}.texto`} />
              </span>
            </span>
            <Boton c={`${r}.boton`} chico className="shrink-0" />
          </div>
        </Q>
      ))}
    </div>
  );
}

export function MChat() {
  const { items } = usePieza();
  return (
    <div className="flex min-h-150 flex-col">
      <div className="ed-linea flex flex-col items-center gap-1.5 border-b py-4">
        <span aria-hidden="true" className="ed-icono rounded-full!">
          <User size={20} />
        </span>
        <T c="nombre" className="font-bold" />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-5">
        {items("mensajes").map((r) => {
          const propio = r.split(".")[1].startsWith("p");
          return (
            <Q key={r} c={r} afuera className={"max-w-[78%] rounded-2xl px-4 py-2.5 " + (propio ? "ed-acento self-end" : "ed-card self-start rounded-2xl!")}>
              <T c={`${r}.texto`} />
            </Q>
          );
        })}
      </div>
      <div className="ed-linea flex items-center gap-3 border-t p-3">
        <Plus size={22} aria-hidden="true" className="shrink-0" />
        <span className="ed-campo flex-1 rounded-full! px-4 py-2.5 text-[15px]">
          <T c="escribir" />
        </span>
        <span aria-hidden="true" className="ed-icono rounded-full!">
          <Send size={18} />
        </span>
      </div>
    </div>
  );
}

export function MFotos() {
  const { items } = usePieza();
  return (
    <div className="py-7">
      <Texto c="titulo" className="ed-tit ed-t2 mb-5 ml-5" />
      <div className="grid grid-cols-3 gap-0.5">
        {items("fotos").map((r) => (
          <Q key={r} c={r} className="grid">
            <Foto c={`${r}.foto`} redonda={false} className="aspect-square p-1! text-xs!" />
          </Q>
        ))}
      </div>
    </div>
  );
}

export function MMapa() {
  const { items } = usePieza();
  return (
    <div className="ed-foto min-h-150 justify-end! p-3!">
      <span className="flex flex-1 flex-col items-center justify-center gap-2">
        <IconoMapa size={24} aria-hidden="true" />
        <T c="mapa" />
      </span>
      <div className="ed flex flex-col gap-3 self-stretch rounded-3xl p-5 text-left shadow-xl">
        <span aria-hidden="true" className="mx-auto h-1 w-10 rounded-full bg-current opacity-30" />
        <Texto c="titulo" className="ed-tit ed-t3" />
        {items("lugares").map((r) => (
          <Q key={r} c={r} className="flex items-center gap-3 pr-8">
            <span className="ed-icono">
              <MapPin size={18} aria-hidden="true" />
            </span>
            <span>
              <T c={`${r}.titulo`} className="font-bold" />
              <span className="ed-suave block text-sm">
                <T c={`${r}.texto`} />
              </span>
            </span>
          </Q>
        ))}
      </div>
    </div>
  );
}

export function MReproductor() {
  return (
    <div className={MOVIL + " min-h-150 justify-center text-center"}>
      <Foto c="foto" className="aspect-square shadow-xl" />
      <div className="flex flex-col items-center">
        <Texto c="titulo" className="ed-tit ed-t2" />
        <Texto c="bajada" className="ed-suave" />
      </div>
      <div aria-hidden="true" className="flex flex-col gap-5">
        <span className="block h-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--e-t) 20%, transparent)" }}>
          <span className="block h-full w-2/5 rounded-full" style={{ background: "var(--e-a)" }} />
        </span>
        <span className="flex items-center justify-center gap-7">
          <Mic size={20} />
          <SkipBack size={26} />
          <span className="ed-icono h-16! w-16! rounded-full!">
            <Pause size={28} />
          </span>
          <SkipForward size={26} />
          <Ellipsis size={20} />
        </span>
      </div>
    </div>
  );
}

export function MOnboarding() {
  return (
    <div className={MOVIL + " min-h-150 items-center justify-center text-center"}>
      <Foto c="foto" className="h-60 w-60 rounded-full!" />
      <Texto c="titulo" className="ed-tit ed-t2 mt-4" />
      <Texto c="bajada" className="ed-suave" />
      <span aria-hidden="true" className="my-3 flex gap-2">
        <span className="h-2 w-7 rounded-full" style={{ background: "var(--e-a)" }} />
        <span className="h-2 w-2 rounded-full bg-current opacity-25" />
        <span className="h-2 w-2 rounded-full bg-current opacity-25" />
      </span>
      <Boton c="boton" className="w-full!" />
    </div>
  );
}
