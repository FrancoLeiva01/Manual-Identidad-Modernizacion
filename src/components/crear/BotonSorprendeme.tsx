import { Dices } from "lucide-react";

// El dado de "Sorprendeme": está arriba (combos) y en Resultado final
export function BotonSorprendeme({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-xl bg-texto px-4 py-2.5 text-sm font-bold text-superficie transition-all hover:-translate-y-px active:translate-y-0 active:scale-[0.98] cursor-pointer"
    >
      <Dices size={18} className="transition-transform duration-300 group-hover:rotate-12 group-active:rotate-180 motion-reduce:transform-none" />
      Sorprendeme
    </button>
  );
}
