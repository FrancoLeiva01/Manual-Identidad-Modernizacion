import type { CSSProperties, ReactNode } from "react";

// ─────────────────────────────────────────────────────────────────────────
// Miniaturas de esqueletos. Se dibujan con bloques (como los loaders) y se
// miden en "em": dentro de un <Marco>, 1em = 1% del ancho del marco.
// Clases (index.css): sk-b línea, sk-x texto fuerte, sk-s superficie,
// sk-a acento, sk-i imagen, sk-l borde, sk-d bloque invertido.
// ─────────────────────────────────────────────────────────────────────────

type Medida = number | string;
const em = (v: Medida) => (typeof v === "number" ? `${v}em` : v);

export function L({ w = "100%", h = 1, x = false, className = "" }: { w?: Medida; h?: Medida; x?: boolean; className?: string }) {
  return <div className={(x ? "sk-x " : "sk-b ") + "shrink-0 " + className} style={{ width: em(w), height: em(h) }} />;
}

export function A({ w = 9, h = 3, redondo = false, className = "" }: { w?: Medida; h?: Medida; redondo?: boolean; className?: string }) {
  return (
    <div
      className={"sk-a shrink-0 " + className}
      style={{ width: em(w), height: em(h), borderRadius: redondo ? "999em" : undefined }}
    />
  );
}

export function S({ className = "", style, children }: { className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={"sk-s " + className} style={style}>
      {children}
    </div>
  );
}

