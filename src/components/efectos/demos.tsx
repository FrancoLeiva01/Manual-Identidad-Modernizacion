import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Coffee, MousePointer2 } from "lucide-react";
import "./efectos.css";

// ─────────────────────────────────────────────────────────────────────────
// Demos de /efectos y del paso "Efectos" de Crear +. Van adentro de una caja
// .sk (1em = 1% del ancho) y usan los colores de la paleta (--sk-t, --sk-a).
// Los keyframes están en efectos.css y solo corren si la caja tiene la clase
// .ef-anda: sin ella, cada demo queda quieta en su estado final.
// ─────────────────────────────────────────────────────────────────────────

type Props = { anda: boolean };

function T({ children, t = 14, className = "" }: { children: ReactNode; t?: number; className?: string }) {
  return (
    <div className={"leading-tight font-black whitespace-nowrap " + className} style={{ fontSize: `${t}em` }}>
      {children}
    </div>
  );
}

const indice = (i: number) => ({ "--i": i }) as CSSProperties;

// Una caja por letra (o por palabra), con su número de orden en --i
function Partes({ de, className }: { de: string[]; className: string }) {
  return de.map((x, i) => (
    <span key={i} className={"inline-block " + className} style={indice(i)}>
      {x === " " ? "\u00a0" : x}
    </span>
  ));
}

// Avance de 0 a 1 en bucle, para las demos que cambian el texto con JS
function useAvance(anda: boolean, subida = 1500, pausa = 1700) {
  const [avance, setAvance] = useState(1);
  useEffect(() => {
    if (!anda) return;
    const inicio = performance.now();
    const id = setInterval(() => {
      setAvance(Math.min(1, ((performance.now() - inicio) % (subida + pausa)) / subida));
    }, 60);
    return () => clearInterval(id);
  }, [anda, subida, pausa]);
  return anda ? avance : 1;
}

// ═════════════════════════════ TEXTO ═════════════════════════════

export function Typewriter() {
  return (
    <T t={12} className="font-mono">
      <span className="ef-maquina">Hola, vecino</span>
    </T>
  );
}

export function MaskRise() {
  return (
    <T t={18} className="overflow-hidden">
      <span className="ef-sube inline-block">Creá</span>
    </T>
  );
}

const SIMBOLOS = "#%&$0579BXK";
export function Scramble({ anda }: Props) {
  const avance = useAvance(anda);
  const texto = "TRÁMITE";
  const listas = Math.floor(avance * texto.length);
  // El símbolo depende del avance: cambia en cada paso sin usar azar en el render
  const paso = Math.floor(avance * 25);
  return (
    <T className="font-mono">
      {[...texto].map((l, i) => (
        <span key={i} className={i < listas ? "" : "opacity-50"}>
          {i < listas ? l : SIMBOLOS[(paso * 7 + i * 5) % SIMBOLOS.length]}
        </span>
      ))}
    </T>
  );
}

export function GradientFlow() {
  return (
    <T t={18}>
      <span className="ef-degrade">Vibrante</span>
    </T>
  );
}

export function WordStagger() {
  return (
    <T t={11} className="flex gap-[0.3em]">
      <Partes de={["Tu", "turno", "ya", "está"]} className="ef-palabra" />
    </T>
  );
}

export function BlurIn() {
  return (
    <T t={18}>
      <span className="ef-blur inline-block">Enfoque</span>
    </T>
  );
}

export function LetterBounce() {
  return (
    <T t={18} className="ef-colores">
      <Partes de={[..."Rebota"]} className="ef-rebote" />
    </T>
  );
}

export function Marker() {
  return (
    <T t={16} className="relative px-[0.2em]">
      <span className="ef-marcador absolute inset-x-0 top-[38%] bottom-[4%] rounded-[0.1em]" />
      <span className="relative">Resalta</span>
    </T>
  );
}

export function CountUp({ anda }: Props) {
  const avance = useAvance(anda);
  const n = Math.round(5000 * (1 - (1 - avance) ** 3));
  return (
    <div className="flex flex-col items-center">
      <T t={18} className="tabular-nums">
        {n.toLocaleString("es-AR", { useGrouping: "always" })}
      </T>
      <T t={6} className="font-bold opacity-60">
        turnos dados
      </T>
    </div>
  );
}

export function RotatingWord() {
  return (
    <T t={12} className="flex gap-[0.3em] leading-[1.6]!">
      <span>Hacelo</span>
      <span className="h-[1.6em] overflow-hidden" style={{ color: "var(--sk-a)" }}>
        <span className="ef-rota flex flex-col">
          {["rápido", "fácil", "online", "rápido"].map((p, i) => (
            <span key={i}>{p}</span>
          ))}
        </span>
      </span>
    </T>
  );
}

export function Tracking() {
  return (
    <div className="flex flex-col items-center gap-[4em]">
      <T t={13} className="ef-separa font-mono">
        CIUDAD
      </T>
      <div className="ef-linea h-[1.2em] w-[50em]" style={{ background: "var(--sk-a)" }} />
    </div>
  );
}

export function OutlineFill() {
  return (
    <T t={17} className="relative">
      <span className="ef-contorno">Contorno</span>
      <span className="ef-relleno absolute inset-0">Contorno</span>
    </T>
  );
}

