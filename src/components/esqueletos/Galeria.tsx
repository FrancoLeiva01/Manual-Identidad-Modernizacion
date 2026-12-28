import { Link } from "react-router-dom";
import { Check, Plus, Sparkles } from "lucide-react";
import { etiquetaPara, type Esqueleto } from "../../content/esqueletos";
import { paletaDe, type Parte } from "../../content/pedido";
import { usePedido } from "../../context/pedido";
import { Marco, MarcoFoto, MarcoMovil } from "./Marco";
import { Relleno } from "./vistas";

type Destino = Exclude<Parte, "paleta" | "personalidad"> | "ruta";

// Grilla de esqueletos con el botón para sumarlos a tu página (Crear +)
export function Galeria({ lista, destino }: { lista: Esqueleto[]; destino: Destino }) {
  const { pedido } = usePedido();
  const paleta = paletaDe(pedido);

  return (
    <div className="flex flex-col gap-4">
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-sobre-fondo-suave">
        <Sparkles size={15} className="text-marca" />
        {paleta ? (
          <>
            Pintados con tu paleta <b className="text-sobre-fondo">{paleta.nombre}</b>.
          </>
        ) : (
          <>Elegí una paleta y los vas a ver con sus colores.</>
        )}
        <Link to="/crear" className="font-semibold text-marca underline-offset-4 hover:underline">
          Ver tu página
        </Link>
      </p>
      <div
        className={
          "grid gap-4 " +
          (lista[0]?.movil
            ? "grid-cols-2 md:grid-cols-3 2xl:grid-cols-4"
            : "sm:grid-cols-2 2xl:grid-cols-3")
        }
      >
        {lista.map((e) => (
          <TarjetaEsqueleto key={e.id} e={e} destino={destino} />
        ))}
      </div>
    </div>
  );
}

function TarjetaEsqueleto({ e, destino }: { e: Esqueleto; destino: Destino }) {
  const { pedido, alternar, agregarRuta } = usePedido();
  const paleta = paletaDe(pedido);

  const enRutas = pedido.rutas.filter((r) => r.tipo === e.id).length;
  const elegido = destino === "ruta" ? enRutas > 0 : pedido[destino] === e.id;

  const piezas =
    destino === "navbar"
      ? { Navbar: e.Vista, Cuerpo: Relleno }
      : destino === "sidebar"
        ? { Sidebar: e.Vista, Cuerpo: Relleno }
        : destino === "footer"
          ? { Footer: e.Vista, Cuerpo: Relleno }
          : { Cuerpo: e.Vista };

  return (
    <article
      className={
        "group flex flex-col overflow-hidden rounded-2xl border bg-superficie shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl " +
        (elegido ? "border-marca ring-2 ring-marca" : "border-borde")
      }
    >
      <div className="bg-superficie-suave p-3">
        {destino === "menuMovil" ? (
          // Solo la barra, al ancho de un teléfono, para comparar estilos
          <Marco paleta={paleta} barra={false} relacion="100 / 30" Footer={e.Vista} className="mx-auto max-w-80" />
        ) : e.movil ? (
          <MarcoMovil paleta={paleta} Pantalla={e.Vista} className="mx-auto w-[min(10rem,80%)]" />
        ) : e.foto ? (
          <MarcoFoto paleta={paleta} foto={e.foto} lado={e.fotoLado} Vista={e.Vista} />
        ) : (
          <Marco paleta={paleta} {...piezas} />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-texto">{e.nombre}</h3>
            <span className="rounded-full bg-hover px-2 py-0.5 text-[11px] font-semibold text-texto-suave">
              {etiquetaPara[e.para]}
            </span>
          </div>
          <p className="mt-1 text-sm leading-snug text-texto-suave">{e.descripcion}</p>
        </div>
        <button
          type="button"
          onClick={() => (destino === "ruta" ? agregarRuta(e.id) : alternar(destino, e.id))}
          className={
            "mt-auto flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all active:scale-[0.98] cursor-pointer " +
            (elegido && destino !== "ruta"
              ? "bg-green-600 text-white hover:bg-green-700"
              : "border-2 border-marca text-texto hover:bg-marca hover:text-white")
          }
        >
          {destino === "ruta" ? (
            <>
              <Plus size={16} /> Agregar como ruta{enRutas > 0 && ` (${enRutas} en tu página)`}
            </>
          ) : elegido ? (
            <>
              <Check size={16} /> En tu página · quitar
            </>
          ) : (
            <>
              <Plus size={16} /> Usar en mi página
            </>
          )}
        </button>
      </div>
    </article>
  );
}
