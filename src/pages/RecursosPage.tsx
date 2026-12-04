import { TriangleAlert } from "lucide-react";
import { SeccionLayout } from "../components/seccionLayout";
import { GrupoHerramientas } from "../components/tecnologias/GrupoHerramientas";
import { ListaPasos } from "../components/tecnologias/ListaPasos";
import { TituloBloque } from "../components/tecnologias/piezas";
import { varColor } from "../components/tecnologias/color";
import { herramientas, pasosRecursos } from "../content/recursos";

export function RecursosPage() {
  return (
    <SeccionLayout
      titulo="Recursos"
      descripcion="Fuentes, íconos, ilustraciones, fondos y componentes listos. Todo gratis y sin instalar nada: entrás, elegís y copiás."
    >
      <div style={varColor("#0891b2")} className="flex flex-col gap-12">
        <p className="flex max-w-3xl gap-3 rounded-2xl border border-sobre-fondo-borde bg-panel-foto p-4 text-sm leading-relaxed text-texto sm:text-base">
          <TriangleAlert size={20} className="mt-0.5 shrink-0 text-marca" />
          <span>
            En sistemas internos no cambies los colores del manual: esto es para sitios públicos o personales. Y no
            copies componentes enormes que no entendés, porque después no los podés mantener.
          </span>
        </p>

        {herramientas.map((g) => (
          <GrupoHerramientas key={g.grupo} grupo={g.grupo} items={g.items} />
        ))}

        <section>
          <TituloBloque>Cómo usarlos</TituloBloque>
          <ListaPasos pasos={pasosRecursos} />
        </section>
      </div>
    </SeccionLayout>
  );
}
