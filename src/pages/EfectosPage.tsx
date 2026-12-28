import { SeccionLayout } from "../components/seccionLayout";
import { GrillaEfectos } from "../components/efectos/GrillaEfectos";
import { efectosHover, efectosTexto } from "../content/efectos";

export function EfectosPage() {
  return (
    <SeccionLayout
      titulo="Efectos"
      descripcion="Textos que se animan y tarjetas que responden al mouse. Tocá los que te gusten y se suman al prompt de Crear +."
    >
      <div className="rounded-2xl border border-borde bg-superficie p-5 shadow-lg sm:p-6">
        <GrillaEfectos
          grande
          grupos={[
            { titulo: "Animaciones de texto", lista: efectosTexto },
            { titulo: "Al pasar el mouse", lista: efectosHover },
          ]}
        />
      </div>
    </SeccionLayout>
  );
}