export function I({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <div className={"sk-i " + className} style={style} />;
}

function Logo({ grande = false }: { grande?: boolean }) {
  const t = grande ? 3.2 : 2.6;
  return (
    <div className="flex shrink-0 items-center gap-[0.8em]">
      <A w={t} h={t} redondo />
      <L w={grande ? 10 : 8} h={grande ? 1.6 : 1.3} x />
    </div>
  );
}

export function Parrafo({ lineas = 2, ancho = 100 }: { lineas?: number; ancho?: number }) {
  return (
    <div className="flex flex-col gap-[0.7em]">
      {Array.from({ length: lineas }, (_, i) => (
        <L key={i} w={`${i === lineas - 1 ? ancho * 0.65 : ancho}%`} />
      ))}
    </div>
  );
}

function Links({ n = 4, w = 5 }: { n?: number; w?: number }) {
  return (
    <div className="flex items-center gap-[2.4em]">
      {Array.from({ length: n }, (_, i) => (
        <L key={i} w={w} />
      ))}
    </div>
  );
}

export function Icono({ t = 3.4 }: { t?: number }) {
  return <div className="sk-a shrink-0 opacity-80" style={{ width: em(t), height: em(t), borderRadius: "0.8em" }} />;
}

const BARRAS = [40, 65, 50, 80, 55, 90, 70, 60, 85, 45, 75, 95];

// ═════════════════════════════ NAVBARS ═════════════════════════════

export function NavSimple() {
  return (
    <div className="sk-l flex h-[6em] items-center justify-between border-b px-[3em]">
      <Logo />
      <div className="flex items-center gap-[3em]">
        <Links />
        <A w={9} h={3} redondo />
      </div>
    </div>
  );
}

export function NavCentrada() {
  return (
    <div className="sk-l grid h-[6.5em] grid-cols-3 items-center border-b px-[3em]">
      <Links n={3} />
      <div className="flex justify-center">
        <Logo grande />
      </div>
      <div className="flex items-center justify-end gap-[2em]">
        <L w={5} />
        <A w={9} h={3} />
      </div>
    </div>
  );
}

export function NavInstitucional() {
  return (
    <div className="shrink-0">
      <div className="sk-d flex h-[2.4em] items-center justify-end gap-[2em] px-[3em]">
        <L w={7} h={0.7} />
        <L w={7} h={0.7} />
        <L w={5} h={0.7} />
      </div>
      <div className="flex h-[7em] items-center justify-between px-[3em]">
        <Logo grande />
        <div className="flex items-center gap-[3em]">
          <Links n={5} />
          <div className="sk-x" style={{ width: "10em", height: "3.2em", borderRadius: "0.6em" }} />
        </div>
      </div>
      <div className="h-[0.6em]" style={{ background: "linear-gradient(90deg, var(--sk-t0), var(--sk-a))" }} />
    </div>
  );
}

export function NavFlotante() {
  return (
    <div className="px-[3em] pt-[2em] pb-[1em]">
      <S className="flex h-[5.4em] items-center justify-between rounded-full! px-[2.4em] shadow-[0_0.6em_1.6em_-0.6em_rgb(0_0_0/0.25)]">
        <Logo />
        <Links n={4} />
        <A w={8} h={3} redondo />
      </S>
    </div>
  );
}

export function NavApp() {
  return (
    <div className="sk-l flex h-[6em] items-center justify-between gap-[3em] border-b px-[3em]">
      <L w={12} h={1.6} x />
      <S className="flex h-[3.2em] max-w-[34em] flex-1 items-center gap-[1em] px-[1.2em]">
        <div className="sk-b h-[1.4em] w-[1.4em] rounded-full!" />
        <L w="40%" h={0.9} />
      </S>
      <div className="flex items-center gap-[1.6em]">
        <div className="sk-b h-[2.4em] w-[2.4em] rounded-full!" />
        <div className="sk-b h-[2.4em] w-[2.4em] rounded-full!" />
        <A w={3.2} h={3.2} redondo />
      </div>
    </div>
  );
}

// ═════════════════════════════ SIDEBARS ═════════════════════════════

function ItemsSidebar({ n = 6, activo = 1 }: { n?: number; activo?: number }) {
  return (
    <div className="flex flex-col gap-[0.6em]">
      {Array.from({ length: n }, (_, i) =>
        i === activo ? (
          <div key={i} className="sk-a flex h-[3.2em] items-center gap-[1em] px-[1.2em]">
            <div className="h-[1.4em] w-[1.4em] rounded-[0.3em] bg-white/70" />
            <div className="h-[0.9em] w-[55%] rounded-[0.3em] bg-white/70" />
          </div>
        ) : (
          <div key={i} className="flex h-[3.2em] items-center gap-[1em] px-[1.2em]">
            <div className="sk-b h-[1.4em] w-[1.4em]" />
            <L w={`${45 + ((i * 17) % 30)}%`} h={0.9} />
          </div>
        ),
      )}
    </div>
  );
}

export function SbFijo() {
  return (
    <div className="sk-l flex h-full w-[19em] shrink-0 flex-col border-r p-[2em]">
      <Logo />
      <div className="mt-[3em]">
        <ItemsSidebar />
      </div>
      <div className="sk-l mt-auto flex items-center gap-[1em] border-t pt-[1.6em]">
        <div className="sk-x h-[3em] w-[3em] rounded-full!" />
        <div className="flex flex-1 flex-col gap-[0.5em]">
          <L w="80%" h={0.9} />
          <L w="50%" h={0.7} />
        </div>
      </div>
    </div>
  );
}

export function SbFlotante() {
  return (
    <div className="h-full w-[21em] shrink-0 p-[1.6em]">
      <S className="flex h-full flex-col rounded-[1.8em]! p-[1.8em] shadow-[0_0.6em_2em_-0.8em_rgb(0_0_0/0.3)]">
        <Logo />
        <div className="sk-l my-[1.6em] border-t" />
        <ItemsSidebar n={5} activo={0} />
        <S className="mt-auto flex flex-col gap-[0.6em] p-[1.2em]">
          <L w="70%" h={0.9} x />
          <L w="90%" h={0.7} />
        </S>
      </S>
    </div>
  );
}

export function SbIconos() {
  return (
    <div className="sk-l flex h-full w-[7.5em] shrink-0 flex-col items-center gap-[1.4em] border-r py-[2em]">
      <A w={3.4} h={3.4} redondo />
      <div className="mt-[1em] flex flex-col items-center gap-[1.2em]">
        {Array.from({ length: 6 }, (_, i) =>
          i === 2 ? <A key={i} w={3.6} h={3.6} /> : <div key={i} className="sk-b h-[2.4em] w-[2.4em]" />,
        )}
      </div>
      <div className="sk-x mt-auto h-[3em] w-[3em] rounded-full!" />
    </div>
  );
}

export function SbGrupos() {
  return (
    <div className="sk-d flex h-full w-[20em] shrink-0 flex-col p-[2em]">
      <Logo />
      {[3, 2, 3].map((n, g) => (
        <div key={g} className="mt-[2.2em]">
          <div className="mb-[0.8em] flex items-center justify-between px-[1.2em]">
            <L w={6} h={0.7} />
            <div className="sk-b h-[0.8em] w-[0.8em]" />
          </div>
          <ItemsSidebar n={n} activo={g === 0 ? 0 : -1} />
        </div>
      ))}
    </div>
  );
}

// Vidrio esmerilado sobre una foto, con un grupo desplegado en submenú
export function SbVidrio() {
  const linea = (w: string, op = 0.55) => (
    <div className="h-[0.9em] rounded-[0.3em] bg-white" style={{ width: w, opacity: op }} />
  );
  const item = (i: number, flecha = false) => (
    <div key={i} className="flex h-[3.2em] items-center gap-[1em] px-[1.2em]">
      <div className="h-[1.4em] w-[1.4em] rounded-[0.35em] border-[0.2em] border-white/50" />
      {linea(`${40 + ((i * 13) % 25)}%`)}
      {flecha && <div className="ml-auto h-[0.7em] w-[0.9em] rounded-[0.2em] bg-white/40" />}
    </div>
  );
  return (
    <div className="relative h-full w-[23em] shrink-0 p-[1.6em]">
      {/* La "foto" de fondo que se ve a través del vidrio */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--sk-a) 45%, var(--sk-t0)) 0%, color-mix(in srgb, var(--sk-t0) 85%, transparent) 55%, var(--sk-t0) 100%)",
        }}
      />
      <div className="relative flex h-full flex-col rounded-[1.8em] border-[0.15em] border-white/25 bg-white/10 p-[1.6em] shadow-[0_1em_3em_-1em_rgb(0_0_0/0.5)] backdrop-blur-md">
        <div className="flex items-center gap-[1em] px-[1.2em] pb-[1.4em]">
          <div className="h-[1.8em] w-[1.8em] rounded-full bg-white/80" />
          {linea("45%", 0.85)}
          <div className="ml-auto h-[1.4em] w-[1.6em] rounded-[0.3em] border-[0.2em] border-white/50" />
        </div>
        <div className="mb-[1em] border-t border-white/20" />
        {item(0)}
        {/* Grupo abierto con sus submenús */}
        <div className="flex h-[3.2em] items-center gap-[1em] rounded-[0.8em] bg-white/15 px-[1.2em]">
          <div className="h-[1.4em] w-[1.4em] rounded-[0.35em] border-[0.2em] border-white/80" />
          {linea("45%", 0.9)}
          <div className="ml-auto h-[0.7em] w-[0.9em] rounded-[0.2em] bg-white/70" />
        </div>
        {[0, 1, 2].map((s) => (
          <div key={s} className="flex h-[3em] items-center gap-[1em] pl-[2.4em]">
            <div className="sk-a h-[0.6em] w-[0.6em] rounded-full!" />
            {linea(`${35 + s * 8}%`, 0.45)}
          </div>
        ))}
        {item(3, true)}
        {item(4, true)}
        {item(5)}
        {item(6)}
        <div className="mt-auto">{item(7)}</div>
      </div>
    </div>
  );
}

