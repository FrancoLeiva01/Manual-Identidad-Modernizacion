import {
  Bell,
  Calendar,
  Camera,
  Heart,
  Home,
  Lock,
  Mail,
  MapPin,
  Search,
  Settings,
  Star,
  Sun,
  User,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────
// Mini vistas de cada página recomendada en /recursos: no son capturas,
// son dibujitos de lo que hace cada una. Se buscan por el nombre exacto de
// la herramienta (src/content/recursos.ts). Si una no tiene, la card se
// muestra sin vista.
// ─────────────────────────────────────────────────────────────────────────

export function Coolors() {
  const colores = ["#264653", "#2A9D8F", "#E9C46A", "#F4A261", "#E76F51"];
  return (
    <div className="flex h-full">
      {colores.map((c, i) => (
        <div
          key={c}
          style={{ backgroundColor: c }}
          className="group/c flex flex-1 flex-col items-center justify-end gap-1 pb-2 transition-[flex-grow] duration-300 hover:grow-[1.8]"
        >
          {i === 2 && <Lock size={12} className="text-black/60" />}
          <span className={"font-mono text-[9px] font-bold " + (i === 2 || i === 3 ? "text-black/70" : "text-white/85")}>
            {c.slice(1)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function UIColors() {
  const escala = [
    ["50", "#EFF6FF"],
    ["100", "#DBEAFE"],
    ["200", "#BFDBFE"],
    ["300", "#93C5FD"],
    ["400", "#60A5FA"],
    ["500", "#3B82F6"],
    ["600", "#2563EB"],
    ["700", "#1D4ED8"],
    ["800", "#1E40AF"],
    ["900", "#1E3A8A"],
    ["950", "#172554"],
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2 bg-white px-3 dark:bg-slate-900">
      <span className="font-mono text-[10px] font-bold text-slate-500">--color-marca</span>
      <div className="flex overflow-hidden rounded-md">
        {escala.map(([n, c]) => (
          <span key={n} className="h-9 flex-1" style={{ backgroundColor: c }} />
        ))}
      </div>
      <div className="flex">
        {escala.map(([n]) => (
          <span key={n} className="flex-1 text-center font-mono text-[8px] text-slate-500">
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export function GoogleFonts() {
  const muestras = [
    { nombre: "Serif", clase: "font-serif" },
    { nombre: "Sans", clase: "font-sans font-bold" },
    { nombre: "Mono", clase: "font-mono" },
  ];
  return (
    <div className="grid h-full grid-cols-3 divide-x divide-slate-200 bg-white dark:divide-white/10 dark:bg-slate-900">
      {muestras.map((m) => (
        <div key={m.nombre} className="flex flex-col items-center justify-center gap-1">
          <span className={"text-4xl text-slate-900 dark:text-white " + m.clase}>Aa</span>
          <span className="text-[10px] font-semibold text-slate-500">{m.nombre}</span>
        </div>
      ))}
    </div>
  );
}

export function Fontshare() {
  return (
    <div className="flex h-full flex-col justify-center gap-1 bg-[#111] px-4 text-white">
      <span className="text-3xl leading-none font-black tracking-tight">Satoshi</span>
      <span className="font-serif text-3xl leading-none italic text-[#FE5B23]">Gambetta</span>
      <span className="mt-1 text-[10px] tracking-[0.25em] text-white/50 uppercase">Gratis · uso comercial</span>
    </div>
  );
}

export function Lucide() {
  const iconos = [Home, Search, Heart, Star, Camera, Bell, Calendar, MapPin, Mail, Settings, User, Sun];
  return (
    <div className="grid h-full grid-cols-6 place-items-center bg-white px-2 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      {iconos.map((Ic, i) => (
        <Ic key={i} size={20} strokeWidth={1.75} className={i === 2 ? "text-[#F56565]" : ""} />
      ))}
    </div>
  );
}

// Ilustración plana simple: persona con laptop y planta
function Ilustracion({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full">
      <ellipse cx="80" cy="92" rx="60" ry="5" fill="#000" opacity="0.08" />
      <path d="M28 90 C 24 70, 30 60, 36 52 C 38 66, 36 78, 32 90 Z" fill={color} opacity="0.55" />
      <path d="M34 90 C 40 72, 46 66, 52 62 C 48 74, 42 84, 38 90 Z" fill={color} opacity="0.8" />
      <rect x="26" y="86" width="16" height="6" rx="2" fill="#334155" />
      <circle cx="92" cy="30" r="10" fill="#F2C9A8" />
      <path d="M82 28 a10 10 0 0 1 20 -2 c-6 -2 -12 -1 -20 2 z" fill="#1E293B" />
      <path d="M76 88 v-30 a16 16 0 0 1 32 0 v30 z" fill={color} />
      <rect x="64" y="66" width="40" height="22" rx="3" fill="#CBD5E1" />
      <rect x="58" y="86" width="52" height="4" rx="2" fill="#94A3B8" />
      <circle cx="84" cy="77" r="3" fill="#fff" />
      <circle cx="128" cy="24" r="6" fill={color} opacity="0.35" />
      <circle cx="140" cy="40" r="3" fill={color} opacity="0.6" />
    </svg>
  );
}

export function UnDraw() {
  const colores = ["#6C63FF", "#F97316", "#0891B2", "#16A34A"];
  return (
    <div className="relative h-full bg-white px-4 py-2 dark:bg-slate-100">
      <Ilustracion color="#F97316" />
      <div className="absolute top-2 right-2 flex gap-1 rounded-full bg-white p-1 shadow">
        {colores.map((c) => (
          <span
            key={c}
            className={"h-3 w-3 rounded-full " + (c === "#F97316" ? "ring-2 ring-slate-800 ring-offset-1" : "")}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  );
}

export function Storyset() {
  const estilos = ["Rafiki", "Bro", "Amico", "Pana", "Cuate"];
  return (
    <div className="flex h-full flex-col bg-[#F1FBF6] dark:bg-slate-100">
      <div className="flex gap-1 px-2 pt-2">
        {estilos.map((e, i) => (
          <span
            key={e}
            className={
              "rounded-full px-2 py-0.5 text-[9px] font-bold " +
              (i === 0 ? "bg-[#19C18C] text-white" : "bg-white text-slate-500")
            }
          >
            {e}
          </span>
        ))}
      </div>
      <div className="min-h-0 flex-1 px-6">
        <Ilustracion color="#19C18C" />
      </div>
    </div>
  );
}

export function Haikei() {
  return (
    <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="h-full w-full bg-[#FFF4EC]">
      <path d="M0 50 C 60 30, 120 70, 180 48 S 270 30, 300 44 V120 H0Z" fill="#FDBA8C" />
      <path d="M0 70 C 50 56, 110 90, 170 70 S 260 54, 300 68 V120 H0Z" fill="#FB923C" />
      <path d="M0 92 C 70 78, 120 108, 190 92 S 270 80, 300 90 V120 H0Z" fill="#EA580C" />
    </svg>
  );
}

export function Fffuel() {
  // Ruido SVG encima de un degradé: lo típico que sale de fffuel
  const ruido =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";
  return (
    <div
      className="relative h-full"
      style={{ background: "radial-gradient(circle at 25% 30%, #FDE68A, transparent 55%), radial-gradient(circle at 80% 70%, #F472B6, transparent 50%), #0EA5E9" }}
    >
      <div className="absolute inset-0 mix-blend-overlay" style={{ backgroundImage: ruido }} />
    </div>
  );
}

export function Uiverse() {
  return (
    <div className="flex h-full items-center justify-center gap-4 bg-[#212121]">
      <span className="rounded-lg border-b-4 border-[#B45309] bg-[#F59E0B] px-3 py-1.5 text-xs font-black text-[#451A03] transition-transform hover:translate-y-0.5">
        Botón
      </span>
      <span className="flex h-5 w-9 items-center rounded-full bg-[#22C55E] p-0.5">
        <span className="ml-auto h-4 w-4 rounded-full bg-white shadow" />
      </span>
      <span className="flex gap-1">
        {[0, 150, 300].map((d) => (
          <span key={d} className="h-2.5 w-2.5 rounded-full bg-white motion-safe:animate-bounce" style={{ animationDelay: `${d}ms` }} />
        ))}
      </span>
    </div>
  );
}

export function Shadcn() {
  return (
    <div className="flex h-full items-center justify-center bg-zinc-100 dark:bg-zinc-950">
      <div className="w-[78%] rounded-lg border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">Crear cuenta</p>
        <div className="mt-2 h-6 rounded-md border border-zinc-200 px-2 text-[10px] leading-6 text-zinc-400 dark:border-zinc-700">
          mail@ejemplo.com
        </div>
        <div className="mt-2 h-6 rounded-md bg-zinc-900 text-center text-[10px] leading-6 font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">
          Continuar
        </div>
      </div>
    </div>
  );
}

export function MagicUI() {
  return (
    <div className="flex h-full items-center justify-center bg-black">
      {/* Borde que gira + texto con brillo que corre */}
      <div className="relative overflow-hidden rounded-xl p-[2px]">
        <div
          className="anim-giro absolute -inset-[60%]"
          style={{ background: "conic-gradient(from 0deg, transparent 0 55%, #F97316 72%, #FDE68A 85%, transparent 95%)" }}
        />
        <div className="relative rounded-[11px] bg-black px-5 py-3">
          <span
            className="anim-brillo bg-clip-text text-lg font-black text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg, #a1a1aa 0%, #fff 25%, #a1a1aa 50%, #fff 75%, #a1a1aa 100%)" }}
          >
            Magic effects
          </span>
        </div>
      </div>
    </div>
  );
}

function Paisaje({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" className={"h-full w-full " + className}>
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FDBA74" />
          <stop offset="1" stopColor="#FDE68A" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" fill="url(#cielo)" />
      <circle cx="88" cy="26" r="9" fill="#FFF7ED" />
      <path d="M0 58 L30 30 L52 50 L74 24 L120 62 V80 H0Z" fill="#475569" />
      <path d="M0 68 L40 48 L70 64 L96 50 L120 66 V80 H0Z" fill="#1E293B" />
    </svg>
  );
}

export function Squoosh() {
  return (
    <div className="relative h-full">
      <Paisaje />
      {/* Mitad izquierda "pesada" y pixelada */}
      <div className="absolute inset-0 blur-[1.5px] saturate-150" style={{ clipPath: "inset(0 50% 0 0)" }}>
        <Paisaje />
      </div>
      <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white">
        <span className="absolute top-1/2 left-1/2 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[10px] font-black text-slate-700 shadow">
          ⇆
        </span>
      </div>
      <span className="absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] text-white">JPG 2,4 MB</span>
      <span className="absolute right-2 bottom-2 rounded bg-[#16A34A] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
        WebP 180 KB
      </span>
    </div>
  );
}

export function Unsplash() {
  return (
    <div className="grid h-full grid-cols-3 grid-rows-2 gap-1 bg-white p-1 dark:bg-slate-900">
      <div className="row-span-2 overflow-hidden rounded">
        <Paisaje />
      </div>
      <div className="overflow-hidden rounded" style={{ background: "linear-gradient(135deg, #0EA5E9, #164E63)" }} />
      <div className="overflow-hidden rounded" style={{ background: "linear-gradient(135deg, #A3E635, #166534)" }} />
      <div className="col-span-2 overflow-hidden rounded">
        <Paisaje className="hue-rotate-180" />
      </div>
    </div>
  );
}

export function LottieFiles() {
  return (
    <div className="grid h-full place-items-center bg-[#E9FBF7] dark:bg-[#0B2E2A]">
      <svg viewBox="0 0 48 48" className="h-16 w-16">
        <circle cx="24" cy="24" r="20" fill="#00DDB3" />
        <path
          d="M14 25 L21 32 L34 17"
          fill="none"
          stroke="#fff"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="anim-check"
        />
      </svg>
    </div>
  );
}
