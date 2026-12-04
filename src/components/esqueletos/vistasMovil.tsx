import type { CSSProperties } from "react";
import { A, I, L, Parrafo, S } from "./vistas";

// ─────────────────────────────────────────────────────────────────────────
// Esqueletos para celular. Se dibujan para un ancho de 100em (el ancho del
// teléfono) dentro de <MarcoMovil>, o solos en una tira (los menús).
// ─────────────────────────────────────────────────────────────────────────

const ITEMS = [0, 1, 2, 3, 4];

// Ícono + etiqueta de un ítem del menú inferior
function ItemMv({ activo = false, etiqueta = true, claro = false }: { activo?: boolean; etiqueta?: boolean; claro?: boolean }) {
  const blanco = (o: number): CSSProperties => ({ background: "#fff", opacity: o });
  return (
    <div className="flex flex-col items-center gap-[1.4em]">
      {claro ? (
        <div className="h-[4.6em] w-[4.6em] rounded-[1.4em]" style={blanco(activo ? 1 : 0.6)} />
      ) : activo ? (
        <A w={4.6} h={4.6} className="rounded-[1.4em]!" />
      ) : (
        <div className="sk-b h-[4.6em] w-[4.6em] rounded-[1.4em]!" />
      )}
      {etiqueta &&
        (claro ? (
          <div className="h-[1.4em] w-[9em] rounded-[0.4em]" style={blanco(activo ? 0.95 : 0.55)} />
        ) : activo ? (
          <A w={9} h={1.4} />
        ) : (
          <L w={8} h={1.4} />
        ))}
    </div>
  );
}

// ═════════════════════════════ MENÚS INFERIORES ═════════════════════════════

export function MvMinimal() {
  return (
    <div className="px-[4em] pt-[2em] pb-[3em]">
      <S className="flex items-start justify-around rounded-[5em]! py-[3.4em] shadow-[0_1em_3em_-1em_rgb(0_0_0/0.25)]">
        {ITEMS.map((i) => (
          <div key={i} className="flex flex-col items-center gap-[1.2em]">
            <ItemMv activo={i === 1} />
            <div className={(i === 1 ? "sk-a" : "") + " h-[1.2em] w-[1.2em] rounded-full"} />
          </div>
        ))}
      </S>
    </div>
  );
}

export function MvLinea() {
  return (
    <div className="sk-l flex items-start justify-around border-t pt-[3.4em] pb-[3em]">
      {ITEMS.map((i) => (
        <div key={i} className="flex flex-col items-center gap-[1.4em]">
          <ItemMv activo={i === 0} />
          <div className={(i === 0 ? "sk-a" : "") + " h-[0.8em] w-[11em] rounded-full"} />
        </div>
      ))}
    </div>
  );
}

export function MvVidrio() {
  return (
    <div className="px-[3em] pt-[2em] pb-[3em]">
      <div
        className="rounded-[6em] p-[0.6em]"
        style={{ background: "linear-gradient(120deg, color-mix(in srgb, var(--sk-a) 55%, transparent), color-mix(in srgb, var(--sk-t0) 12%, transparent))" }}
      >
        <div
          className="flex items-center justify-around rounded-[5.4em] px-[2em] py-[2em] backdrop-blur"
          style={{ background: "color-mix(in srgb, var(--sk-f0) 82%, transparent)" }}
        >
          {ITEMS.map((i) =>
            i === 0 ? (
              <div key={i} className="rounded-[3em] px-[3em] py-[2em] shadow-[0_0.8em_2em_-0.8em_rgb(0_0_0/0.35)]" style={{ background: "var(--sk-f0)" }}>
                <ItemMv activo />
              </div>
            ) : (
              <ItemMv key={i} />
            ),
          )}
        </div>
      </div>
    </div>
  );
}

export function MvExpandible() {
  return (
    <div className="sk-l flex items-center gap-[2em] border-t px-[4em] pt-[3em] pb-[3.4em]">
      <div
        className="flex h-[10em] w-[34em] shrink-0 items-center justify-center gap-[2em] rounded-[1.6em] border-b-[0.6em]"
        style={{ background: "color-mix(in srgb, var(--sk-a) 14%, transparent)", borderColor: "var(--sk-a)" }}
      >
        <A w={4.6} h={4.6} className="rounded-[1.4em]!" />
        <A w={10} h={1.8} />
      </div>
      <div className="flex flex-1 justify-around">
        {[0, 1, 2, 3].map((i) => (
          <ItemMv key={i} etiqueta={false} />
        ))}
      </div>
    </div>
  );
}