// ═════════════════════════════ FOOTERS ═════════════════════════════

export function FtSimple() {
  return (
    <div className="sk-l flex h-[7em] items-center justify-between border-t px-[3em]">
      <Logo />
      <Links n={4} />
      <L w={14} h={0.8} />
    </div>
  );
}

function ColumnasFooter({ n = 3 }: { n?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, c) => (
        <div key={c} className="flex flex-col gap-[0.9em]">
          <L w="45%" h={1.1} x />
          {Array.from({ length: 4 }, (_, i) => (
            <L key={i} w={`${50 + ((i * 13 + c * 7) % 30)}%`} h={0.8} />
          ))}
        </div>
      ))}
    </>
  );
}

export function FtColumnas() {
  return (
    <div className="sk-l border-t px-[3em] pt-[3em] pb-[2em]">
      <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-[3em]">
        <div className="flex flex-col gap-[1.2em]">
          <Logo />
          <Parrafo lineas={2} ancho={85} />
        </div>
        <ColumnasFooter />
      </div>
      <div className="sk-l mt-[2.4em] flex justify-between border-t pt-[1.6em]">
        <L w={16} h={0.8} />
        <Links n={3} w={4} />
      </div>
    </div>
  );
}

export function FtInstitucional() {
  return (
    <div>
      <div className="h-[0.6em]" style={{ background: "linear-gradient(90deg, var(--sk-a), var(--sk-t0))" }} />
      <div className="sk-d px-[3em] pt-[3em] pb-[2em]">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-[3em]">
          <div className="flex flex-col gap-[1.2em]">
            <Logo grande />
            <Parrafo lineas={2} ancho={80} />
          </div>
          <ColumnasFooter />
        </div>
        <div className="mt-[2.4em] flex items-center justify-between border-t border-white/15 pt-[1.6em]">
          <L w={18} h={0.8} />
          <A w={3} h={3} redondo />
        </div>
      </div>
    </div>
  );
}

