import { useState, type ComponentType, type ReactNode } from "react";
import { Monitor, RotateCcw, Smartphone, Undo2 } from "lucide-react";
import { nombreSitio, piezaHome, piezaLayout, piezaMenu, piezaRuta, type Pieza } from "../../content/contenidoEditor";
import { sorprender } from "../../content/combos";
import { paletaDe, type Pedido } from "../../content/pedido";
import { personalidadDe } from "../../content/personalidades";
import { usePedido } from "../../context/pedido";
import { BotonSorprendeme } from "../crear/BotonSorprendeme";
import { EditorContexto, PiezaContexto, type ContextoEditor } from "./contexto";
import { vistasHome, vistasLayout, vistasPagina } from "./mapaVistas";
import { MenuPestanas } from "./marco";
import { temaDe } from "./tema";
import "../crear/fuentes.css";
import "./editor.css";

// RESULTADO FINAL de Crear +: la página con todo lo elegido, en tamaño real.
// Se tocan los textos para cambiarlos y se borra lo que no va. Todo se guarda
// en el pedido y sale en el prompt (seccionContenido).
export default function Editor() {
  const { pedido, actualizar } = usePedido();
  const [pagina, setPagina] = useState("home");
  const [enCelular, setEnCelular] = useState(false);
  const [historial, setHistorial] = useState<{ antes: Partial<Pedido>; despues: Partial<Pedido>; aviso?: string }[]>([]);

  const ultimo = historial.at(-1);
  // Si después se limpió todo o cambió lo mismo por otro lado, ya no hay qué deshacer
  const puedeDeshacer =
    !!ultimo && (Object.keys(ultimo.despues) as (keyof Pedido)[]).every((k) => ultimo.despues[k] === pedido[k]);

  // Se guarda solo lo que cambió, así deshacer no toca el resto del pedido
  function editar(cambios: Partial<Pedido>, aviso?: string) {
    const claves = (Object.keys(cambios) as (keyof Pedido)[]).filter((k) => cambios[k] !== pedido[k]);
    const recorte = (p: Partial<Pedido>) => Object.fromEntries(claves.map((k) => [k, p[k]])) as Partial<Pedido>;
    setHistorial((h) => [...(puedeDeshacer ? h : []), { antes: recorte(pedido), despues: recorte(cambios), aviso }]);
    actualizar(cambios);
  }

  function tirarDados() {
    const nuevo = sorprender(pedido);
    editar(nuevo, `Salió ${personalidadDe(nuevo.personalidad)?.nombre.toLowerCase()} con la paleta ${nuevo.paleta}.`);
  }

  function deshacer() {
    if (!ultimo) return;
    actualizar(ultimo.antes);
    setHistorial((h) => h.slice(0, -1));
  }

  const ctx: ContextoEditor = {
    textos: pedido.textos,
    quitados: new Set(pedido.quitados),
    escribir: (clave, texto, original) => {
      const textos = { ...pedido.textos, [clave]: texto };
      if (texto === original) delete textos[clave];
      editar({ textos });
    },
    quitar: (clave) => editar({ quitados: [...pedido.quitados, clave] }),
    nombre: nombreSitio(pedido),
    cambiarNombre: (nombre) => editar({ nombre }),
  };

  const ruta = pedido.rutas.find((r) => r.id === pagina);
  const actual = ruta ? piezaRuta(ruta) : piezaHome(pedido);
  const Cuerpo = actual && (ruta ? vistasPagina : vistasHome)[actual.tipo];
  const movil = !!ruta?.tipo?.startsWith("m-");
  const celular = enCelular || movil;
  const login = ruta?.tipo === "login";

  const parte = (cual: "navbar" | "sidebar" | "footer") => {
    const pz = login || movil ? undefined : piezaLayout(cual, pedido);
    return pz && <Montada pz={pz} Vista={vistasLayout[pz.base]} />;
  };
  const menu = login ? undefined : piezaMenu(pedido);
  const menuArriba = !celular && pedido.ubicacionMenu.startsWith("arriba");
  const verMenu = menu && (celular || pedido.ubicacionMenu !== "abajo-movil");
  const pestanas = verMenu && (
    <PiezaContexto value={menu}>
      <MenuPestanas tipo={menu.tipo} />
    </PiezaContexto>
  );
  const posicionMenu = celular ? "" : pedido.ubicacionMenu === "arriba-derecha" ? "ml-auto w-full max-w-lg" : "mx-auto w-full max-w-lg";
  const hayEdiciones = pedido.quitados.length > 0 || Object.keys(pedido.textos).length > 0;

  return (
    <EditorContexto value={ctx}>
      {/* VARIANTES */}
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <BotonSorprendeme onClick={tirarDados} />
        <p role="status" className="m-0 text-sm text-texto-suave">
          {(puedeDeshacer && ultimo.aviso) || "Probá otra combinación de colores, estilo y layout."}
        </p>
      </div>

      {/* CONTROLES */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Página" className="flex min-w-0 basis-full flex-wrap gap-1.5 md:flex-1 md:basis-0">
          {[{ id: "home", nombre: "Home" }, ...pedido.rutas].map((r) => {
            const activa = (ruta?.id ?? "home") === r.id;
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={activa}
                onClick={() => setPagina(r.id)}
                className={
                  "rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer " +
                  (activa ? "bg-texto text-superficie" : "bg-hover text-texto hover:bg-borde")
                }
              >
                {r.nombre.trim() || "Página"}
              </button>
            );
          })}
        </div>
        <Control onClick={deshacer} disabled={!puedeDeshacer}>
          <Undo2 size={16} /> Deshacer
        </Control>
        <Control onClick={() => editar({ textos: {}, quitados: [] })} disabled={!hayEdiciones}>
          <RotateCcw size={16} /> Volver al original
        </Control>
        <div role="group" aria-label="Tamaño" className="ml-auto hidden rounded-lg border border-borde p-0.5 sm:flex md:ml-0">
          {[
            { cel: false, texto: "Compu", Icono: Monitor },
            { cel: true, texto: "Celular", Icono: Smartphone },
          ].map(({ cel, texto, Icono }) => (
            <button
              key={texto}
              type="button"
              aria-pressed={celular === cel}
              disabled={movil && !cel}
              onClick={() => setEnCelular(cel)}
              className={
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors disabled:opacity-40 cursor-pointer " +
                (celular === cel ? "bg-texto text-superficie" : "text-texto-suave hover:text-texto")
              }
            >
              <Icono size={16} /> {texto}
            </button>
          ))}
        </div>
      </div>

      {/* LA PÁGINA */}
      <div className={"overflow-hidden rounded-xl border border-borde " + (celular ? "mx-auto max-w-98" : "")}>
        <div className="flex h-8 items-center gap-1.5 border-b border-borde bg-superficie-suave px-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
          <span className="ml-3 truncate font-mono text-xs text-texto-suave">{ruta ? ruta.ruta || "/" : "/"}</span>
        </div>
        <div
          key={pagina}
          style={temaDe(paletaDe(pedido), pedido.personalidad)}
          className="ed @container relative flex h-[min(78dvh,54rem)] flex-col overflow-x-hidden overflow-y-auto"
        >
          {menuArriba && pestanas && <div className={"sticky top-3 z-20 pt-3 " + posicionMenu}>{pestanas}</div>}
          {parte("navbar")}
          <div className="flex flex-1">
            {!celular && pedido.sidebar && (
              <div className="hidden shrink-0 @3xl:block">
                <div className="sticky top-0 h-full max-h-[min(78dvh,54rem)]">{parte("sidebar")}</div>
              </div>
            )}
            <div className="@container flex min-w-0 flex-1 flex-col">
              <div className="flex-1">
                {actual && Cuerpo ? <Montada pz={actual} Vista={Cuerpo} /> : <SinElegir esRuta={!!ruta} />}
              </div>
              {parte("footer")}
            </div>
          </div>
          {!menuArriba && pestanas && <div className={"sticky bottom-0 z-20 " + posicionMenu}>{pestanas}</div>}
        </div>
      </div>
    </EditorContexto>
  );
}

function Montada({ pz, Vista }: { pz: Pieza; Vista?: ComponentType }) {
  return (
    <PiezaContexto value={pz}>
      {Vista && <Vista />}
    </PiezaContexto>
  );
}

function SinElegir({ esRuta }: { esRuta: boolean }) {
  return (
    <div className="grid min-h-90 place-items-center p-8 text-center">
      <div>
        <p className="ed-tit ed-t3">{esRuta ? "Esta página todavía no tiene layout" : "Todavía no elegiste el Home"}</p>
        <a href={esRuta ? "#crear-rutas" : "#crear-home"} className="ed-boton mt-4 no-underline">
          {esRuta ? "Elegir layout" : "Elegir Home"}
        </a>
      </div>
    </div>
  );
}

function Control({ onClick, disabled, children }: { onClick: () => void; disabled: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-texto transition-colors hover:bg-hover active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
    >
      {children}
    </button>
  );
}