// Botón redondo flotando en el medio
function Mas({ fondo = "var(--sk-a)", trazo = "#fff" }: { fondo?: string; trazo?: string }) {
  return (
    <div
      className="relative grid h-[15em] w-[15em] place-items-center rounded-full shadow-[0_1em_2.4em_-0.6em_rgb(0_0_0/0.45)]"
      style={{ background: fondo }}
    >
      <div className="absolute h-[1em] w-[6em] rounded-full" style={{ background: trazo }} />
      <div className="absolute h-[6em] w-[1em] rounded-full" style={{ background: trazo }} />
    </div>
  );
}

export function MvFab() {
  return (
    <div className="relative px-[4em] pt-[7em] pb-[3em]">
      <S className="flex items-start justify-between rounded-[5em]! px-[5em] py-[3.4em] shadow-[0_1em_3em_-1em_rgb(0_0_0/0.25)]">
        <ItemMv activo />
        <ItemMv />
        <div className="w-[15em]" />
        <ItemMv />
        <ItemMv />
      </S>
      <div className="absolute top-[0.5em] left-1/2 -translate-x-1/2">
        <Mas />
      </div>
    </div>
  );
}

export function MvBold() {
  return (
    <div className="relative px-[3em] pt-[6em] pb-[3em]">
      <div
        className="flex items-center justify-between rounded-[5em] px-[2.4em] py-[2.4em] shadow-[0_1em_3em_-1em_rgb(0_0_0/0.4)]"
        style={{ background: "linear-gradient(90deg, var(--sk-t0), var(--sk-a))" }}
      >
        <div className="rounded-[3em] px-[3em] py-[2em]" style={{ background: "var(--sk-f0)" }}>
          <ItemMv activo />
        </div>
        <ItemMv claro />
        <div className="w-[15em]" />
        <ItemMv claro />
        <ItemMv claro />
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
        <Mas fondo="var(--sk-f0)" trazo="var(--sk-a)" />
      </div>
    </div>
  );
}

// La pestaña activa sube como una gota y la barra se curva debajo
export function MvMuesca() {
  return (
    <div className="relative px-[5em] pt-[7em] pb-[3em]">
      <div className="sk-d relative flex items-end justify-around rounded-[3.6em] px-[3em] pt-[4em] pb-[3.6em] shadow-[0_1.4em_3em_-1em_rgb(0_0_0/0.5)]">
        {ITEMS.map((i) =>
          i === 2 ? (
            <div key={i} className="flex w-[13em] justify-center">
              <A w={10} h={1.6} />
            </div>
          ) : (
            <div key={i} className="h-[4.2em] w-[4.2em] rounded-[1.2em] border-[0.5em] border-current opacity-50" style={{ color: "var(--sk-f0)" }} />
          ),
        )}
      </div>
      {/* La muesca: un círculo del color de la página que "muerde" la barra */}
      <div className="absolute top-[1.6em] left-1/2 h-[16em] w-[16em] -translate-x-1/2 rounded-full" style={{ background: "var(--sk-f0)" }} />
      <div className="absolute top-[2.6em] left-1/2 -translate-x-1/2">
        <div className="sk-a grid h-[14em] w-[14em] place-items-center rounded-full! shadow-[0_0_4em_0.5em_color-mix(in_srgb,var(--sk-a)_45%,transparent)]">
          <div className="h-[4.4em] w-[5em] rounded-[1.6em] border-[0.7em] border-white" />
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════ PANTALLAS ═════════════════════════════

function Encabezado({ accion = true }: { accion?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <L w={36} h={4.6} x />
      {accion && <div className="sk-b h-[7em] w-[7em] rounded-full!" />}
    </div>
  );
}

export function MovAccesos() {
  return (
    <div className="flex h-full flex-col gap-[5em] px-[7em] pt-[4em]">
      <Encabezado accion={false} />
      <div className="grid grid-cols-4 gap-[5em]">
        {Array.from({ length: 16 }, (_, i) =>
          i === 4 ? (
            <A key={i} w="100%" h="auto" className="aspect-square rounded-[4em]!" />
          ) : (
            <S key={i} className="aspect-square rounded-[4em]!" />
          ),
        )}
      </div>
      <div className="flex justify-center gap-[2em]">
        <A w={2.4} h={2.4} redondo />
        <div className="sk-b h-[2.4em] w-[2.4em] rounded-full!" />
      </div>
      <S className="mt-auto mb-[3em] grid grid-cols-4 gap-[5em] rounded-[6em]! p-[4em]">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="sk-b aspect-square rounded-[3.5em]!" />
        ))}
      </S>
    </div>
  );
}

