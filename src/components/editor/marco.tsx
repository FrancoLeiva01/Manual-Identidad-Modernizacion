import {
  ArrowUp,
  Bell,
  Calendar,
  ChevronDown,
  CircleHelp,
  FileText,
  House,
  LayoutGrid,
  Mail,
  Menu,
  Newspaper,
  Plus,
  Search,
  Settings,
  Users,
} from "lucide-react";
import { Boton, Marca, Q, T, Texto } from "./basicas";
import { usePieza } from "./contexto";

const ICONOS = [House, LayoutGrid, Newspaper, Mail, Calendar, FileText, Users, CircleHelp, Settings];
const FIRMA = { background: "linear-gradient(90deg, var(--e-t0), var(--e-a))" };

// ═════════════════════════════ NAVBARS ═════════════════════════════
// En celular los links se guardan en el menú hamburguesa

function Links({ c = "links", className = "" }: { c?: string; className?: string }) {
  const { items } = usePieza();
  return (
    <div className={"flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-medium " + className}>
      {items(c).map((r) => (
        <Q key={r} c={r} afuera>
          <T c={`${r}.texto`} />
        </Q>
      ))}
    </div>
  );
}

const Hamburguesa = () => <Menu size={24} aria-hidden="true" className="shrink-0 @3xl:hidden" />;

export function NavSimple() {
  return (
    <div className="ed-linea flex min-h-18 items-center justify-between gap-6 border-b px-5 py-3 @3xl:px-10">
      <Marca />
      <div className="hidden items-center gap-7 @3xl:flex">
        <Links />
        <Boton c="boton" chico />
      </div>
      <Hamburguesa />
    </div>
  );
}

export function NavCentrada() {
  return (
    <div className="ed-linea flex min-h-20 items-center justify-between gap-6 border-b px-5 py-3 @3xl:grid @3xl:grid-cols-[1fr_auto_1fr] @3xl:px-10">
      <Links className="hidden! @3xl:flex!" />
      <Marca grande />
      <Boton c="boton" chico className="hidden justify-self-end @3xl:block" />
      <Hamburguesa />
    </div>
  );
}

export function NavInstitucional() {
  const { items } = usePieza();
  return (
    <div>
      {items("contactos").length > 0 && (
        <Q c="contactos" className="ed-inv flex flex-wrap justify-end gap-x-6 gap-y-1 py-1.5 pr-10 pl-5 text-[13px]">
          {items("contactos").map((r) => (
            <T key={r} c={`${r}.texto`} />
          ))}
        </Q>
      )}
      <div className="flex min-h-20 items-center justify-between gap-6 px-5 py-3 @3xl:px-10">
        <Marca grande />
        <div className="hidden items-center gap-7 @3xl:flex">
          <Links />
          <Boton c="boton" chico />
        </div>
        <Hamburguesa />
      </div>
      <div className="h-1" style={FIRMA} />
    </div>
  );
}

export function NavFlotante() {
  return (
    <div className="px-4 pt-4 pb-2 @3xl:px-10">
      <div className="ed-card flex min-h-15 items-center justify-between gap-6 rounded-[2rem]! px-5 py-2 shadow-lg shadow-black/10">
        <Marca />
        <Links className="hidden! @3xl:flex!" />
        <Boton c="boton" chico className="hidden @3xl:block" />
        <Hamburguesa />
      </div>
    </div>
  );
}

export function NavApp() {
  return (
    <div className="ed-linea flex min-h-16 items-center justify-between gap-5 border-b px-5 py-2.5 @3xl:px-8">
      <span className="ed-tit ed-t3">
        <T c="titulo" />
      </span>
      <Q c="buscador" className="ed-campo hidden max-w-md flex-1 items-center gap-2 px-3 py-2 text-sm @xl:flex">
        <Search size={16} aria-hidden="true" />
        <T c="buscador" />
      </Q>
      <div aria-hidden="true" className="flex items-center gap-4">
        <CircleHelp size={20} />
        <Bell size={20} />
        <span className="ed-icono h-9! w-9! rounded-full! text-sm font-bold">N</span>
      </div>
    </div>
  );
}

// ═════════════════════════════ SIDEBARS ═════════════════════════════

function ItemsSidebar({ c = "links", activo = 0 }: { c?: string; activo?: number }) {
  const { items } = usePieza();
  return (
    <div className="flex flex-col gap-1">
      {items(c).map((r, i) => {
        const Icono = ICONOS[(i + (c === "links" ? 0 : 6)) % ICONOS.length];
        return (
          <Q
            key={r}
            c={r}
            className={"flex items-center gap-3 px-3 py-2.5 pr-8 text-[15px] font-medium " + (i === activo ? "ed-acento" : "")}
            style={{ borderRadius: "min(var(--e-rb), 12px)" }}
          >
            <Icono size={18} aria-hidden="true" className="shrink-0" />
            <T c={`${r}.texto`} />
          </Q>
        );
      })}
    </div>
  );
}

