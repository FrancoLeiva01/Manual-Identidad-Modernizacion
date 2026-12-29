import { conceptoPaleta, paletas } from "./paletas";
import { funcionalidades, libPara, usoRecurso } from "./extras";
import { todosLosEfectos } from "./efectos";
import { seccionTaste } from "./taste";
import { seccionPersonalidad } from "./personalidades";
import { seccionContenido } from "./contenidoEditor";
import {
  buscarEsqueleto,
  footers,
  homes,
  navbars,
  navsMoviles,
  NINGUNO,
  sidebars,
  todasLasPaginas,
  type Esqueleto,
} from "./esqueletos";

// EL "CARRITO" DE CREAR +
// Lo que cada uno va eligiendo para su página y cómo se convierte en un
// prompt para la IA. Las opciones del stack se editan acá abajo.

export type Parte = "paleta" | "personalidad" | "home" | "navbar" | "sidebar" | "footer" | "menuMovil";

export interface RutaExtra {
  id: string;
  nombre: string;
  ruta: string;
  tipo: string | null;
  detalle: string;
}

export interface Pedido {
  nombre: string;
  descripcion: string;
  tipoSitio: "publico" | "interno";
  paleta: string | null;
  // id de src/content/personalidades.ts
  personalidad: string | null;
  home: string | null;
  navbar: string | null;
  sidebar: string | null;
  footer: string | null;
  menuMovil: string | null;
  ubicacionMenu: UbicacionMenu;
  rutas: RutaExtra[];
  framework: string;
  estilos: string;
  lenguaje: string;
  animaciones: string;
  modoOscuro: boolean;
  // Nombres de herramientas de /recursos (src/content/recursos.ts)
  recursos: string[];
  // ids de src/content/extras.ts
  funciones: string[];
  // ids de src/content/efectos.ts
  efectos: string[];
  // Sumar la taste skill al prompt (src/content/taste.ts)
  taste: boolean;
  // Texto libre: "también necesito…"
  extra: string;
  // Lo editado en "Resultado final" (claves en src/content/contenidoEditor.ts)
  textos: Record<string, string>;
  quitados: string[];
}

export interface Opcion {
  id: string;
  nombre: string;
  prompt: string;
}

export const frameworks: (Opcion & { router: string; iconos: string })[] = [
  { id: "react", nombre: "React + Vite", prompt: "React 19 con Vite", router: "react-router-dom", iconos: "lucide-react" },
  { id: "next", nombre: "Next.js", prompt: "Next.js con App Router", router: "el App Router de Next (una carpeta por ruta)", iconos: "lucide-react" },
  { id: "astro", nombre: "Astro", prompt: "Astro (componentes .astro, islas de React solo si hace falta)", router: "las rutas por archivo de src/pages", iconos: "lucide (SVG)" },
  { id: "vue", nombre: "Vue 3 + Vite", prompt: "Vue 3 con Vite y <script setup>", router: "vue-router", iconos: "lucide-vue-next" },
  { id: "angular", nombre: "Angular", prompt: "Angular 20 con componentes standalone, signals y @if/@for", router: "el Router de Angular", iconos: "lucide-angular" },
  { id: "html", nombre: "HTML + JS", prompt: "HTML, CSS y JavaScript sin framework (un .html por página)", router: "un archivo .html por ruta, con la navegación compartida", iconos: "lucide (SVG)" },
];

export const estilos: Opcion[] = [
  { id: "tailwind", nombre: "Tailwind v4", prompt: "Tailwind CSS v4: los colores como variables en :root y mapeados con @theme inline (bg-fondo, text-texto, bg-acento)" },
  { id: "css", nombre: "CSS plano", prompt: "CSS plano con variables CSS en :root para colores, radios y espacios" },
  { id: "modules", nombre: "CSS Modules", prompt: "CSS Modules (un .module.css por componente) con variables CSS globales para los colores" },
  { id: "bootstrap", nombre: "Bootstrap 5", prompt: "Bootstrap 5, sobrescribiendo sus variables con los colores de la paleta" },
];

export const lenguajes: Opcion[] = [
  { id: "ts", nombre: "TypeScript", prompt: "TypeScript" },
  { id: "js", nombre: "JavaScript", prompt: "JavaScript" },
];