export function FtCta() {
  return (
    <div className="px-[3em] pt-[2em] pb-[1.6em]">
      <div className="sk-d flex items-center justify-between rounded-[1.6em] p-[3em]">
        <div className="flex w-[50%] flex-col gap-[1em]">
          <L w="90%" h={2.4} x />
          <L w="60%" h={1} />
        </div>
        <A w={14} h={4} redondo />
      </div>
      <div className="mt-[1.6em] flex items-center justify-between">
        <Logo />
        <Links n={4} w={4} />
        <L w={12} h={0.8} />
      </div>
    </div>
  );
}

// ═════════════════════════════ HOMES ═════════════════════════════

export function HomeHeroCentrado() {
  return (
    <div className="flex flex-col items-center px-[6em] pt-[4em] text-center">
      <S className="h-[2.2em] w-[16em] rounded-full!" />
      <L w="62%" h={4.4} x className="mt-[2em]" />
      <L w="44%" h={4.4} x className="mt-[1em]" />
      <div className="mt-[2em] w-[50%]">
        <Parrafo lineas={2} />
      </div>
      <div className="mt-[2.4em] flex gap-[1.4em]">
        <A w={13} h={4} redondo />
        <S className="h-[4em] w-[13em] rounded-full!" />
      </div>
      <div className="mt-[4em] grid w-full grid-cols-3 gap-[2em]">
        {[0, 1, 2].map((i) => (
          <S key={i} className="flex flex-col items-start gap-[1em] p-[2em]">
            <Icono />
            <L w="60%" h={1.3} x />
            <Parrafo lineas={2} />
          </S>
        ))}
      </div>
    </div>
  );
}

export function HomeHeroDividido() {
  return (
    <div className="grid h-full grid-cols-2">
      <I className="h-full rounded-none!" />
      <div className="flex flex-col items-center justify-center gap-[1.4em] px-[6em]">
        <L w="95%" h={3.4} x />
        <L w="70%" h={3.4} x />
        <div className="my-[1em] w-full">
          <Parrafo lineas={2} />
        </div>
        <A w="100%" h={4.4} />
        <div className="sk-l h-[4.4em] w-full rounded-[0.6em] border-[0.2em]" />
      </div>
    </div>
  );
}

