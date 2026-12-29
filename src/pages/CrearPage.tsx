import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Ban,
  Check,
  ChevronDown,
  Copy,
  Pencil,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { FondoFoto } from "../components/home/fondoFoto";
import {
  Marco,
  MarcoFoto,
  MarcoMovil,
  PiezaSuelta,
} from "../components/esqueletos/Marco";
import { Relleno } from "../components/esqueletos/vistas";
import { RellenoMovil } from "../components/esqueletos/vistasMovil";
import {
  buscarEsqueleto,
  etiquetaPara,
  NINGUNO,
  paginas,
  pantallasMoviles,
  todasLasPaginas,
  type Esqueleto,
} from "../content/esqueletos";
import { paletas } from "../content/paletas";
import {
  animaciones,
  efectosDe,
  estilos,
  frameworks,
  generarPrompt,
  lenguajes,
  listaDe,
  paletaDe,
  slug,
  tiposSitio,
  PEDIDO_INICIAL,
  TOTAL_PARTES,
  ubicacionesMenu,
  type UbicacionMenu,
  type Opcion,
  type Pedido,
} from "../content/pedido";
import { usePedido } from "../context/pedido";
import { MAX_RUTAS } from "../context/PedidoProvider";
import { herramientas } from "../content/recursos";
import { funcionalidades, libPara } from "../content/extras";
import { efectosHover, efectosTexto } from "../content/efectos";
import { TASTE_URL } from "../content/taste";
import { GrillaEfectos } from "../components/efectos/GrillaEfectos";
import { vistasHerramientas } from "../components/tecnologias/mapaHerramientas";
import { ModalGenerar } from "../components/crear/ModalGenerar";
import { ArranqueRapido } from "../components/crear/ArranqueRapido";
import { ResultadoFinal } from "../components/crear/ResultadoFinal";
import { MuestraPersonalidad } from "../components/crear/MuestraPersonalidad";
import { piezasDe } from "../components/crear/piezas";
import { personalidadDe, personalidades } from "../content/personalidades";

type ParteLayout = "navbar" | "sidebar" | "footer" | "menuMovil";

const CAMPO =
  "w-full rounded-lg border border-borde bg-superficie-suave px-3 py-2 text-sm text-texto placeholder:text-texto-suave/70 focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/30";

// Tamaño y zoom de las fichas de cada paso: el Home se ve entero; navbar,
// sidebar y footer se ven solos y más grandes
const VISTA_SOLA: Record<
  "home" | ParteLayout,
  { relacion: string; escala: number }
> = {
  home: { relacion: "16 / 10", escala: 1 },
  navbar: { relacion: "16 / 3", escala: 1.4 },
  sidebar: { relacion: "4 / 3", escala: 1.8 },
  footer: { relacion: "16 / 6", escala: 1.3 },
  // Los menús del celular están dibujados al ancho de un teléfono
  menuMovil: { relacion: "100 / 30", escala: 1 },
};

// Dónde se apoya el menú de pestañas sobre el preview de escritorio
const POSICION_MENU: Record<Exclude<UbicacionMenu, "abajo-movil">, string> = {
  "abajo-siempre": "absolute bottom-0 left-1/2 w-[40%] -translate-x-1/2",
  "arriba-derecha": "absolute top-6 right-1 w-[36%]",
  "arriba-centro": "absolute top-6 left-1/2 w-[40%] -translate-x-1/2",
};

export function CrearPage() {
  const { pedido, elegidas } = usePedido();
  const piezas = piezasDe(pedido);

  return (
    // overflow-clip (y no hidden) para no romper el sticky de "Tu página"
    <div className="relative min-h-screen overflow-clip">
      <FondoFoto />

      <div className="relative mx-auto max-w-full px-4 pt-20 pb-28 sm:px-8 lg:pb-16">
        <header className="mb-10 max-w-3xl">
          <div className="mb-6 h-1 w-16 rounded-full bg-marca" />
          <h1 className="text-4xl font-black uppercase leading-[0.9] text-sobre-fondo dark:drop-shadow-lg sm:text-5xl md:text-7xl">
            Crear tu página
          </h1>
          <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-sobre-fondo-suave sm:text-lg">
            Arrancá con un combo o elegí parte por parte. Al final copiás un
            solo prompt y la IA ya sabe cómo querés todo.
          </p>
          <BotonLimpiar />
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
          {/* ═══ PASOS ═══ */}
          <div className="flex min-w-0 flex-col gap-6">
            <ArranqueRapido />
            <PasoProyecto />
            <PasoPaleta />
            <PasoPersonalidad />
            <PasoEsqueleto
              n={4}
              id="crear-home"
              titulo="Home"
              ayuda="La primera pantalla. Mirá los detalles de cada uno en Layouts."
              link={{ to: "/layouts", texto: "Ver Layouts" }}
              parte="home"
            />
            <PasoEsqueleto
              n={5}
              id="crear-navbar"
              titulo="Navbar"
              ayuda="La barra de arriba, igual en todas las rutas."
              link={{ to: "/navbars", texto: "Ver Navbars" }}
              parte="navbar"
              sinOpcion="Sin navbar"
            />
            <PasoEsqueleto
              n={6}
              id="crear-sidebar"
              titulo="Sidebar"
              ayuda="Menú lateral. Casi siempre para sistemas internos."
              link={{ to: "/sidebars", texto: "Ver Sidebars" }}
              parte="sidebar"
              sinOpcion="Sin sidebar"
            />
            <PasoEsqueleto
              n={7}
              id="crear-footer"
              titulo="Footer"
              ayuda="El pie de página, igual en todas las rutas."
              link={{ to: "/footers", texto: "Ver Footers" }}
              parte="footer"
              sinOpcion="Sin footer"
            />
            <PasoEsqueleto
              n={8}
              id="crear-menuMovil"
              titulo="Menú de pestañas"
              ayuda="Una barra de íconos: abajo en el celular o flotando arriba en la compu."
              link={{ to: "/navbars#menus-pestanas", texto: "Ver menús" }}
              parte="menuMovil"
              sinOpcion="Sin pestañas"
              extra={<UbicacionDelMenu />}
            />
            <PasoRutas />
            <PasoEfectos />
            <PasoRecursos />
            <PasoFunciones />
            <PasoStack />
          </div>

          {/* ═══ CARRITO ═══ */}
          <Carrito />
        </div>

        {/* ═══ EDITOR ═══ */}
        <ResultadoFinal>
          <BotonGenerar />
        </ResultadoFinal>
      </div>

      {/* Barra fija en celular: progreso + copiar */}
      <BarraCelular
        elegidas={elegidas}
        hayPreview={!!(piezas.Cuerpo || piezas.Navbar)}
      />
    </div>
  );
}