export const animaciones: Opcion[] = [
  { id: "ninguna", nombre: "Ninguna", prompt: "sin animaciones; solo cambios de color en hover y foco" },
  { id: "suaves", nombre: "Transiciones CSS", prompt: "transiciones CSS cortas (menos de 300ms) en hover, menús y modales" },
  { id: "motion", nombre: "Motion", prompt: "Motion (motion/react) para la entrada del hero y algún hover, con moderación: una o dos cosas por pantalla" },
];

export const tiposSitio: (Opcion & { pautas: string[] })[] = [
  {
    id: "publico",
    nombre: "Sitio público",
    prompt: "un sitio público: lo visita cualquier vecino, la mayoría desde el celular",
    pautas: [
      "Mobile first: que se vea perfecto en un celular de gama media.",
      "Hay lugar para un diseño más elaborado, pero cuidá el peso: imágenes en WebP y con lazy loading.",
    ],
  },
  {
    id: "interno",
    nombre: "Sistema interno",
    prompt: "un sistema interno: lo usa personal municipal en monitores viejos y computadoras lentas",
    pautas: [
      "Sobrio y con buen contraste; que funcione bien en 1366x768.",
      "Rapidez y simpleza por encima de los efectos: casi sin animaciones.",
      "Estados y alertas claros con texto, no solo con colores.",
    ],
  },
];

// Dónde va el menú de pestañas (no es solo para celular)
export type UbicacionMenu = "abajo-movil" | "abajo-siempre" | "arriba-derecha" | "arriba-centro";

export const ubicacionesMenu: { id: UbicacionMenu; nombre: string; detalle: string; prompt: string }[] = [
  {
    id: "abajo-movil",
    nombre: "Abajo, solo en celular",
    detalle: "En la compu se usa la navbar",
    prompt:
      "Va fijo abajo solo en pantallas chicas (menos de 768px) y ahí reemplaza a los links de la navbar; en pantallas grandes no se muestra. Dejá espacio abajo para que no tape el contenido.",
  },
  {
    id: "abajo-siempre",
    nombre: "Abajo flotando, siempre",
    detalle: "Centrado abajo, también en la compu",
    prompt:
      "Es la navegación principal en todas las pantallas: flota abajo, centrado y con un ancho máximo (unos 480px) en la compu, y de borde a borde en el celular. Dejá espacio abajo para que no tape el contenido.",
  },
  {
    id: "arriba-derecha",
    nombre: "Arriba a la derecha",
    detalle: "Flotando en la esquina; en celular baja",
    prompt:
      "En pantallas grandes flota fijo en la esquina superior derecha (con margen, por encima del contenido) como navegación principal; en celular pasa a estar fijo abajo de borde a borde.",
  },
  {
    id: "arriba-centro",
    nombre: "Arriba al centro",
    detalle: "Como navbar tipo pastilla; en celular baja",
    prompt:
      "En pantallas grandes va fijo arriba, centrado y flotando, haciendo de navbar tipo pastilla; en celular pasa a estar fijo abajo de borde a borde.",
  },
];

export const PEDIDO_INICIAL: Pedido = {
  nombre: "",
  descripcion: "",
  tipoSitio: "publico",
  paleta: null,
  personalidad: null,
  home: null,
  navbar: null,
  sidebar: null,
  footer: null,
  menuMovil: null,
  ubicacionMenu: "abajo-movil",
  rutas: [],
  framework: "react",
  estilos: "tailwind",
  lenguaje: "ts",
  animaciones: "suaves",
  modoOscuro: false,
  recursos: [],
  funciones: [],
  efectos: [],
  taste: true,
  extra: "",
  textos: {},
  quitados: [],
};

// Recursos de /recursos que se eligieron, con lo que tiene que hacer la IA con cada uno
function seccionRecursos(p: Pedido) {
  const elegidos = p.recursos.filter((r) => usoRecurso[r]);
  if (!elegidos.length) return [];
  return [`## Recursos para usar`, ...elegidos.map((r) => `- ${r}: ${usoRecurso[r]}`), ``];
}

