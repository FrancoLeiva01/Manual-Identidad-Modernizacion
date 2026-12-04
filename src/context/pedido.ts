import { createContext, useContext } from "react";
import type { Parte, Pedido, RutaExtra } from "../content/pedido";

export interface ContextoPedido {
  pedido: Pedido;
  actualizar: (cambios: Partial<Pedido>) => void;
  // Elige una opción; si ya estaba elegida, la saca
  alternar: (parte: Parte, id: string) => void;
  agregarRuta: (tipo?: string | null) => void;
  editarRuta: (id: string, cambios: Partial<RutaExtra>) => void;
  quitarRuta: (id: string) => void;
  reiniciar: () => void;
  elegidas: number;
}

export const PedidoContexto = createContext<ContextoPedido | null>(null);

export function usePedido() {
  const ctx = useContext(PedidoContexto);
  if (!ctx) throw new Error("usePedido tiene que usarse dentro de <PedidoProvider>");
  return ctx;
}
