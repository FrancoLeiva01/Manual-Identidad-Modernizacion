import { buscarEsqueleto, NINGUNO } from "../../content/esqueletos";
import { listaDe, type Pedido } from "../../content/pedido";

// Las piezas de la página que se dibujan en el preview
export function piezasDe(p: Pick<Pedido, keyof typeof listaDe>) {
  const vista = (parte: keyof typeof listaDe) => {
    const id = p[parte];
    return id && id !== NINGUNO ? buscarEsqueleto(listaDe[parte], id)?.Vista : undefined;
  };
  return {
    Navbar: vista("navbar"),
    Sidebar: vista("sidebar"),
    Footer: vista("footer"),
    Cuerpo: vista("home"),
    Menu: vista("menuMovil"),
  };
}