// Funcionalidades marcadas, con la librería que conviene para el framework elegido
function seccionFunciones(p: Pedido, framework: string) {
  const elegidas = funcionalidades.filter((f) => p.funciones.includes(f.id));
  const extra = p.extra.trim();
  if (!elegidas.length && !extra) return [];
  return [
    `## Funcionalidades`,
    ...elegidas.map((f) => `- ${f.nombre}: ${f.pedido}. Usá ${libPara(f, framework)}.`),
    ...(extra ? [`- Además: ${extra}`] : []),
    `- Instalá solo las librerías de esta lista y decime el comando de instalación al principio.`,
    ``,
  ];
}

export const efectosDe = (p: Pedido) => todosLosEfectos.filter((e) => p.efectos.includes(e.id));

function seccionEfectos(p: Pedido) {
  const elegidos = efectosDe(p);
  if (!elegidos.length) return [];
  return [
    `## Efectos`,
    ...elegidos.map((e) => `- ${e.nombre}: ${e.prompt}.`),
    `- Usá cada efecto en un solo lugar, donde más sume, y nunca dos en la misma pantalla.`,
    `- Los textos animados se tienen que poder leer con lector de pantalla (el texto completo en aria-label y las letras sueltas con aria-hidden).`,
    `- Con prefers-reduced-motion, todo aparece directo en su estado final. Los efectos de mouse también tienen que funcionar con foco de teclado, y en pantallas táctiles el contenido se ve sin depender del hover.`,
    `- Hacelos con CSS (transform, opacity, clip-path) y JS propio; sumá una librería solo si el stack ya la incluye.`,
    ``,
  ];
}

export const listaDe: Record<Exclude<Parte, "paleta" | "personalidad">, Esqueleto[]> = {
  home: homes,
  navbar: navbars,
  sidebar: sidebars,
  footer: footers,
  menuMovil: navsMoviles,
};

export const paletaDe = (p: Pedido) => paletas.find((x) => x.nombre === p.paleta);

// Cuántas partes ya están decididas ("ninguno" también cuenta)
export const TOTAL_PARTES = 7;
export function cantidadElegida(p: Pedido) {
  return [p.paleta, p.personalidad, p.home, p.navbar, p.sidebar, p.footer, p.menuMovil].filter(Boolean).length;
}