// Confirmar con un segundo click: el primero "arma" el botón por 3 segundos
function useDobleClick(espera = 3000) {
  const [armado, setArmado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function tocar(accion: () => void) {
    clearTimeout(timer.current);
    if (armado) {
      setArmado(false);
      accion();
    } else {
      setArmado(true);
      timer.current = setTimeout(() => setArmado(false), espera);
    }
  }
  return { armado, tocar };
}

// ─── Limpiar todo ──────────────────────────────────────────────────────
// Lo elegido se guarda en el navegador (localStorage, clave "crear-pedido").
// Este botón lo borra y deja el formulario como recién abierto.
function BotonLimpiar() {
  const { pedido, reiniciar } = usePedido();
  const vacio = JSON.stringify(pedido) === JSON.stringify(PEDIDO_INICIAL);
  const limpiar = useDobleClick();

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled={vacio}
        onClick={() => limpiar.tocar(reiniciar)}
        aria-live="polite"
        className={
          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 cursor-pointer " +
          (limpiar.armado
            ? "border-red-600 bg-red-600 text-white"
            : "border-sobre-fondo-borde bg-panel-foto text-texto hover:border-red-500 hover:text-red-600")
        }
      >
        <Trash2 size={15} />{" "}
        {limpiar.armado ? "¿Seguro? Tocá de nuevo" : "Limpiar todo"}
      </button>
      {/* <span className="text-xs text-sobre-fondo-suave">
        {vacio
          ? "Todavía no elegiste nada."
          : limpiar.armado
            ? "Se borra todo lo elegido. No se puede deshacer."
            : "Lo que elegís queda guardado en este navegador."}
      </span> */}
    </div>
  );
}