export function HomeDashboard() {
  return (
    <div className="flex flex-col gap-[2em] p-[3em]">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-[0.8em]">
          <L w={22} h={2.2} x />
          <L w={30} h={0.9} />
        </div>
        <A w={11} h={3.4} />
      </div>
      <div className="grid grid-cols-4 gap-[1.6em]">
        {[0, 1, 2, 3].map((i) => (
          <S key={i} className="flex flex-col gap-[1em] p-[1.8em]">
            <L w="55%" h={0.8} />
            <L w="40%" h={2.6} x />
            <A w={`${30 + i * 15}%`} h={0.6} />
          </S>
        ))}
      </div>
      <div className="grid grid-cols-[2fr_1fr] gap-[1.6em]">
        <S className="flex flex-col gap-[1.6em] p-[2em]">
          <L w={14} h={1.2} x />
          <div className="flex h-[16em] items-end gap-[1em]">
            {BARRAS.map((b, i) => (
              <div key={i} className={(i === 9 ? "sk-a" : "sk-b") + " w-full"} style={{ height: `${b}%` }} />
            ))}
          </div>
        </S>
        <S className="flex flex-col gap-[1.4em] p-[2em]">
          <L w={12} h={1.2} x />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-[1em]">
              <div className="sk-b h-[2.6em] w-[2.6em] rounded-full!" />
              <div className="flex flex-1 flex-col gap-[0.5em]">
                <L w="80%" h={0.8} />
                <L w="50%" h={0.7} />
              </div>
            </div>
          ))}
        </S>
      </div>
    </div>
  );
}

export function HomeBento() {
  return (
    <div className="grid h-full grid-cols-4 grid-rows-[1fr_1fr_0.9fr] gap-[1.4em] p-[2.4em]">
      <div className="sk-i col-span-2 row-span-2 flex flex-col justify-end gap-[1em] rounded-[2em]! p-[3em]">
        <L w="70%" h={3.4} x />
        <L w="45%" h={1.2} />
      </div>
      <div className="sk-a col-span-2 flex flex-col justify-center gap-[1em] rounded-[2em]! px-[3em]">
        <div className="h-[2.4em] w-[60%] rounded-[0.4em] bg-white/80" />
        <div className="h-[1em] w-[40%] rounded-[0.3em] bg-white/50" />
      </div>
      <S className="grid place-items-center rounded-[2em]!">
        <Icono t={6} />
      </S>
      <I className="rounded-[2em]!" />
      <I className="rounded-[2em]!" />
      <div className="sk-d col-span-3 flex items-center justify-between rounded-[2em] px-[4em]">
        <div className="flex w-[55%] flex-col gap-[1em]">
          <L w="90%" h={2.8} x />
          <L w="65%" h={1} />
        </div>
        <A w={12} h={3.8} redondo />
      </div>
    </div>
  );
}

// Imagen de borde a borde con el texto apoyado abajo a la izquierda
export function HomeFullBleed() {
  return (
    <div
      className="flex h-full flex-col justify-end gap-[1.2em] p-[5em]"
      style={{
        background:
          "linear-gradient(180deg, color-mix(in srgb, var(--sk-a) 45%, #0f172a) 0%, color-mix(in srgb, var(--sk-a) 15%, #0f172a) 55%, #0f172a 100%)",
      }}
    >
      <div className="h-[1em] w-[12em] rounded-[0.3em] bg-white/60" />
      <div className="h-[4.6em] w-[58%] rounded-[0.5em] bg-white/90" />
      <div className="h-[4.6em] w-[40%] rounded-[0.5em] bg-white/90" />
      <div className="h-[1em] w-[46%] rounded-[0.3em] bg-white/50" />
      <A w={14} h={4.2} redondo className="mt-[0.8em]" />
    </div>
  );
}

// Fotos de distinto tamaño repartidas sin simetría y el título al medio
export function HomeAsimetrico() {
  return (
    <div className="relative h-full">
      <I className="absolute top-[3em] left-[2em] h-[22em] w-[25em] rounded-none!" />
      <I className="absolute top-[9em] right-[2em] h-[30em] w-[29em] rounded-none!" />
      <I className="absolute bottom-0 left-[12em] h-[13em] w-[23em] rounded-none!" />
      <div className="absolute inset-x-0 top-[24em] flex flex-col items-center gap-[1em]">
        <L w={34} h={3} x />
        <L w={17} h={2.4} />
        <L w={52} h={3} x />
        <L w={28} h={3} x />
        <A w={8} h={0.8} className="mt-[1.4em]" />
      </div>
    </div>
  );
}

const COLUMNAS_MASONRY = [
  [13, 21, 15],
  [20, 12, 18],
  [11, 23, 14],
];