export function slug(texto: string) {
  return (
    "/" +
    texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

const nombreDe = (lista: Opcion[], id: string) => lista.find((o) => o.id === id) ?? lista[0];

function lineaParte(titulo: string, lista: Esqueleto[], id: string | null) {
  if (id === NINGUNO) return `- ${titulo}: no lleva.`;
  const e = buscarEsqueleto(lista, id);
  if (!e) return `- ${titulo}: elegí vos la que mejor combine con el resto.`;
  return `- ${titulo} "${e.nombre}": ${e.prompt}`;
}

const tieneMenuMovil = (p: Pedido) => !!p.menuMovil && p.menuMovil !== NINGUNO;

function lineaMenuMovil(p: Pedido) {
  const e = buscarEsqueleto(navsMoviles, p.menuMovil);
  if (!e) return `- Menú de pestañas: no lleva.`;
  const u = ubicacionesMenu.find((x) => x.id === p.ubicacionMenu) ?? ubicacionesMenu[0];
  return `- Menú de pestañas "${e.nombre}": ${e.prompt} ${u.prompt}`;
}

function estructura(p: Pedido) {
  const nav = p.navbar !== NINGUNO;
  const side = p.sidebar !== null && p.sidebar !== NINGUNO;
  const foot = p.footer !== NINGUNO;
  const partes: string[] = [];
  if (nav) partes.push("navbar arriba a todo el ancho");
  if (side) partes.push(nav ? "sidebar a la izquierda, debajo de la navbar" : "sidebar a la izquierda de alto completo");
  partes.push(side ? "el contenido de cada página a la derecha" : "el contenido de cada página al centro con un ancho máximo cómodo");
  // Layouts cuya primera pantalla ocupa todo el ancho
  if (p.home === "full-bleed" || p.home === "hero-dividido") partes[partes.length - 1] += " (salvo la primera pantalla del Home, que lo ocupa de borde a borde)";
  if (foot) partes.push(side ? "y el footer al final del contenido" : "y el footer al final");
  return `Estructura: ${partes.join(", ")}. Todo eso va en un Layout compartido; cada página solo cambia el contenido.`;
}

export function generarPrompt(p: Pedido) {
  const fw = frameworks.find((f) => f.id === p.framework) ?? frameworks[0];
  const tipo = tiposSitio.find((t) => t.id === p.tipoSitio) ?? tiposSitio[0];
  const paleta = paletaDe(p);
  const home = buscarEsqueleto(homes, p.home);

  const nombre = p.nombre.trim() || "[nombre del sitio]";
  const descripcion = p.descripcion.trim() || "[contá en una o dos líneas de qué se trata y para quién es]";

  const rutas = [
    home
      ? `1. Home (/) "${home.nombre}": ${home.prompt}`
      : `1. Home (/): proponé vos la estructura según de qué se trata el sitio.`,
    ...p.rutas.map((r, i) => {
      const e = buscarEsqueleto(todasLasPaginas, r.tipo);
      const ruta = r.ruta.trim() || slug(r.nombre || `pagina-${i + 2}`);
      const base = `${i + 2}. ${r.nombre.trim() || "Página " + (i + 2)} (${ruta})`;
      const cuerpo = e ? ` "${e.nombre}": ${e.prompt}` : ": proponé vos la estructura.";
      const extra = r.detalle.trim() ? ` Además: ${r.detalle.trim()}` : "";
      return base + cuerpo + extra;
    }),
  ];

  return [
    `Armame "${nombre}": ${descripcion}`,
    `Es ${tipo.prompt}.`,
    ``,
    `## Stack`,
    `- Framework: ${fw.prompt}.`,
    `- Lenguaje: ${nombreDe(lenguajes, p.lenguaje).prompt}.`,
    `- Estilos: ${nombreDe(estilos, p.estilos).prompt}.`,
    `- Rutas: ${fw.router}.`,
    `- Íconos: ${fw.iconos}, un solo set en todo el sitio.`,
    `- Animaciones: ${nombreDe(animaciones, p.animaciones).prompt}${efectosDe(p).length ? ". Aparte van los de la sección Efectos" : ""}.`,
    p.modoOscuro
      ? `- Modo oscuro: sí, con un botón en la navegación que recuerde la elección (localStorage) y arranque según la preferencia del sistema. Definí los colores oscuros derivados de la misma paleta.`
      : `- Modo oscuro: no, solo modo claro.`,
    ``,
    ...(p.taste ? seccionTaste(p.tipoSitio === "interno") : []),
    `## Estilo visual`,
    paleta
      ? conceptoPaleta(paleta)
      : `Todavía no elegí paleta: proponé una de 3 colores con la regla 60 · 30 · 10 (fondo 60%, texto 30%, acento 10%) que le quede bien al tema, y usala en todo el sitio.`,
    ``,
    ...seccionPersonalidad(p.personalidad),
    `## Layout común`,
    estructura(p),
    lineaParte("Navbar", navbars, p.navbar),
    lineaParte("Sidebar", sidebars, p.sidebar ?? NINGUNO),
    lineaParte("Footer", footers, p.footer),
    lineaMenuMovil(p),
    ``,
    `## Páginas (${rutas.length})`,
    ...rutas,
    ``,
    ...seccionContenido(p),
    ...seccionEfectos(p),
    ...seccionRecursos(p),
    ...seccionFunciones(p, fw.id),
    `## Cómo entregarlo`,
    ...tipo.pautas.map((x) => `- ${x}`),
    `- Un componente por archivo: Navbar, Sidebar, Footer y un Layout que los junte; cada página en su propio archivo.`,
    `- Todas las rutas de arriba configuradas, con el link activo marcado en la navegación.`,
    tieneMenuMovil(p)
      ? `- Responsive: en celular la navegación principal va en el menú de pestañas, fijo abajo${p.sidebar && p.sidebar !== NINGUNO ? " y el sidebar se abre como panel lateral desde un botón" : ""}.`
      : `- Responsive: en celular la navegación pasa a un menú desplegable${p.sidebar && p.sidebar !== NINGUNO ? " y el sidebar se abre como panel lateral" : ""}.`,
    `- Accesible: contraste AA, labels visibles, foco visible y alt en las imágenes.`,
    `- Datos de ejemplo inventados (nunca datos reales de personas) y textos en español rioplatense.`,
    `- Primero pasame la estructura de carpetas y después el código, archivo por archivo.`,
  ].join("\n");
}
