import { SeccionLayout } from "../components/seccionLayout";
import { Paletas } from "../components/tecnologias/Paletas";
import { ListaPasos } from "../components/tecnologias/ListaPasos";
import { TituloBloque } from "../components/tecnologias/piezas";
import { varColor } from "../components/tecnologias/color";
import { pasosPaletas } from "../content/recursos";

export function PaletasPage() {
  return (
    <SeccionLayout
      titulo="Paletas"
      descripcion="Paletas de tres colores que ya funcionan. Copiá el concepto para tu IA o sumala a la página que estás armando en Crear +."
    >
      <div style={varColor("#f97316")} className="flex flex-col gap-12">
        <Paletas />
        <section>
          <TituloBloque>Cómo usarla</TituloBloque>
          <ListaPasos pasos={pasosPaletas} />
        </section>
      </div>
    </SeccionLayout>
  );
}
