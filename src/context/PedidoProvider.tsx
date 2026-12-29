import { useEffect, useMemo, useState, type ReactNode } from "react";
import { buscarEsqueleto, todasLasPaginas } from "../content/esqueletos";
import { cantidadElegida, PEDIDO_INICIAL, slug, type Pedido } from "../content/pedido";
import { PedidoContexto, type ContextoPedido } from "./pedido";

const CLAVE = "crear-pedido";
export const MAX_RUTAS = 8;

// Lo elegido se guarda en el navegador para no perderlo al cambiar de página
function cargar(): Pedido {
  try {
    const guardado = localStorage.getItem(CLAVE);
    if (guardado) return { ...PEDIDO_INICIAL, ...JSON.parse(guardado) };
  } catch {
    // sin localStorage o JSON roto: arrancamos de cero
  }
  return PEDIDO_INICIAL;
}

const nuevoId = () => Math.random().toString(36).slice(2, 10);

export function PedidoProvider({ children }: { children: ReactNode }) {
  const [pedido, setPedido] = useState<Pedido>(cargar);

  useEffect(() => {
    try {
      // Vacío (recién abierto o después de "Limpiar todo"): no dejamos nada guardado
      if (JSON.stringify(pedido) === JSON.stringify(PEDIDO_INICIAL)) localStorage.removeItem(CLAVE);
      else localStorage.setItem(CLAVE, JSON.stringify(pedido));
    } catch {
      // sin persistencia, no pasa nada
    }
  }, [pedido]);

  const valor = useMemo<ContextoPedido>(
    () => ({
      pedido,
      elegidas: cantidadElegida(pedido),
      actualizar: (cambios) => setPedido((p) => ({ ...p, ...cambios })),
      alternar: (parte, id) => setPedido((p) => ({ ...p, [parte]: p[parte] === id ? null : id })),
      agregarRuta: (tipo = null) =>
        setPedido((p) => {
          if (p.rutas.length >= MAX_RUTAS) return p;
          const base = buscarEsqueleto(todasLasPaginas, tipo)?.nombre ?? `Página ${p.rutas.length + 2}`;
          const nombre = base.split(" ")[0];
          return {
            ...p,
            rutas: [...p.rutas, { id: nuevoId(), nombre, ruta: slug(nombre), tipo, detalle: "" }],
          };
        }),
      editarRuta: (id, cambios) =>
        setPedido((p) => ({ ...p, rutas: p.rutas.map((r) => (r.id === id ? { ...r, ...cambios } : r)) })),
      // También se va lo que se haya editado de esa página
      quitarRuta: (id) =>
        setPedido((p) => {
          const deOtra = (clave: string) => !clave.startsWith(`ruta-${id}.`);
          return {
            ...p,
            rutas: p.rutas.filter((r) => r.id !== id),
            textos: Object.fromEntries(Object.entries(p.textos).filter(([k]) => deOtra(k))),
            quitados: p.quitados.filter(deOtra),
          };
        }),
      reiniciar: () => setPedido(PEDIDO_INICIAL),
    }),
    [pedido],
  );

  return <PedidoContexto.Provider value={valor}>{children}</PedidoContexto.Provider>;
}
