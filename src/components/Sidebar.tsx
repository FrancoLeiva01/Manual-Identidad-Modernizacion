import { useState, type ComponentType, type CSSProperties } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChevronRight,
  LayoutTemplate,
  Menu,
  Palette,
  PanelBottom,
  PanelLeft,
  PanelTop,
  Plus,
  Shapes,
  PanelLeftClose,
  PanelLeftOpen,
  WandSparkles,
  X,
} from "lucide-react";
import { usePedido } from "../context/pedido";
import { TOTAL_PARTES } from "../content/pedido";

const CAJA =
  "flex flex-col gap-0.5 rounded-xl border border-slate-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-white/5";

// Caja de herramientas: lo que se usa para armar una página (y Crear +)
const CAJA_HERRAMIENTAS = [
  {
    grupo: "Diseño",
    items: [
      { to: "/paletas", nombre: "Paletas", icono: Palette, color: "#f97316" },
      {
        to: "/recursos",
        nombre: "Recursos",
        icono: Shapes,
        color: "#0891b2",
      },
      {
        to: "/layouts",
        nombre: "Layouts",
        icono: LayoutTemplate,
        color: "#10b981",
      },
      {
        to: "/efectos",
        nombre: "Efectos",
        icono: WandSparkles,
        color: "#e11d48",
      },
    ],
  },
  {
    grupo: "Estructura",
    items: [
      { to: "/navbars", nombre: "Navbars", icono: PanelTop, color: "#0ea5e9" },
      {
        to: "/sidebars",
        nombre: "Sidebars",
        icono: PanelLeft,
        color: "#a855f7",
      },
      {
        to: "/footers",
        nombre: "Footers",
        icono: PanelBottom,
        color: "#ea580c",
      },
    ],
  },
];

// Cambiá estas rutas por los logos que correspondan
const LOGO_CLARO = "/-Isologotipo_Catamarca Capital.png";
const LOGO_OSCURO = "/-Isologotipo_Catamarca Capital_blanco.png";