export function SbFijo() {
  return (
    <div className="ed-linea flex h-full w-60 flex-col gap-7 border-r p-5">
      <Marca />
      <ItemsSidebar />
      <Q c="usuario" className="ed-linea mt-auto flex items-center gap-3 border-t pt-4 pr-6">
        <span aria-hidden="true" className="ed-icono h-9! w-9! rounded-full! text-sm font-bold">N</span>
        <span className="min-w-0 text-sm leading-tight">
          <T c="usuario" className="font-semibold" />
          <span className="ed-suave block">
            <T c="rol" />
          </span>
        </span>
      </Q>
    </div>
  );
}

export function SbFlotante() {
  return (
    <div className="h-full w-64 p-4">
      <div className="ed-card flex h-full flex-col gap-6 rounded-[1.5rem]! p-4 shadow-lg shadow-black/10">
        <Marca />
        <ItemsSidebar />
        <Q c="ayuda" className="ed-inv mt-auto rounded-xl p-4 pr-8 text-sm">
          <T c="ayuda" />
        </Q>
      </div>
    </div>
  );
}

export function SbIconos() {
  const { items, valor } = usePieza();
  return (
    <div className="ed-linea flex h-full w-20 flex-col items-center gap-6 border-r py-5">
      <Marca soloIcono />
      <div className="flex flex-col gap-2">
        {items("links").map((r, i) => {
          const Icono = ICONOS[i % ICONOS.length];
          return (
            <Q key={r} c={r} afuera className={"grid h-11 w-11 place-items-center rounded-xl " + (i === 0 ? "ed-acento" : "")}>
              <span title={valor(`${r}.texto`)}>
                <Icono size={20} aria-hidden="true" />
              </span>
            </Q>
          );
        })}
      </div>
    </div>
  );
}

export function SbGrupos() {
  const { esta } = usePieza();
  const grupo = (titulo: string, links: string, activo: number) => (
    <div className="flex flex-col gap-2">
      {esta(titulo) && (
        <span className="ed-suave flex items-center justify-between px-3 text-[13px] font-semibold">
          <T c={titulo} />
          <ChevronDown size={14} aria-hidden="true" />
        </span>
      )}
      <ItemsSidebar c={links} activo={activo} />
    </div>
  );
  return (
    <div className="ed-inv flex h-full w-60 flex-col gap-7 p-5">
      <Marca />
      {grupo("grupo", "links", 0)}
      {grupo("grupo2", "links2", -1)}
    </div>
  );
}