export function Glitch() {
  return (
    <T t={18} className="relative font-mono">
      <span className="ef-glitch ef-glitch-a absolute inset-0">GLITCH</span>
      <span className="ef-glitch ef-glitch-b absolute inset-0">GLITCH</span>
      <span className="relative">GLITCH</span>
    </T>
  );
}

export function Wave() {
  return (
    <T t={14}>
      <Partes de={[..."Texto en ola"]} className="ef-ola" />
    </T>
  );
}

export function LetterFlip() {
  return (
    <T t={18} className="font-mono">
      <Partes de={[..."SALIDA"]} className="ef-gira" />
    </T>
  );
}

export function Squiggle() {
  return (
    <div className="flex flex-col items-center">
      <T t={15}>Subrayado</T>
      <svg viewBox="0 0 120 12" className="w-[60em]" fill="none" stroke="var(--sk-a)" strokeWidth="4" strokeLinecap="round">
        <path className="ef-trazo" pathLength={100} d="M3 7 Q 12 -1 21 7 T 39 7 T 57 7 T 75 7 T 93 7 T 111 7" />
      </svg>
    </div>
  );
}

export function Extrude() {
  return (
    <T t={20} className="ef-volumen">
      FERIA
    </T>
  );
}

export function ZoomPunch() {
  return (
    <div className="relative grid place-items-center">
      <span className="ef-anillo absolute h-[46em] w-[46em] rounded-full border-[0.8em]" style={{ borderColor: "var(--sk-a)" }} />
      <T t={20}>
        <span className="ef-golpe inline-block" style={{ color: "var(--sk-a)" }}>
          ¡HOY!
        </span>
      </T>
    </div>
  );
}

export function Strike() {
  return (
    <div className="flex flex-col items-center">
      <T t={11} className="relative opacity-50">
        Tres filas
        <span className="ef-tacha absolute top-1/2 -left-[4%] h-[0.1em] w-[108%] bg-current" />
      </T>
      <T t={16}>
        <span className="ef-reemplazo inline-block" style={{ color: "var(--sk-a)" }}>
          Un clic
        </span>
      </T>
    </div>
  );
}

export function Split() {
  return (
    <T t={20} className="relative">
      <span className="ef-mitad-a inline-block">MITAD</span>
      <span className="ef-mitad-b absolute inset-0">MITAD</span>
    </T>
  );
}

// ═════════════════════════════ HOVER ═════════════════════════════

function Cursor({ className }: { className: string }) {
  return (
    <span className={"absolute z-10 block h-[9em] w-[9em] " + className}>
      <MousePointer2 size="100%" fill="#ffffff" stroke="#0f172a" strokeWidth={1.5} />
    </span>
  );
}

export function HoverReveal() {
  return (
    <div className="relative w-[76em]">
      {["Medialunas", "Budín", "Alfajores"].map((x, i) => (
        <div key={x} className="sk-l relative border-b px-[3em] py-[2em]">
          {i === 1 && <span className="ef-fila absolute inset-0" style={{ background: "var(--sk-t)" }} />}
          <T t={7} className={"relative " + (i === 1 ? "ef-fila-texto" : "opacity-60")}>
            {x}
          </T>
        </div>
      ))}
      <div className="ef-foto sk-a absolute top-[6em] right-[8em] grid h-[24em] w-[24em] place-items-center rounded-[3em]! text-white">
        <span className="block h-[12em] w-[12em]">
          <Coffee size="100%" />
        </span>
      </div>
      <Cursor className="ef-cursor-lista top-[17em] right-[20em]" />
    </div>
  );
}

export function Magnetico() {
  return (
    <div className="relative">
      <div className="ef-iman sk-a rounded-full! px-[8em] py-[5em] text-white">
        <T t={7}>Sacar turno</T>
      </div>
      <Cursor className="ef-cursor-iman top-[10em] left-[42em]" />
    </div>
  );
}

export function Tilt() {
  return (
    <div style={{ perspective: "70em" }}>
      <div
        className="ef-tilt flex h-[46em] w-[40em] flex-col items-center justify-between rounded-[3em] p-[4em] shadow-2xl"
        style={{ background: "var(--sk-t)", color: "var(--sk-f)" }}
      >
        <span className="sk-a grid h-[24em] w-[24em] place-items-center rounded-full! text-white">
          <span className="block h-[12em] w-[12em]">
            <Coffee size="100%" />
          </span>
        </span>
        <T t={6.5}>Cortado</T>
      </div>
    </div>
  );
}

export function Spotlight() {
  const cards = Array.from({ length: 6 }, (_, i) => i);
  const grilla = (className: string, style?: CSSProperties) => (
    <div className={"grid grid-cols-3 gap-[2.5em] " + className} style={style}>
      {cards.map((i) => (
        <div key={i} className="h-[20em] w-[24em] rounded-[2em]" style={{ background: i % 2 ? "var(--sk-t)" : "var(--sk-a)" }} />
      ))}
    </div>
  );
  return (
    <div className="relative">
      {grilla("opacity-20")}
      {grilla("ef-foco absolute inset-0")}
    </div>
  );
}

export function Underline() {
  return (
    <div className="flex flex-col items-start gap-[2em]">
      {["Trámites", "Agenda", "Contacto"].map((x, i) => (
        <T key={x} t={9} className="relative">
          {x}
          <span
            className="ef-subraya absolute bottom-0 left-0 h-[0.09em] w-full"
            style={{ ...indice(i), background: "var(--sk-a)" }}
          />
        </T>
      ))}
    </div>
  );
}