export function Sidebar() {
  const [colapsado, setColapsado] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const mini = colapsado && !abierto;
  const cerrar = () => setAbierto(false);

  const { elegidas } = usePedido();

  return (
    <>
      {/* BOTÓN HAMBURGUESA (solo celular) */}
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-label="Abrir menú"
        className="fixed top-4 left-4 z-30 rounded-full bg-slate-900/80 p-3 text-white shadow-lg transition-colors hover:bg-slate-600 cursor-pointer md:hidden"
      >
        <Menu size={18} />
      </button>

      {/* FONDO OSCURO detrás del menú (solo celular) */}
      {abierto && (
        <div
          aria-hidden="true"
          onClick={cerrar}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <div
        className={
          "fixed inset-y-0 left-0 z-50 h-dvh shrink-0 p-3 transition-transform duration-300 md:sticky md:top-0 md:z-10 md:h-screen md:translate-x-0 " +
          (abierto ? "translate-x-0" : "-translate-x-full")
        }
      >
        <aside
          className={
            "flex h-full flex-col rounded-2xl bg-superficie md:bg-vidrio backdrop-blur-sm py-5 shadow-2xl transition-[width] duration-300 " +
            (mini ? "w-20" : "w-64")
          }
        >
          {/* HEADER: logo + botón colapsar */}
          <div
            className={
              "mb-6 flex items-center px-4 " +
              (mini ? "justify-center" : "justify-between gap-2")
            }
          >
            {!mini && (
              <Link
                to="/"
                onClick={cerrar}
                className="flex min-w-0 items-center"
              >
                {/* Modo claro */}
                <img
                  src={LOGO_CLARO}
                  alt="Catamarca Capital"
                  className="h-18 w-auto object-contain dark:hidden"
                />
                {/* Modo oscuro */}
                <img
                  src={LOGO_OSCURO}
                  alt="Catamarca Capital"
                  className="hidden h-18 w-auto object-contain dark:block"
                />
              </Link>
            )}
            {abierto ? (
              <button
                type="button"
                onClick={cerrar}
                aria-label="Cerrar menú"
                className="shrink-0 rounded-lg p-2 text-texto transition-colors hover:bg-hover cursor-pointer"
              >
                <X size={20} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setColapsado((c) => !c)}
                aria-label={colapsado ? "Expandir sidebar" : "Colapsar sidebar"}
                className="shrink-0 rounded-lg p-2 text-texto transition-colors hover:bg-hover cursor-pointer"
              >
                {colapsado ? (
                  <PanelLeftOpen size={20} />
                ) : (
                  <PanelLeftClose size={20} />
                )}
              </button>
            )}
          </div>

          {/* DIVIDER (siempre visible) */}
          <hr className="mx-5 mb-3 -mt-4 border-slate-300 dark:border-white/30" />

          {/* CREAR +: arma tu página y te da el prompt */}
          <div className="mb-4 px-3">
            <NavLink
              to="/crear"
              onClick={cerrar}
              title="Crear tu página"
              className={({ isActive }) =>
                "group relative flex items-center gap-2 rounded-xl bg-marca font-black uppercase tracking-wide text-white no-underline transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 " +
                (mini ? "justify-center py-3 " : "px-4 py-3 text-sm ") +
                (isActive
                  ? "ring-2 ring-orange-300 ring-offset-2 ring-offset-transparent"
                  : "")
              }
            >
              <Plus
                size={mini ? 22 : 18}
                strokeWidth={3}
                className="transition-transform duration-300 group-hover:rotate-90"
              />
              {!mini && <span className="flex-1">Crear</span>}
              {elegidas > 0 &&
                (mini ? (
                  <span className="absolute -top-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full bg-texto text-[10px] font-bold text-superficie">
                    {elegidas}
                  </span>
                ) : (
                  <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px] font-bold normal-case tracking-normal">
                    {elegidas}/{TOTAL_PARTES}
                  </span>
                ))}
            </NavLink>
          </div>

          {/* NAV: caja de herramientas, siempre a la vista */}
          <nav
            className={
              "flex flex-1 flex-col overflow-y-auto px-3 pb-2 " +
              (mini ? "gap-4" : "gap-1")
            }
          >
            {!mini && (
              <h2 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.12em] text-texto">
                Caja de herramientas
              </h2>
            )}
            <div className={"flex flex-col gap-1" + (mini ? "" : " pb-1")}>
              {CAJA_HERRAMIENTAS.map((g) => (
                <div
                  key={g.grupo}
                  className={mini ? "flex flex-col gap-1" : "mt-1 first:mt-0"}
                >
                  {!mini && (
                    <p className="mb-1.5 px-1 text-[10px] font-bold uppercase tracking-wider text-texto-suave">
                      {g.grupo}
                    </p>
                  )}
                  <div className={mini ? "contents" : CAJA}>
                    {g.items.map((it) => (
                      <ItemNav
                        key={it.to}
                        to={it.to}
                        icono={it.icono}
                        color={it.color}
                        nombre={it.nombre}
                        title={it.nombre}
                        mini={mini}
                        compacto
                        onClick={cerrar}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>

          {/* FOOTER: card tipo "usuario" */}
          {/* <div className="mt-4 px-3">
            {mini ? (
              <div
                title="Secretaría de Modernización"
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-marca text-sm font-bold text-white"
              >
                FL
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-lg border border-borde bg-superficie px-3 py-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marca text-sm font-bold text-white">
                  FL
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-texto">
                    Franco Leiva
                  </p>
                  <p className="truncate text-xs text-texto-suave">
                    Equipo de Desarrollo
                  </p>
                </div>
              </div>
            )}
          </div> */}
        </aside>
      </div>
    </>
  );
}

// ─── Item de navegación ──────────────────────────────────────────────────
function ItemNav({
  to,
  icono: Icono,
  nombre,
  title,
  mini,
  color,
  compacto = false,
  onClick,
}: {
  to: string;
  icono: ComponentType<{
    size?: number;
    className?: string;
    style?: CSSProperties;
  }>;
  nombre: string;
  title: string;
  mini: boolean;
  color?: string;
  compacto?: boolean;
  onClick: () => void;
}) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      title={title}
      className={({ isActive }) =>
        "group flex items-center gap-3 rounded-lg text-sm font-medium no-underline transition-colors " +
        (compacto ? "py-2 " : "py-2.5 ") +
        (mini ? "justify-center px-0 " : "px-3 ") +
        (isActive ? "bg-activo text-activo-texto" : "text-texto hover:bg-hover")
      }
    >
      {({ isActive }) => (
        <>
          {/* Cada item lleva su color en el ícono (salvo cuando está activo) */}
          <Icono
            size={20}
            className="shrink-0"
            style={color && !isActive ? { color } : undefined}
          />
          {!mini && (
            <>
              <span className="min-w-0 flex-1 truncate">{nombre}</span>
              {/* Detalle: flechita que se asoma al pasar o en el activo */}
              <ChevronRight
                size={16}
                className={
                  "shrink-0 transition-all duration-200 " +
                  (isActive
                    ? "opacity-100"
                    : "opacity-40 group-hover:translate-x-0.5 group-hover:opacity-100")
                }
              />
            </>
          )}
        </>
      )}
    </NavLink>
  );
}