export function SbVidrio() {
  const { items } = usePieza();
  return (
    <div className="ed-foto h-full w-64 items-stretch! justify-start! p-4! text-left! text-base!">
      <div
        className="ed-linea flex h-full flex-col gap-6 rounded-[1.5rem] border p-4"
        style={{ background: "color-mix(in srgb, var(--e-f) 72%, transparent)" }}
      >
        <Marca />
        <ItemsSidebar />
        <div className="ed-linea ml-5 flex flex-col gap-2 border-l pl-4 text-sm">
          {items("links2").map((r) => (
            <Q key={r} c={r} afuera className="w-fit">
              <T c={`${r}.texto`} />
            </Q>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════ FOOTERS ═════════════════════════════

const Copyright = () => (
  <span className="ed-suave text-sm">
    © <T c="copyright" />
  </span>
);

function Columnas() {
  const { items } = usePieza();
  return (
    <>
      {items("columnas").map((r) => (
        <Q key={r} c={r} className="flex flex-col items-start gap-2 pr-8 text-[15px]">
          <T c={`${r}.titulo`} className="font-bold" />
          {["link1", "link2", "link3"].map((l) => (
            <span key={l} className="ed-suave">
              <T c={`${r}.${l}`} />
            </span>
          ))}
        </Q>
      ))}
    </>
  );
}

export function FtSimple() {
  return (
    <div className="ed-linea flex flex-col items-start justify-between gap-5 border-t px-5 py-7 @3xl:flex-row @3xl:items-center @3xl:px-10">
      <Marca />
      <Links />
      <Copyright />
    </div>
  );
}

export function FtColumnas() {
  return (
    <div className="ed-linea border-t px-5 pt-12 pb-6 @3xl:px-10">
      <div className="grid gap-9 @xl:grid-cols-2 @4xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex max-w-xs flex-col gap-3">
          <Marca grande />
          <Texto c="texto" className="ed-suave" />
        </div>
        <Columnas />
      </div>
      <div className="ed-linea mt-10 flex flex-wrap justify-between gap-3 border-t pt-5">
        <Copyright />
        <Texto c="legales" className="ed-suave text-sm" />
      </div>
    </div>
  );
}

export function FtInstitucional() {
  return (
    <div className="ed-inv">
      <div className="h-1.5" style={{ background: "linear-gradient(90deg, var(--e-a), var(--e-f0))" }} />
      <div className="px-5 pt-12 pb-6 @3xl:px-10">
        <div className="grid gap-9 @xl:grid-cols-2 @4xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="flex max-w-xs flex-col gap-3">
            <Marca grande />
            <Texto c="texto" className="ed-suave" />
          </div>
          <Columnas />
        </div>
        <div className="ed-linea mt-10 flex items-center justify-between gap-3 border-t pt-5">
          <Copyright />
          <span aria-hidden="true" className="ed-icono rounded-full!">
            <ArrowUp size={20} />
          </span>
        </div>
      </div>
    </div>
  );
}

export function FtCta() {
  const { esta } = usePieza();
  return (
    <div className="px-5 pb-6 @3xl:px-10">
      {(esta("titulo") || esta("boton")) && (
        <div className="ed-inv flex flex-col items-start justify-between gap-6 p-8 @3xl:flex-row @3xl:items-center @3xl:p-12" style={{ borderRadius: "var(--e-r)" }}>
          <div className="flex flex-col gap-2">
            <Texto c="titulo" className="ed-tit ed-t2" />
            <Texto c="bajada" className="ed-suave" />
          </div>
          <Boton c="boton" className="shrink-0" />
        </div>
      )}
      <div className="flex flex-col items-start justify-between gap-5 pt-7 @3xl:flex-row @3xl:items-center">
        <Marca />
        <Links />
        <Copyright />
      </div>
    </div>
  );
}

// ═════════════════════════ MENÚ DE PESTAÑAS ═════════════════════════
// Un solo dibujo con las variantes de src/content/esqueletos.ts

const PEGADOS = ["linea", "expandible", "muesca"];

export function MenuPestanas({ tipo }: { tipo: string }) {
  const { items } = usePieza();
  const lista = items("pestanas");
  const conMas = tipo === "fab" || tipo === "bold";
  const mitad = Math.ceil(lista.length / 2);
  const fondo =
    tipo === "bold"
      ? { background: "linear-gradient(90deg, var(--e-t0), color-mix(in srgb, var(--e-t0) 60%, var(--e-a)))", color: "var(--e-f0)" }
      : tipo === "vidrio"
        ? { background: "color-mix(in srgb, var(--e-f) 78%, transparent)", backdropFilter: "blur(12px)" }
        : { background: tipo === "muesca" ? "var(--e-t0)" : "var(--e-f)", color: tipo === "muesca" ? "var(--e-f0)" : undefined };

  const pestana = (r: string, i: number) => {
    const Icono = ICONOS[i % ICONOS.length];
    const activa = i === 0;
    const soloIcono = (tipo === "expandible" && !activa) || tipo === "muesca";
    return (
      <Q
        key={r}
        c={r}
        afuera
        className={
          "flex min-w-0 flex-1 items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-xs font-semibold " +
          (tipo === "expandible" ? "flex-row " : "flex-col ") +
          (activa && tipo === "linea" ? "rounded-b-none shadow-[inset_0_-3px_0_var(--e-a)] " : "")
        }
        style={
          !activa
            ? undefined
            : tipo === "bold" || tipo === "vidrio"
              ? { background: "var(--e-f0)", color: "var(--e-t0)" }
              : tipo === "expandible"
                ? { background: "color-mix(in srgb, var(--e-a) 18%, transparent)" }
                : undefined
        }
      >
        <span className={activa && tipo === "muesca" ? "ed-icono -mt-7 rounded-full!" : ""}>
          <Icono size={20} aria-hidden="true" />
        </span>
        {!soloIcono && <T c={`${r}.texto`} className="max-w-full truncate" />}
      </Q>
    );
  };

  if (!lista.length) return null;
  return (
    <div className={PEGADOS.includes(tipo) ? "" : "px-3 pb-3"}>
      <div
        className={
          "ed-linea flex items-center gap-1 border px-2 py-1.5 shadow-lg shadow-black/15 " +
          (PEGADOS.includes(tipo) ? "border-x-0 border-b-0" : "rounded-[1.6rem]")
        }
        style={fondo}
      >
        {lista.slice(0, conMas ? mitad : undefined).map(pestana)}
        {conMas && (
          <span
            aria-hidden="true"
            className="ed-icono -mt-8 h-13! w-13! rounded-full! shadow-lg"
            style={tipo === "bold" ? { background: "var(--e-f0)", color: "var(--e-t0)" } : undefined}
          >
            <Plus size={24} />
          </span>
        )}
        {conMas && lista.slice(mitad).map((r, i) => pestana(r, i + mitad))}
      </div>
    </div>
  );
}