export function MovBilletera() {
  return (
    <div className="flex h-full flex-col px-[7em] pt-[4em]">
      <Encabezado />
      <div className="mt-[6em] flex flex-col">
        {[0, 1, 2, 3].map((i) => (
          <S
            key={i}
            className={"flex items-center gap-[3em] rounded-[5em]! px-[5em] shadow-[0_-1em_2em_-1.6em_rgb(0_0_0/0.3)] " + (i === 2 ? "py-[8em]" : "py-[5em]")}
            style={{ marginTop: i ? "-2.4em" : 0, background: i === 2 ? "var(--sk-f0)" : undefined }}
          >
            {i === 2 ? <A w={7} h={7} redondo /> : <div className="sk-b h-[6em] w-[6em] rounded-full!" />}
            <div className="flex flex-1 flex-col gap-[1.6em]">
              <L w="70%" h={2.2} x />
              {i === 2 && <L w="45%" h={1.6} />}
            </div>
          </S>
        ))}
      </div>
      <div className="mt-auto mb-[6em] flex justify-between">
        <L w={22} h={1.6} />
        <L w={10} h={1.6} />
      </div>
    </div>
  );
}

export function MovFormulario() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-col gap-[4em] px-[7em] pt-[4em]">
        <div className="flex items-center justify-between">
          <L w={30} h={4.2} x />
          <A w={11} h={6} redondo />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-[1.6em]">
            <L w="30%" h={1.6} x />
            <div
              className={"h-[9em] rounded-[2.4em] border-[0.5em] " + (i === 2 ? "" : "sk-l")}
              style={i === 2 ? { borderColor: "var(--sk-a)" } : undefined}
            />
          </div>
        ))}
      </div>
      {/* Teclado */}
      <S className="mt-auto flex flex-col gap-[2.4em] rounded-none! px-[3em] pt-[4em] pb-[4em]">
        {[10, 9, 7].map((n, f) => (
          <div key={f} className="flex justify-center gap-[1.6em]">
            {Array.from({ length: n }, (_, k) => (
              <div key={k} className="sk-b h-[9em] w-[7.6em] rounded-[1.4em]!" />
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-[1.6em]">
          <div className="sk-b h-[9em] w-[18em] rounded-[1.4em]!" />
          <div className="sk-b h-[9em] w-[44em] rounded-[1.4em]!" />
          <A w={18} h={9} className="rounded-[1.4em]!" />
        </div>
      </S>
    </div>
  );
}

export function MovTarjeta() {
  return (
    <div className="flex h-full flex-col gap-[5em] px-[7em] pt-[4em]">
      <Encabezado />
      <S className="flex flex-col gap-[3em] rounded-[5em]! p-[4em]">
        <I className="h-[60em] rounded-[3.4em]!" />
        <L w="75%" h={3} x />
        <Parrafo lineas={2} />
        <A w={30} h={8} redondo />
      </S>
      <S className="rounded-[5em]! p-[4em]">
        <I className="h-[40em] rounded-[3.4em]!" />
      </S>
    </div>
  );
}

export function MovChat() {
  const burbuja = (lado: "izq" | "der", w: string, alto = 7) =>
    lado === "izq" ? (
      <S className="self-start rounded-[3.4em]! rounded-bl-[0.8em]!" style={{ width: w, height: `${alto}em` }} />
    ) : (
      <div className="sk-a self-end rounded-[3.4em]! rounded-br-[0.8em]!" style={{ width: w, height: `${alto}em` }} />
    );
  return (
    <div className="flex h-full flex-col">
      <div className="sk-l flex flex-col items-center gap-[1.6em] border-b pt-[2em] pb-[3em]">
        <div className="sk-i h-[11em] w-[11em] rounded-full!" />
        <L w={22} h={1.8} x />
      </div>
      <div className="flex flex-1 flex-col gap-[3em] px-[6em] pt-[5em]">
        {burbuja("izq", "62%")}
        {burbuja("izq", "44%")}
        {burbuja("der", "58%")}
        <I className="h-[34em] w-[58%] self-start rounded-[3.4em]!" />
        {burbuja("izq", "50%")}
        {burbuja("der", "66%", 11)}
      </div>
      <div className="flex items-center gap-[2.4em] px-[6em] pb-[4em]">
        <div className="sk-b h-[7em] w-[7em] rounded-full!" />
        <div className="sk-l h-[8em] flex-1 rounded-full border-[0.4em]" />
        <A w={8} h={8} redondo />
      </div>
    </div>
  );
}

export function MovFotos() {
  return (
    <div className="flex h-full flex-col gap-[4em] pt-[4em]">
      <div className="px-[7em]">
        <Encabezado />
      </div>
      <div className="grid grid-cols-3 gap-[1em]">
        {Array.from({ length: 18 }, (_, i) =>
          i === 7 ? (
            <div key={i} className="relative aspect-square p-[1.2em]" style={{ background: "var(--sk-t0)" }}>
              <I className="h-full rounded-none!" />
              <A w={6} h={6} redondo className="absolute right-[3em] bottom-[3em]" />
            </div>
          ) : (
            <I key={i} className="aspect-square rounded-none!" />
          ),
        )}
      </div>
    </div>
  );
}

export function MovMapa() {
  return (
    <div className="relative h-full overflow-hidden">
      {/* El mapa: calles cruzadas */}
      <S className="absolute inset-0 rounded-none!" />
      {[18, 46, 70].map((t) => (
        <div key={t} className="sk-b absolute right-0 left-0 h-[2.6em] rounded-none!" style={{ top: `${t}%` }} />
      ))}
      {[22, 64].map((l) => (
        <div key={l} className="sk-b absolute top-0 bottom-0 w-[2.6em] rounded-none!" style={{ left: `${l}%` }} />
      ))}
      <div className="sk-b absolute top-[30%] left-[-10%] h-[2.6em] w-[130%] -rotate-[28deg] rounded-none!" />
      <div className="absolute top-[34%] left-[44%] flex flex-col items-center">
        <A w={9} h={9} redondo className="border-[1.6em] border-white" />
      </div>
      <div className="sk-x absolute top-[22%] left-[70%] h-[5em] w-[5em] rounded-full!" />
      {/* Hoja flotante */}
      <div
        className="absolute inset-x-[3em] bottom-[3em] flex flex-col gap-[3.4em] rounded-[5em] p-[5em] shadow-[0_-1em_4em_-1em_rgb(0_0_0/0.35)]"
        style={{ background: "var(--sk-f0)" }}
      >
        <div className="sk-b mx-auto h-[1.2em] w-[14em] rounded-full!" />
        <L w="55%" h={3} x />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-[3em]">
            {i === 0 ? <A w={7} h={7} redondo /> : <div className="sk-b h-[7em] w-[7em] rounded-full!" />}
            <div className="flex flex-1 flex-col gap-[1.4em]">
              <L w="70%" h={1.8} x />
              <L w="45%" h={1.4} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MovReproductor() {
  return (
    <div className="flex h-full flex-col gap-[5em] px-[9em] pt-[8em]">
      <I className="aspect-square w-full rounded-[5em]! shadow-[0_2em_4em_-1.6em_rgb(0_0_0/0.4)]" />
      <div className="flex flex-col gap-[2em]">
        <L w="70%" h={3.6} x />
        <L w="45%" h={2} />
      </div>
      <div className="flex flex-col gap-[1.6em]">
        <div className="sk-b relative h-[1.2em] w-full rounded-full!">
          <div className="sk-a absolute inset-y-0 left-0 w-[38%] rounded-full!" />
        </div>
        <div className="flex justify-between">
          <L w={8} h={1.2} />
          <L w={8} h={1.2} />
        </div>
      </div>
      <div className="flex items-center justify-between px-[4em]">
        <div className="sk-b h-[7em] w-[7em] rounded-[1.6em]!" />
        <A w={18} h={18} redondo />
        <div className="sk-b h-[7em] w-[7em] rounded-[1.6em]!" />
      </div>
    </div>
  );
}

export function MovOnboarding() {
  return (
    <div className="flex h-full flex-col items-center px-[9em] pt-[34em]">
      <S className="grid h-[44em] w-[44em] place-items-center rounded-full!">
        <A w={13} h={13} className="rounded-[4em]!" />
      </S>
      <L w="72%" h={4.2} x className="mt-[12em]" />
      <div className="mt-[4em] flex w-[82%] flex-col items-center gap-[2em]">
        <L w="100%" h={1.8} />
        <L w="70%" h={1.8} />
      </div>
      <div className="mt-[8em] flex gap-[2em]">
        <A w={8} h={2.2} redondo />
        <div className="sk-b h-[2.2em] w-[2.2em] rounded-full!" />
        <div className="sk-b h-[2.2em] w-[2.2em] rounded-full!" />
      </div>
      <div className="sk-x mt-auto mb-[8em] h-[11em] w-full rounded-[3em]!" />
    </div>
  );
}

// Contenido genérico de un celular, para cuando se muestra solo el menú
export function RellenoMovil() {
  return (
    <div className="flex flex-col gap-[5em] px-[7em] pt-[4em] opacity-40">
      <L w={40} h={4.6} x />
      <S className="h-[40em] rounded-[4em]!" />
      <div className="grid grid-cols-2 gap-[4em]">
        <S className="h-[30em] rounded-[4em]!" />
        <S className="h-[30em] rounded-[4em]!" />
      </div>
    </div>
  );
}