function Masonry() {
  return (
    <div className="grid grid-cols-3 gap-[1.6em]">
      {COLUMNAS_MASONRY.map((alturas, c) => (
        <div key={c} className="flex flex-col gap-[1.6em]">
          {alturas.map((h, i) => (
            <I key={i} style={{ height: `${h}em` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function HomeMasonry() {
  return (
    <div className="flex flex-col gap-[2.4em] px-[4em] pt-[3.4em]">
      <div className="flex flex-col gap-[1.2em]">
        <L w={26} h={3.4} x />
        <L w={36} h={1} />
        <S className="mt-[0.6em] flex h-[4.2em] w-[52em] items-center justify-between rounded-full! px-[1.8em]">
          <L w={16} h={1} />
          <A w={2.4} h={2.4} redondo />
        </S>
      </div>
      <Masonry />
    </div>
  );
}

export function HomePortal() {
  return (
    <div>
      <div className="sk-d flex flex-col items-center gap-[1.4em] px-[6em] pt-[4em] pb-[4em]">
        <L w="50%" h={3.6} x />
        <L w="34%" h={1} />
        <div
          className="mt-[1em] flex h-[4.6em] w-[62%] items-center justify-between rounded-[1em] px-[1.6em]"
          style={{ background: "var(--sk-t0)" }}
        >
          <div className="h-[1em] w-[40%] rounded-[0.3em] bg-current opacity-20" style={{ color: "var(--sk-f0)" }} />
          <A w={9} h={3} />
        </div>
      </div>
      <div className="grid grid-cols-6 gap-[1.6em] px-[4em] pt-[3em]">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <S key={i} className="flex flex-col items-center gap-[1em] px-[1em] py-[2em]">
            <Icono t={4} />
            <L w="70%" h={0.9} x />
            <L w="50%" h={0.7} />
          </S>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-[1.6em] px-[4em] pt-[2.4em]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-[1.2em]">
            <I className="h-[7em] w-[9em] shrink-0" />
            <div className="flex flex-1 flex-col gap-[0.6em]">
              <L w="90%" h={1} x />
              <Parrafo lineas={2} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomeEditorial() {
  return (
    <div className="flex flex-col gap-[2.4em] p-[3em]">
      <div className="grid grid-cols-[2fr_1fr] gap-[2.4em]">
        <div className="flex flex-col gap-[1.2em]">
          <I className="h-[22em]" />
          <A w={10} h={0.9} />
          <L w="85%" h={3} x />
          <Parrafo lineas={2} />
        </div>
        <div className="flex flex-col gap-[1.6em]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="sk-l flex gap-[1.2em] border-b pb-[1.6em] last:border-0">
              <I className="h-[6em] w-[7em] shrink-0" />
              <div className="flex flex-1 flex-col gap-[0.6em]">
                <L w={6} h={0.7} />
                <L w="95%" h={1.1} x />
                <L w="70%" h={1.1} x />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-[2em]">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col gap-[0.8em]">
            <I className="h-[9em]" />
            <L w="90%" h={1} x />
            <L w="60%" h={0.8} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomeAccesos() {
  return (
    <div className="flex flex-col gap-[2.4em] p-[3em]">
      <div className="flex flex-col gap-[0.8em]">
        <L w={10} h={0.9} />
        <L w={30} h={2.6} x />
      </div>
      <div className="grid grid-cols-[2fr_1fr] gap-[2em]">
        <div className="grid grid-cols-4 gap-[1.4em]">
          {Array.from({ length: 8 }, (_, i) => (
            <S key={i} className="flex flex-col gap-[1.2em] p-[1.8em]">
              <Icono />
              <L w="75%" h={1} x />
              <L w="55%" h={0.7} />
            </S>
          ))}
        </div>
        <S className="flex flex-col gap-[1.4em] p-[2em]">
          <L w={10} h={1.2} x />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex gap-[1em]">
              <A w={0.5} h={3.4} className={i === 0 ? "" : "opacity-30"} />
              <div className="flex flex-1 flex-col gap-[0.6em]">
                <L w="85%" h={0.9} />
                <L w="50%" h={0.7} />
              </div>
            </div>
          ))}
        </S>
      </div>
    </div>
  );
}

// ═════════════════════════════ PÁGINAS EXTRA ═════════════════════════════

export function PagListado() {
  return (
    <div className="flex flex-col gap-[2em] p-[3em]">
      <div className="flex items-end justify-between">
        <L w={20} h={2.2} x />
        <A w={12} h={3.4} />
      </div>
      <div className="flex gap-[1.2em]">
        <S className="h-[3.4em] flex-1" />
        <S className="h-[3.4em] w-[14em]" />
        <S className="h-[3.4em] w-[14em]" />
      </div>
      <S className="overflow-hidden rounded-[1em]! p-0">
        <div className="sk-l grid grid-cols-[2fr_1fr_1fr_1fr_0.6fr] gap-[2em] border-b px-[2em] py-[1.4em]">
          {[0, 1, 2, 3, 4].map((i) => (
            <L key={i} w="50%" h={0.8} x />
          ))}
        </div>
        {Array.from({ length: 7 }, (_, r) => (
          <div
            key={r}
            className="sk-l grid grid-cols-[2fr_1fr_1fr_1fr_0.6fr] items-center gap-[2em] border-b px-[2em] py-[1.3em] last:border-0"
          >
            <L w={`${55 + ((r * 11) % 35)}%`} h={0.9} />
            <L w="60%" h={0.9} />
            <L w="45%" h={0.9} />
            <A w="60%" h={1.6} redondo className={r % 3 ? "opacity-40" : ""} />
            <L w="40%" h={0.9} />
          </div>
        ))}
      </S>
    </div>
  );
}

export function PagDetalle() {
  return (
    <div className="flex flex-col gap-[2em] p-[3em]">
      <L w={22} h={0.8} />
      <div className="grid grid-cols-[2fr_1fr] gap-[2.4em]">
        <div className="flex flex-col gap-[1.4em]">
          <L w="70%" h={3} x />
          <I className="h-[20em]" />
          <Parrafo lineas={4} />
        </div>
        <S className="flex flex-col gap-[1.4em] self-start p-[2em]">
          <L w="60%" h={1.3} x />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="sk-l flex justify-between border-b pb-[1em]">
              <L w="35%" h={0.8} />
              <L w="40%" h={0.8} x />
            </div>
          ))}
          <A w="100%" h={3.6} />
        </S>
      </div>
    </div>
  );
}

export function PagFormulario() {
  return (
    <div className="flex justify-center p-[3em]">
      <S className="flex w-[62%] flex-col gap-[1.8em] p-[3em]">
        <L w="45%" h={2} x />
        <div className="flex items-center gap-[1em]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-1 items-center gap-[1em]">
              {i === 0 ? <A w={2.6} h={2.6} redondo /> : <div className="sk-b h-[2.6em] w-[2.6em] rounded-full!" />}
              <div className={(i === 0 ? "sk-a" : "sk-b") + " h-[0.4em] flex-1"} />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-[1.6em]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-[0.7em]">
              <L w="40%" h={0.8} x />
              <div className="sk-l h-[3.4em] rounded-[0.6em] border-[0.15em]" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-[0.7em]">
          <L w="25%" h={0.8} x />
          <div className="sk-l h-[8em] rounded-[0.6em] border-[0.15em]" />
        </div>
        <div className="flex justify-end gap-[1.2em]">
          <S className="h-[3.6em] w-[11em]" />
          <A w={13} h={3.6} />
        </div>
      </S>
    </div>
  );
}

export function PagContacto() {
  return (
    <div className="grid grid-cols-2 gap-[4em] p-[4em]">
      <div className="flex flex-col gap-[1.6em]">
        <L w="70%" h={3.2} x />
        <Parrafo lineas={2} />
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-[1.2em]">
            <Icono t={3} />
            <div className="flex flex-1 flex-col gap-[0.5em]">
              <L w="40%" h={0.9} x />
              <L w="65%" h={0.8} />
            </div>
          </div>
        ))}
        <I className="mt-[0.6em] h-[12em]" />
      </div>
      <S className="flex flex-col gap-[1.4em] p-[2.4em]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-[0.6em]">
            <L w="30%" h={0.8} x />
            <div className="sk-l h-[3.2em] rounded-[0.6em] border-[0.15em]" />
          </div>
        ))}
        <div className="sk-l h-[9em] rounded-[0.6em] border-[0.15em]" />
        <A w="100%" h={3.8} />
      </S>
    </div>
  );
}

export function PagNosotros() {
  return (
    <div className="flex flex-col items-center gap-[2em] px-[5em] pt-[4em]">
      <L w="45%" h={3.6} x />
      <div className="w-[55%]">
        <Parrafo lineas={2} />
      </div>
      <I className="h-[16em] w-full" />
      <div className="grid w-full grid-cols-4 gap-[2em]">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center gap-[0.8em]">
            <div className="sk-i h-[8em] w-[8em] rounded-full!" />
            <L w="60%" h={1} x />
            <L w="40%" h={0.8} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PagGaleria() {
  return (
    <div className="flex flex-col gap-[2em] p-[3em]">
      <div className="flex items-center justify-between">
        <L w={18} h={2.2} x />
        <div className="flex gap-[0.8em]">
          <A w={7} h={2.6} redondo />
          {[0, 1, 2].map((i) => (
            <S key={i} className="h-[2.6em] w-[7em] rounded-full!" />
          ))}
        </div>
      </div>
      <Masonry />
    </div>
  );
}

export function PagLogin() {
  return (
    <div className="grid h-full grid-cols-2">
      <I className="m-[2em] rounded-[1.6em]!" />
      <div className="flex flex-col justify-center gap-[1.6em] px-[7em]">
        <A w={4} h={4} redondo />
        <L w="70%" h={2.4} x />
        <L w="85%" h={0.9} />
        {[0, 1].map((i) => (
          <div key={i} className="flex flex-col gap-[0.6em]">
            <L w="30%" h={0.8} x />
            <div className="sk-l h-[3.6em] rounded-[0.6em] border-[0.15em]" />
          </div>
        ))}
        <A w="100%" h={4} />
        <L w="50%" h={0.8} className="self-center" />
      </div>
    </div>
  );
}

export function PagFaq() {
  return (
    <div className="flex flex-col items-center gap-[1.4em] px-[10em] pt-[4em]">
      <L w="40%" h={3} x />
      <L w="55%" h={1} className="mb-[1em]" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <S key={i} className="flex w-full flex-col gap-[1em] px-[2em] py-[1.6em]">
          <div className="flex items-center justify-between">
            <L w={`${45 + ((i * 9) % 30)}%`} h={1.1} x />
            {i === 0 ? <A w={1.6} h={1.6} redondo /> : <div className="sk-b h-[1.6em] w-[1.6em] rounded-full!" />}
          </div>
          {i === 0 && <Parrafo lineas={2} />}
        </S>
      ))}
    </div>
  );
}

export function PagNoticias() {
  return (
    <div className="flex flex-col gap-[2.4em] p-[3em]">
      <div className="grid grid-cols-2 items-center gap-[3em]">
        <I className="h-[18em]" />
        <div className="flex flex-col gap-[1.2em]">
          <A w={9} h={2} redondo />
          <L w="90%" h={2.6} x />
          <L w="65%" h={2.6} x />
          <Parrafo lineas={3} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[2em]">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex flex-col gap-[0.8em]">
            <I className="h-[10em]" />
            <L w={6} h={0.7} />
            <L w="90%" h={1.1} x />
          </div>
        ))}
      </div>
    </div>
  );
}

// Contenido genérico para cuando se muestra solo una parte (navbar, footer…)
export function Relleno() {
  return (
    <div className="flex flex-col gap-[2em] p-[3em] opacity-40">
      <L w="40%" h={2.6} x />
      <Parrafo lineas={2} ancho={70} />
      <div className="grid grid-cols-3 gap-[2em]">
        {[0, 1, 2].map((i) => (
          <S key={i} className="h-[12em]" />
        ))}
      </div>
    </div>
  );
}