// ─── Caja de cada paso ─────────────────────────────────────────────────
function Paso({
  n,
  id,
  titulo,
  ayuda,
  hecho,
  link,
  children,
}: {
  n: number;
  id: string;
  titulo: string;
  ayuda: string;
  hecho: boolean;
  link?: { to: string; texto: string };
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-borde bg-superficie p-5 shadow-lg sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-start gap-3">
        <span
          className={
            "grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-black transition-colors " +
            (hecho
              ? "bg-green-600 text-white"
              : "border-2 border-marca text-texto")
          }
        >
          {hecho ? <Check size={16} strokeWidth={3} /> : n}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-black uppercase tracking-wide text-texto">
            {titulo}
          </h2>
          <p className="text-sm text-texto-suave">{ayuda}</p>
        </div>
        {link && (
          <Link
            to={link.to}
            className="group inline-flex items-center gap-1 self-center text-sm font-semibold text-acento no-underline"
          >
            {link.texto}
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

// ─── 1. Proyecto ──────────────────────────────────────────────────────
function PasoProyecto() {
  const { pedido, actualizar } = usePedido();
  return (
    <Paso
      n={1}
      id="crear-proyecto"
      titulo="De qué se trata"
      ayuda="Con una línea alcanza. Va al principio del prompt."
      hecho={!!pedido.nombre.trim() && !!pedido.descripcion.trim()}
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_1.6fr]">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-texto">
          Nombre
          <input
            className={CAMPO}
            value={pedido.nombre}
            onChange={(e) => actualizar({ nombre: e.target.value })}
            placeholder="Ej: Turnos Online"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-texto">
          Descripción
          <input
            className={CAMPO}
            value={pedido.descripcion}
            onChange={(e) => actualizar({ descripcion: e.target.value })}
            placeholder="Ej: para que los vecinos saquen turno en las oficinas de la Muni"
          />
        </label>
      </div>
      <div
        className="mt-4 grid gap-2 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Tipo de sitio"
      >
        {tiposSitio.map((t) => {
          const activo = pedido.tipoSitio === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() =>
                actualizar({ tipoSitio: t.id as Pedido["tipoSitio"] })
              }
              className={
                "rounded-xl border-2 px-4 py-3 text-left transition-colors cursor-pointer " +
                (activo
                  ? "border-marca bg-marca/10"
                  : "border-borde hover:border-texto-suave")
              }
            >
              <span className="block text-sm font-bold text-texto">
                {t.nombre}
              </span>
              <span className="block text-xs leading-snug text-texto-suave">
                {t.pautas[0]}
              </span>
            </button>
          );
        })}
      </div>
    </Paso>
  );
}

// ─── 2. Paleta ────────────────────────────────────────────────────────
function PasoPaleta() {
  const { pedido, alternar } = usePedido();
  return (
    <Paso
      n={2}
      id="crear-paleta"
      titulo="Paleta"
      ayuda="Tres colores: fondo, texto y acento. Para algo oficial, la de la Muni."
      hecho={!!pedido.paleta}
      link={{ to: "/paletas", texto: "Ver Paletas" }}
    >
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-5">
        {paletas.map((p) => {
          const activo = pedido.paleta === p.nombre;
          const colores = [
            p.fondo,
            p.texto,
            p.acento,
            ...(p.acento2 ? [p.acento2] : []),
          ];
          return (
            <button
              key={p.nombre}
              type="button"
              aria-pressed={activo}
              onClick={() => alternar("paleta", p.nombre)}
              className={
                "group flex flex-col overflow-hidden rounded-xl border-2 text-left transition-all hover:-translate-y-0.5 cursor-pointer " +
                (activo
                  ? "border-marca bg-marca/10"
                  : "border-borde hover:border-texto-suave")
              }
            >
              {/* Miniatura de la referencia (la Muni no tiene: va su logo) */}
              <span className="relative block aspect-16/8 overflow-hidden bg-[#0B2454]">
                {p.imagen ? (
                  <img
                    src={p.imagen}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="grid h-full place-items-center">
                    <img
                      src="/-Isologotipo_Catamarca Capital_blanco.png"
                      alt=""
                      className="h-1/3 w-auto object-contain"
                    />
                  </span>
                )}
                {activo && (
                  <span className="absolute top-1 right-1 grid h-5 w-5 place-items-center rounded-full bg-marca text-white shadow">
                    <Check size={12} strokeWidth={3} />
                  </span>
                )}
              </span>
              {/* Los colores, en franja */}
              <span className="flex h-1.5">
                {colores.map((c) => (
                  <span
                    key={c.hex}
                    className="flex-1"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </span>
              <span className="block min-w-0 px-2 py-1.5">
                <span className="block truncate text-xs font-bold text-texto">
                  {p.nombre}
                </span>
                <span className="block truncate text-[11px] text-texto-suave">
                  {p.idealPara}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </Paso>
  );
}

// ─── 3. Personalidad ──────────────────────────────────────────────────
function PasoPersonalidad() {
  const { pedido, alternar } = usePedido();
  const paleta = paletaDe(pedido);
  return (
    <Paso
      n={3}
      id="crear-personalidad"
      titulo="Personalidad"
      ayuda="La paleta pone los colores; esto define las letras, las formas y cómo habla la página."
      hecho={!!pedido.personalidad}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-3">
        {personalidades.map((x) => (
          <Ficha
            key={x.id}
            activo={pedido.personalidad === x.id}
            onClick={() => alternar("personalidad", x.id)}
            titulo={x.nombre}
            detalle={x.descripcion}
            detalleEntero
          >
            <MuestraPersonalidad x={x} paleta={paleta} />
          </Ficha>
        ))}
      </div>
    </Paso>
  );
}

// ─── Dónde va el menú de pestañas ─────────────────────────────────────
function UbicacionDelMenu() {
  const { pedido, actualizar } = usePedido();
  if (!pedido.menuMovil || pedido.menuMovil === NINGUNO) return null;
  return (
    <div className="mt-5">
      <p className="mb-2 text-sm font-semibold text-texto">¿Dónde va?</p>
      <div
        className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4"
        role="radiogroup"
        aria-label="Ubicación del menú"
      >
        {ubicacionesMenu.map((u) => {
          const activo = pedido.ubicacionMenu === u.id;
          return (
            <button
              key={u.id}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() => actualizar({ ubicacionMenu: u.id })}
              className={
                "flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition-colors cursor-pointer " +
                (activo
                  ? "border-marca bg-marca/10"
                  : "border-borde hover:border-texto-suave")
              }
            >
              <MiniUbicacion id={u.id} activo={activo} />
              <span className="min-w-0">
                <span className="block text-sm font-bold text-texto">
                  {u.nombre}
                </span>
                <span className="block text-xs leading-snug text-texto-suave">
                  {u.detalle}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Dibujito de una pantalla con la barrita donde va el menú
function MiniUbicacion({ id, activo }: { id: UbicacionMenu; activo: boolean }) {
  const barra = activo ? "bg-marca" : "bg-texto-suave";
  if (id === "abajo-movil") {
    return (
      <span className="relative h-10 w-6 shrink-0 rounded-md border-2 border-texto-suave/60">
        <span
          className={
            "absolute inset-x-0.5 bottom-0.5 h-1.5 rounded-sm " + barra
          }
        />
      </span>
    );
  }
  const pos =
    id === "abajo-siempre"
      ? "bottom-1 left-1/2 w-5 -translate-x-1/2"
      : id === "arriba-derecha"
        ? "top-1 right-1 w-5"
        : "top-1 left-1/2 w-5 -translate-x-1/2";
  return (
    <span className="relative h-8 w-12 shrink-0 rounded-md border-2 border-texto-suave/60">
      <span className={"absolute h-1.5 rounded-full " + barra + " " + pos} />
    </span>
  );
}

// ─── 4 a 8. Home, navbar, sidebar, footer, menú de pestañas ──────────
function PasoEsqueleto({
  n,
  id,
  titulo,
  ayuda,
  link,
  parte,
  sinOpcion,
  extra,
}: {
  extra?: ReactNode;
  n: number;
  id: string;
  titulo: string;
  ayuda: string;
  link: { to: string; texto: string };
  parte: "home" | ParteLayout;
  sinOpcion?: string;
}) {
  const { pedido, alternar } = usePedido();
  const paleta = paletaDe(pedido);

  // Cada ficha muestra solo su pieza, con zoom, para comparar estilos
  const { relacion, escala } = VISTA_SOLA[parte];
  const preview = (e: Esqueleto) =>
    parte === "home"
      ? { Cuerpo: e.Vista }
      : parte === "navbar"
        ? { Navbar: e.Vista }
        : parte === "sidebar"
          ? { Sidebar: e.Vista }
          : { Footer: e.Vista };

  return (
    <Paso
      n={n}
      id={id}
      titulo={titulo}
      ayuda={ayuda}
      hecho={!!pedido[parte]}
      link={link}
    >
      <div className={"grid gap-2 sm:gap-3 " + (parte === "home" ? "sm:grid-cols-2" : "grid-cols-2 xl:grid-cols-3")}>
        {listaDe[parte].map((e) => (
          <Ficha
            key={e.id}
            activo={pedido[parte] === e.id}
            onClick={() => alternar(parte, e.id)}
            titulo={e.nombre}
            detalle={etiquetaPara[e.para]}
          >
            {e.foto ? (
              <MarcoFoto
                paleta={paleta}
                foto={e.foto}
                lado={e.fotoLado}
                Vista={e.Vista}
                barra={false}
                relacion={relacion}
              />
            ) : (
              <Marco
                paleta={paleta}
                barra={false}
                relacion={relacion}
                escala={escala}
                {...preview(e)}
              />
            )}
          </Ficha>
        ))}
        {sinOpcion && (
          <Ficha
            activo={pedido[parte] === NINGUNO}
            onClick={() => alternar(parte, NINGUNO)}
            titulo={sinOpcion}
            detalle="Tu página no lo lleva"
          >
            <div
              style={{ aspectRatio: relacion }}
              className="grid place-items-center rounded-xl border-2 border-dashed border-borde text-texto-suave"
            >
              <Ban size={24} />
            </div>
          </Ficha>
        )}
      </div>
      {extra}
    </Paso>
  );
}

function Ficha({
  activo,
  onClick,
  titulo,
  detalle,
  detalleEntero = false,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  titulo: string;
  detalle: string;
  // Muestra el detalle completo en vez de cortarlo en una línea
  detalleEntero?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={
        "group relative flex flex-col gap-2 rounded-xl border-2 p-2 text-left transition-all hover:-translate-y-0.5 cursor-pointer " +
        (activo
          ? "border-marca bg-marca/10"
          : "border-borde hover:border-texto-suave")
      }
    >
      {children}
      <span className="flex items-center justify-between gap-2 px-1 pb-0.5">
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-texto">
            {titulo}
          </span>
          <span
            className={
              "block text-xs text-texto-suave " +
              (detalleEntero ? "leading-snug" : "truncate")
            }
          >
            {detalle}
          </span>
        </span>
        <span
          className={
            "grid h-6 w-6 shrink-0 place-items-center rounded-full transition-colors " +
            (activo
              ? "bg-marca text-white"
              : "border border-borde text-transparent group-hover:text-texto-suave")
          }
        >
          <Check size={13} strokeWidth={3} />
        </span>
      </span>
    </button>
  );
}

// ─── 9. Rutas extra ───────────────────────────────────────────────────
function PasoRutas() {
  const { pedido, agregarRuta, editarRuta, quitarRuta } = usePedido();
  const paleta = paletaDe(pedido);
  const { Menu } = piezasDe(pedido);
  const lleno = pedido.rutas.length >= MAX_RUTAS;

  return (
    <Paso
      n={9}
      id="crear-rutas"
      titulo="Más páginas"
      ayuda="Además del Home, ¿qué otras rutas lleva? Cada una con su esqueleto."
      hecho={pedido.rutas.length > 0}
      link={{ to: "/layouts", texto: "Ver páginas" }}
    >
      {pedido.rutas.length > 0 && (
        <ol className="m-0 mb-4 flex list-none flex-col gap-3 p-0">
          {pedido.rutas.map((r, i) => {
            const e = buscarEsqueleto(todasLasPaginas, r.tipo);
            return (
              <li
                key={r.id}
                className="grid gap-4 rounded-xl border border-borde bg-superficie-suave p-3 sm:grid-cols-[10rem_1fr]"
              >
                <div className="order-2 sm:order-1">
                  {e?.movil ? (
                    <MarcoMovil
                      paleta={paleta}
                      Pantalla={e.Vista}
                      Menu={Menu}
                      className="mx-auto w-24"
                    />
                  ) : e ? (
                    <Marco paleta={paleta} barra={false} Cuerpo={e.Vista} />
                  ) : (
                    <div className="grid aspect-16/10 place-items-center rounded-xl border-2 border-dashed border-borde text-xs text-texto-suave">
                      A criterio de la IA
                    </div>
                  )}
                </div>
                <div className="order-1 flex min-w-0 flex-col gap-2 sm:order-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-marca">
                      #{i + 2}
                    </span>
                    <input
                      aria-label="Nombre de la página"
                      className={CAMPO + " font-semibold"}
                      value={r.nombre}
                      onChange={(ev) =>
                        editarRuta(r.id, {
                          nombre: ev.target.value,
                          ruta: slug(ev.target.value),
                        })
                      }
                      placeholder="Nombre"
                    />
                    <button
                      type="button"
                      onClick={() => quitarRuta(r.id)}
                      aria-label={`Quitar ${r.nombre || "página"}`}
                      className="shrink-0 rounded-lg p-2 text-texto-suave transition-colors hover:bg-red-500/10 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      aria-label="Ruta"
                      className={CAMPO + " font-mono"}
                      value={r.ruta}
                      onChange={(ev) =>
                        editarRuta(r.id, { ruta: ev.target.value })
                      }
                      placeholder="/ruta"
                    />
                    <select
                      aria-label="Esqueleto de la página"
                      className={CAMPO + " cursor-pointer"}
                      value={r.tipo ?? ""}
                      onChange={(ev) =>
                        editarRuta(r.id, { tipo: ev.target.value || null })
                      }
                    >
                      <option value="">A criterio de la IA</option>
                      <optgroup label="Web">
                        {paginas.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.nombre}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Pantallas de celular">
                        {pantallasMoviles.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.nombre}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                  <input
                    aria-label="Algo más sobre esta página"
                    className={CAMPO}
                    value={r.detalle}
                    onChange={(ev) =>
                      editarRuta(r.id, { detalle: ev.target.value })
                    }
                    placeholder="Opcional: qué tiene que mostrar (ej: turnos del día con su estado)"
                  />
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={lleno}
          onClick={() => agregarRuta()}
          className="inline-flex items-center gap-1.5 rounded-full bg-texto px-4 py-2 text-sm font-bold text-superficie transition-all hover:opacity-85 active:scale-[0.98] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <Plus size={15} /> Agregar página
        </button>
        <span className="text-xs text-texto-suave">o directo:</span>
        {paginas.slice(0, 6).map((p) => (
          <button
            key={p.id}
            type="button"
            disabled={lleno}
            onClick={() => agregarRuta(p.id)}
            className="rounded-full border border-borde px-3 py-1.5 text-xs font-semibold text-texto transition-colors hover:border-marca hover:text-marca disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            + {p.nombre}
          </button>
        ))}
      </div>
      {lleno && (
        <p className="mt-2 text-xs text-texto-suave">
          Hasta {MAX_RUTAS} páginas extra por prompt.
        </p>
      )}
    </Paso>
  );
}

// ─── 10. Efectos ───────────────────────────────────────────────────────
function PasoEfectos() {
  const { pedido } = usePedido();
  return (
    <Paso
      n={10}
      id="crear-efectos"
      titulo="Efectos"
      ayuda="Textos que se animan y tarjetas que responden al mouse. Se ven con los colores de tu paleta."
      hecho={pedido.efectos.length > 0}
      link={{ to: "/efectos", texto: "Ver Efectos" }}
    >
      <GrillaEfectos
        grupos={[
          { titulo: "Animaciones de texto", lista: efectosTexto },
          { titulo: "Al pasar el mouse", lista: efectosHover },
        ]}
      />
    </Paso>
  );
}

// ─── 11. Recursos ──────────────────────────────────────────────────────
function PasoRecursos() {
  const { pedido, actualizar } = usePedido();
  const alternarRecurso = (nombre: string) =>
    actualizar({
      recursos: pedido.recursos.includes(nombre)
        ? pedido.recursos.filter((r) => r !== nombre)
        : [...pedido.recursos, nombre],
    });

  return (
    <Paso
      n={11}
      id="crear-recursos"
      titulo="Recursos"
      ayuda="De dónde sacar fuentes, íconos, ilustraciones y fondos. Elegí los que quieras."
      hecho={pedido.recursos.length > 0}
      link={{ to: "/recursos", texto: "Ver Recursos" }}
    >
      <div className="grid gap-5 xl:grid-cols-2">
        {herramientas.map((g) => (
          <div key={g.grupo}>
            <p className="mb-2 text-[11px] font-bold tracking-wider text-texto-suave uppercase">
              {g.grupo}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {g.items.map((h) => {
                const Vista = vistasHerramientas[h.nombre];
                const activo = pedido.recursos.includes(h.nombre);
                return (
                  <button
                    key={h.nombre}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => alternarRecurso(h.nombre)}
                    title={h.descripcion}
                    className={
                      "group relative flex flex-col overflow-hidden rounded-xl border-2 text-left transition-all hover:-translate-y-0.5 cursor-pointer " +
                      (activo
                        ? "border-marca"
                        : "border-borde hover:border-texto-suave")
                    }
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none relative block h-16 overflow-hidden"
                    >
                      {/* Se dibuja al doble y se achica a la mitad, para que entre sin apretarse */}
                      <span className="absolute top-0 left-0 block h-[200%] w-[200%] origin-top-left scale-50">
                        {Vista ? (
                          <Vista />
                        ) : (
                          <span className="block h-full bg-superficie-suave" />
                        )}
                      </span>
                    </span>
                    <span
                      className={
                        "flex items-center justify-between gap-1 px-2 py-1.5 text-xs font-bold text-texto " +
                        (activo ? "bg-marca/10" : "")
                      }
                    >
                      <span className="truncate">{h.nombre}</span>
                      <span
                        className={
                          "grid h-4 w-4 shrink-0 place-items-center rounded-full " +
                          (activo
                            ? "bg-marca text-white"
                            : "border border-borde text-transparent")
                        }
                      >
                        <Check size={10} strokeWidth={3} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Paso>
  );
}

// ─── 12. Funcionalidades ──────────────────────────────────────────────
function PasoFunciones() {
  const { pedido, actualizar } = usePedido();
  const alternarFuncion = (id: string) =>
    actualizar({
      funciones: pedido.funciones.includes(id)
        ? pedido.funciones.filter((x) => x !== id)
        : [...pedido.funciones, id],
    });

  return (
    <Paso
      n={12}
      id="crear-funciones"
      titulo="Qué tiene que hacer"
      ayuda="Marcá lo que necesita. La librería se ajusta al framework que elijas abajo."
      hecho={pedido.funciones.length > 0 || !!pedido.extra.trim()}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
        {funcionalidades.map((f) => {
          const activo = pedido.funciones.includes(f.id);
          const Icono = f.icono;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={activo}
              onClick={() => alternarFuncion(f.id)}
              className={
                "flex flex-col gap-2 rounded-xl border-2 p-3 text-left transition-all hover:-translate-y-0.5 cursor-pointer " +
                (activo
                  ? "border-marca bg-marca/10"
                  : "border-borde hover:border-texto-suave")
              }
            >
              <span className="flex items-center justify-between">
                <span
                  className={
                    "grid h-9 w-9 place-items-center rounded-lg transition-colors " +
                    (activo ? "bg-marca text-white" : "bg-hover text-texto")
                  }
                >
                  <Icono size={18} />
                </span>
                {activo && (
                  <Check size={16} strokeWidth={3} className="text-marca" />
                )}
              </span>
              <span>
                <span className="block text-sm font-bold text-texto">
                  {f.nombre}
                </span>
                <span className="block text-xs leading-snug text-texto-suave">
                  {f.descripcion}
                </span>
              </span>
              <span
                className={
                  "mt-auto block font-mono text-[10px] leading-snug " +
                  (activo ? "text-marca" : "text-texto-suave/80")
                }
              >
                {libPara(f, pedido.framework)}
              </span>
            </button>
          );
        })}
      </div>
      <label className="mt-4 flex flex-col gap-1.5 text-sm font-semibold text-texto">
        ¿Algo más?
        <textarea
          rows={2}
          className={CAMPO + " resize-y"}
          value={pedido.extra}
          onChange={(e) => actualizar({ extra: e.target.value })}
          placeholder="Ej: que se pueda pagar con Mercado Pago, que mande un mail de confirmación, un chat de WhatsApp flotante…"
        />
      </label>
    </Paso>
  );
}

// ─── 13. Stack ─────────────────────────────────────────────────────────
function PasoStack() {
  const { pedido, actualizar } = usePedido();
  const selects: {
    campo: "framework" | "estilos" | "lenguaje" | "animaciones";
    titulo: string;
    lista: Opcion[];
  }[] = [
    { campo: "framework", titulo: "Framework", lista: frameworks },
    { campo: "estilos", titulo: "Estilos", lista: estilos },
    { campo: "lenguaje", titulo: "Lenguaje", lista: lenguajes },
    { campo: "animaciones", titulo: "Animaciones", lista: animaciones },
  ];
  return (
    <Paso
      n={13}
      id="crear-stack"
      titulo="En qué lo hacés"
      ayuda="La IA lo arma directo en tu stack."
      hecho
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {selects.map((s) => (
          <label
            key={s.campo}
            className="flex flex-col gap-1.5 text-sm font-semibold text-texto"
          >
            {s.titulo}
            <select
              className={CAMPO + " cursor-pointer"}
              value={pedido[s.campo]}
              onChange={(e) => actualizar({ [s.campo]: e.target.value })}
            >
              {s.lista.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.nombre}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <label className="mt-4 inline-flex items-center gap-2.5 text-sm font-semibold text-texto cursor-pointer">
        <input
          type="checkbox"
          checked={pedido.modoOscuro}
          onChange={(e) => actualizar({ modoOscuro: e.target.checked })}
          className="h-4 w-4 accent-(--color-marca)"
        />
        Con modo oscuro
      </label>
      <div
        className={
          "mt-4 rounded-xl border-2 p-4 transition-colors " +
          (pedido.taste ? "border-marca bg-marca/10" : "border-borde")
        }
      >
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={pedido.taste}
            onChange={(e) => actualizar({ taste: e.target.checked })}
            className="mt-0.5 h-4 w-4 shrink-0 accent-(--color-marca)"
          />
          <span>
            <span className="block text-sm font-bold text-texto">
              Con buen gusto incluido (taste skill)
            </span>
            <span className="mt-0.5 block text-sm leading-snug text-texto-suave">
              El prompt le pide a Claude que instale esta skill de diseño en tu
              proyecto, para que la página no salga genérica. Lo que elegiste
              acá siempre manda. Necesita Node 22.20 o más nuevo y baja unos 120
              MB.
            </span>
          </span>
        </label>
        <a
          href={TASTE_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-2 ml-7 inline-block text-sm font-semibold text-acento no-underline hover:underline"
        >
          Ver qué instala
        </a>
      </div>
    </Paso>
  );
}

// ─── Carrito: preview, resumen y prompt ───────────────────────────────
function useCopiar() {
  const [copiado, setCopiado] = useState(false);
  async function copiar(texto: string) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      // sin permiso de portapapeles
    }
  }
  return { copiado, copiar };
}

// Copiar el prompt y abrir el modal que explica cómo generar el proyecto
function useGenerar(pedido: Pedido, prompt: string) {
  const { copiado, copiar } = useCopiar();
  const [abierto, setAbierto] = useState(false);
  const cerrar = useCallback(() => setAbierto(false), []);
  const abrir = () => {
    copiar(prompt);
    setAbierto(true);
  };
  const modal = abierto && (
    <ModalGenerar
      onCerrar={cerrar}
      pedido={pedido}
      prompt={prompt}
      copiado={copiado}
      onCopiar={() => copiar(prompt)}
    />
  );
  return { copiado, copiar, abrir, modal };
}

function BotonGenerar() {
  const { pedido } = usePedido();
  const { copiado, abrir, modal } = useGenerar(pedido, generarPrompt(pedido));
  return (
    <div className="mt-5 flex justify-end">
      <button
        type="button"
        onClick={abrir}
        className={
          "flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg transition-all active:scale-[0.98] sm:w-auto cursor-pointer " +
          (copiado ? "bg-green-600" : "bg-marca hover:brightness-110")
        }
      >
        {copiado ? <Check size={17} /> : <Sparkles size={17} />}
        {copiado ? "¡Copiado!" : "Copiar prompt"}
      </button>
      {modal}
    </div>
  );
}

function Carrito() {
  const { pedido, elegidas, alternar, reiniciar } = usePedido();
  const [verPrompt, setVerPrompt] = useState(false);
  const [vista, setVista] = useState<string>("home");
  const limpiar = useDobleClick();

  const paleta = paletaDe(pedido);
  const piezas = piezasDe(pedido);
  const rutaVista = pedido.rutas.find((r) => r.id === vista);
  const esqRuta = rutaVista
    ? buscarEsqueleto(todasLasPaginas, rutaVista.tipo)
    : undefined;
  const Cuerpo = rutaVista ? esqRuta?.Vista : piezas.Cuerpo;
  const prompt = generarPrompt(pedido);
  const { copiado, copiar, abrir, modal } = useGenerar(pedido, prompt);

  const filas: {
    parte: "paleta" | "personalidad" | "home" | ParteLayout;
    titulo: string;
    href: string;
    valor?: string;
  }[] = [
    {
      parte: "paleta",
      titulo: "Paleta",
      href: "#crear-paleta",
      valor: paleta?.nombre,
    },
    {
      parte: "personalidad",
      titulo: "Estilo",
      href: "#crear-personalidad",
      valor: personalidadDe(pedido.personalidad)?.nombre,
    },
    {
      parte: "home",
      titulo: "Home",
      href: "#crear-home",
      valor: buscarEsqueleto(listaDe.home, pedido.home)?.nombre,
    },
    ...(["navbar", "sidebar", "footer"] as const).map((parte) => ({
      parte,
      titulo: parte[0].toUpperCase() + parte.slice(1),
      href: `#crear-${parte}`,
      valor:
        pedido[parte] === NINGUNO
          ? "No lleva"
          : buscarEsqueleto(listaDe[parte], pedido[parte])?.nombre,
    })),
    {
      parte: "menuMovil",
      titulo: "Pestañas",
      href: "#crear-menuMovil",
      valor:
        pedido.menuMovil === NINGUNO
          ? "No lleva"
          : buscarEsqueleto(listaDe.menuMovil, pedido.menuMovil)?.nombre,
    },
  ];

  return (
    // Sigue al scroll en escritorio; si es más alta que la pantalla, scrollea por dentro
    <aside
      id="tu-pagina"
      className="flex flex-col gap-4 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto lg:overscroll-contain lg:pb-4 lg:[scrollbar-width:thin]"
    >
      <div className="rounded-2xl border border-borde bg-superficie p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-wider text-texto">
            Tu página
          </h2>
          <span className="rounded-full bg-hover px-2 py-0.5 text-xs font-bold text-texto-suave">
            {elegidas} / {TOTAL_PARTES}
          </span>
        </div>

        {esqRuta?.movil ? (
          // Pantalla de celular: se ve en un teléfono, con el menú inferior
          <div className="grid place-items-center rounded-xl bg-superficie-suave py-4">
            <MarcoMovil
              paleta={paleta}
              Pantalla={esqRuta.Vista}
              Menu={piezas.Menu}
              className="w-36"
            />
          </div>
        ) : (
          <div className="relative">
            <Marco
              paleta={paleta}
              Navbar={piezas.Navbar}
              Sidebar={rutaVista?.tipo === "login" ? undefined : piezas.Sidebar}
              Footer={rutaVista?.tipo === "login" ? undefined : piezas.Footer}
              Cuerpo={(Cuerpo ?? Relleno) as ComponentType}
            />
            {/* Menú de pestañas: un teléfono chiquito encima (si va solo en
                celular) o la barra flotando sobre la página, donde se eligió */}
            {piezas.Menu &&
              (pedido.ubicacionMenu === "abajo-movil" ? (
                <MarcoMovil
                  paleta={paleta}
                  Pantalla={RellenoMovil}
                  Menu={piezas.Menu}
                  className="absolute -right-2 -bottom-3 w-[24%]"
                />
              ) : (
                <PiezaSuelta
                  paleta={paleta}
                  Vista={piezas.Menu}
                  className={POSICION_MENU[pedido.ubicacionMenu]}
                />
              ))}
          </div>
        )}

        {/* Pestañas de rutas: cambian lo que se ve en el preview */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[{ id: "home", ruta: "/" }, ...pedido.rutas].map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setVista(r.id)}
              className={
                "rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer " +
                ((rutaVista ? vista : "home") === r.id
                  ? "bg-texto text-superficie"
                  : "bg-hover text-texto-suave hover:text-texto")
              }
            >
              {r.ruta || "/"}
            </button>
          ))}
        </div>

        <ul className="m-0 mt-4 flex list-none flex-col divide-y divide-borde p-0">
          {filas.map((f) => (
            <li key={f.parte} className="flex items-center gap-2 py-2 text-sm">
              <span className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-texto-suave">
                {f.titulo}
              </span>
              {f.valor ? (
                <>
                  <span className="min-w-0 flex-1 truncate font-semibold text-texto">
                    {f.valor}
                  </span>
                  <button
                    type="button"
                    onClick={() => alternar(f.parte, pedido[f.parte] as string)}
                    aria-label={`Quitar ${f.titulo.toLowerCase()}`}
                    className="rounded-md px-1.5 text-texto-suave transition-colors hover:bg-hover hover:text-texto cursor-pointer"
                  >
                    ×
                  </button>
                </>
              ) : (
                <a
                  href={f.href}
                  className="flex-1 text-sm font-medium text-acento no-underline hover:underline"
                >
                  Elegir
                </a>
              )}
            </li>
          ))}
          <li className="flex items-center gap-2 py-2 text-sm">
            <span className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-texto-suave">
              Rutas
            </span>
            <span className="flex-1 font-semibold text-texto">
              {pedido.rutas.length + 1}{" "}
              {pedido.rutas.length ? "páginas" : "página (solo Home)"}
            </span>
          </li>
          <li className="flex items-center gap-2 py-2 text-sm">
            <span className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-texto-suave">
              Efectos
            </span>
            {pedido.efectos.length ? (
              <span className="min-w-0 flex-1 truncate font-semibold text-texto">
                {efectosDe(pedido)
                  .map((e) => e.nombre)
                  .join(", ")}
              </span>
            ) : (
              <a
                href="#crear-efectos"
                className="flex-1 text-sm font-medium text-acento no-underline hover:underline"
              >
                Elegir
              </a>
            )}
          </li>
          <li className="flex items-center gap-2 py-2 text-sm">
            <span className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-texto-suave">
              Recursos
            </span>
            {pedido.recursos.length ? (
              <span
                className="min-w-0 flex-1 truncate font-semibold text-texto"
                title={pedido.recursos.join(", ")}
              >
                {pedido.recursos.join(", ")}
              </span>
            ) : (
              <a
                href="#crear-recursos"
                className="flex-1 text-sm font-medium text-acento no-underline hover:underline"
              >
                Elegir
              </a>
            )}
          </li>
          <li className="flex items-center gap-2 py-2 text-sm">
            <span className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-texto-suave">
              Hace
            </span>
            {pedido.funciones.length || pedido.extra.trim() ? (
              <span className="min-w-0 flex-1 truncate font-semibold text-texto">
                {[
                  ...funcionalidades
                    .filter((f) => pedido.funciones.includes(f.id))
                    .map((f) => f.nombre),
                  ...(pedido.extra.trim() ? ["y más"] : []),
                ].join(", ")}
              </span>
            ) : (
              <a
                href="#crear-funciones"
                className="flex-1 text-sm font-medium text-acento no-underline hover:underline"
              >
                Elegir
              </a>
            )}
          </li>
          <li className="flex items-center gap-2 py-2 text-sm">
            <span className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-texto-suave">
              Stack
            </span>
            <span className="min-w-0 flex-1 truncate font-semibold text-texto">
              {[
                frameworks.find((x) => x.id === pedido.framework)?.nombre,
                estilos.find((x) => x.id === pedido.estilos)?.nombre,
                pedido.lenguaje.toUpperCase(),
                ...(pedido.taste ? ["taste"] : []),
              ].join(" · ")}
            </span>
          </li>
        </ul>

        <a
          href="#crear-resultado"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-borde px-4 py-2.5 text-sm font-bold text-texto no-underline transition-colors hover:border-marca"
        >
          <Pencil size={15} /> Ver y editar el resultado
        </a>

        <button
          type="button"
          onClick={abrir}
          className={
            "mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg transition-all active:scale-[0.98] cursor-pointer " +
            (copiado ? "bg-green-600" : "bg-marca hover:brightness-110")
          }
        >
          {copiado ? <Check size={17} /> : <Sparkles size={17} />}
          {copiado ? "¡Copiado!" : "Copiar prompt"}
        </button>

        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setVerPrompt((v) => !v)}
            aria-expanded={verPrompt}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-texto-suave transition-colors hover:bg-hover hover:text-texto cursor-pointer"
          >
            <ChevronDown
              size={14}
              className={
                "transition-transform " + (verPrompt ? "rotate-180" : "")
              }
            />
            {verPrompt ? "Ocultar prompt" : "Ver prompt"}
          </button>
          <button
            type="button"
            onClick={() =>
              limpiar.tocar(() => {
                reiniciar();
                setVista("home");
              })
            }
            aria-live="polite"
            className={
              "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold transition-colors cursor-pointer " +
              (limpiar.armado
                ? "bg-red-600 text-white"
                : "text-texto-suave hover:bg-red-500/10 hover:text-red-600")
            }
          >
            <RotateCcw size={13} />{" "}
            {limpiar.armado ? "¿Seguro? Tocá de nuevo" : "Limpiar todo"}
          </button>
        </div>

        {verPrompt && (
          <div className="relative mt-2">
            <pre className="max-h-96 overflow-auto rounded-xl bg-slate-950 p-3 text-[11px] leading-relaxed whitespace-pre-wrap text-slate-200">
              {prompt}
            </pre>
            <button
              type="button"
              onClick={() => copiar(prompt)}
              aria-label="Copiar prompt"
              className="absolute top-2 right-2 rounded-md bg-white/10 p-1.5 text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              {copiado ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
        )}
      </div>
      {modal}

      {/* <p className="rounded-2xl border border-sobre-fondo-borde bg-panel-foto p-4 text-xs leading-relaxed text-texto-suave">
        Lo que elegís queda guardado en este navegador, así podés ir a ver Paletas o Layouts y seguir después. Lo que no
        elijas, la IA lo decide a su criterio.
      </p> */}
    </aside>
  );
}

function BarraCelular({
  elegidas,
  hayPreview,
}: {
  elegidas: number;
  hayPreview: boolean;
}) {
  const { pedido } = usePedido();
  const { copiado, abrir, modal } = useGenerar(pedido, generarPrompt(pedido));
  return (
    <div className="fixed inset-x-3 bottom-3 z-20 flex items-center gap-3 rounded-2xl bg-slate-900/95 p-2.5 pl-4 text-white shadow-2xl backdrop-blur lg:hidden">
      <a href="#tu-pagina" className="min-w-0 flex-1 text-white no-underline">
        <span className="block text-xs font-bold uppercase tracking-wider">
          Tu página · {elegidas}/{TOTAL_PARTES}
        </span>
        <span className="block truncate text-[11px] text-white/70">
          {hayPreview ? "Ver cómo va quedando" : "Elegí las partes de arriba"}
        </span>
      </a>
      <button
        type="button"
        onClick={abrir}
        className={
          "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer " +
          (copiado ? "bg-green-600" : "bg-marca")
        }
      >
        {copiado ? <Check size={15} /> : <Sparkles size={15} />}
        {copiado ? "Copiado" : "Copiar prompt"}
      </button>
      {modal}
    </div>
  );
}
