import { NINGUNO } from "./esqueletos";
import { PEDIDO_INICIAL, slug, type Pedido } from "./pedido";

// COMBOS Y "SORPRENDEME" DE CREAR +
// Un combo completa de una todo lo visual, las páginas y las funciones. Nunca
// pisa el nombre, la descripción, lo escrito en "¿Algo más?" ni el stack.
// Los ids salen de esqueletos.ts, efectos.ts, extras.ts y personalidades.ts;
// las paletas van por nombre (paletas.ts) y los recursos también (recursos.ts).

type Diseno = Pick<
  Pedido,
  "paleta" | "personalidad" | "home" | "navbar" | "sidebar" | "footer" | "menuMovil" | "ubicacionMenu" | "efectos" | "animaciones"
>;

export interface Combo {
  id: string;
  nombre: string;
  descripcion: string;
  tipoSitio: Pedido["tipoSitio"];
  diseno: Diseno;
  rutas: { nombre: string; tipo: string; detalle: string }[];
  funciones: string[];
  recursos: string[];
}

export const combos: Combo[] = [
  {
    id: "turnos",
    nombre: "Turnos",
    descripcion: "Sacar turno, ver requisitos y consultar",
    tipoSitio: "publico",
    diseno: {
      paleta: "Muni Catamarca Capital",
      personalidad: "institucional",
      home: "portal",
      navbar: "institucional",
      sidebar: NINGUNO,
      footer: "institucional",
      menuMovil: "linea",
      ubicacionMenu: "abajo-movil",
      efectos: ["underline"],
      animaciones: "suaves",
    },
    rutas: [
      { nombre: "Sacar turno", tipo: "formulario", detalle: "elegir trámite, oficina, día y horario, y confirmar" },
      { nombre: "Mis turnos", tipo: "listado", detalle: "próximos y anteriores, con opción de cancelar" },
      { nombre: "Preguntas", tipo: "faq", detalle: "" },
      { nombre: "Contacto", tipo: "contacto", detalle: "" },
    ],
    funciones: ["pasos", "calendario", "qr", "avisos"],
    recursos: ["Lucide"],
  },
  {
    id: "feria",
    nombre: "Feria",
    descripcion: "Puestos, mapa y fechas de una feria",
    tipoSitio: "publico",
    diseno: {
      paleta: "Cafetería",
      personalidad: "simpatica",
      home: "bento",
      navbar: "flotante",
      sidebar: NINGUNO,
      footer: "cta",
      menuMovil: "minimal",
      ubicacionMenu: "abajo-movil",
      efectos: ["marker", "hover-reveal"],
      animaciones: "suaves",
    },
    rutas: [
      { nombre: "Puestos", tipo: "galeria", detalle: "filtros por rubro: comida, artesanías, plantas, libros" },
      { nombre: "Puesto", tipo: "detalle", detalle: "qué vende, fotos, medios de pago y dónde encontrarlo" },
      { nombre: "Sumate", tipo: "formulario", detalle: "inscripción para feriantes" },
    ],
    funciones: ["mapa", "carrusel", "formularios"],
    recursos: ["Unsplash", "Lucide"],
  },
  {
    id: "evento",
    nombre: "Evento",
    descripcion: "Un festival o charla con agenda e inscripción",
    tipoSitio: "publico",
    diseno: {
      paleta: "Tech nocturno",
      personalidad: "audaz",
      home: "full-bleed",
      navbar: "flotante",
      sidebar: NINGUNO,
      footer: "cta",
      menuMovil: "fab",
      ubicacionMenu: "abajo-movil",
      efectos: ["mask-rise", "count-up"],
      animaciones: "motion",
    },
    rutas: [
      { nombre: "Agenda", tipo: "listado", detalle: "actividades por día y horario, con sala y quién la da" },
      { nombre: "Invitados", tipo: "nosotros", detalle: "" },
      { nombre: "Inscripción", tipo: "formulario", detalle: "termina con un código QR para la entrada" },
    ],
    funciones: ["calendario", "qr", "formularios"],
    recursos: ["Unsplash", "Lucide"],
  },
  {
    id: "turismo",
    nombre: "Turismo",
    descripcion: "Lugares para visitar, fotos y recorridos",
    tipoSitio: "publico",
    diseno: {
      paleta: "Editorial costero",
      personalidad: "elegante",
      home: "editorial-asimetrico",
      navbar: "centrada",
      sidebar: NINGUNO,
      footer: "columnas",
      menuMovil: "vidrio",
      ubicacionMenu: "abajo-movil",
      efectos: ["blur-in", "underline"],
      animaciones: "suaves",
    },
    rutas: [
      { nombre: "Lugares", tipo: "galeria", detalle: "filtros por tipo: naturaleza, historia, gastronomía" },
      { nombre: "Lugar", tipo: "detalle", detalle: "cómo llegar, horarios y consejos" },
      { nombre: "Contacto", tipo: "contacto", detalle: "" },
    ],
    funciones: ["mapa", "buscador", "carrusel"],
    recursos: ["Unsplash", "Squoosh"],
  },
  {
    id: "infancias",
    nombre: "Infancias",
    descripcion: "Talleres, escuelas o adopción de mascotas",
    tipoSitio: "publico",
    diseno: {
      paleta: "Amigable",
      personalidad: "juguetona",
      home: "hero-dividido",
      navbar: "simple",
      sidebar: NINGUNO,
      footer: "simple",
      menuMovil: "expandible",
      ubicacionMenu: "abajo-movil",
      efectos: ["letter-bounce", "squiggle"],
      animaciones: "suaves",
    },
    rutas: [
      { nombre: "Actividades", tipo: "galeria", detalle: "con edad recomendada, día y lugar" },
      { nombre: "Anotarse", tipo: "formulario", detalle: "lo completa una persona adulta" },
      { nombre: "Preguntas", tipo: "faq", detalle: "" },
    ],
    funciones: ["formularios", "calendario", "avisos"],
    recursos: ["unDraw", "Lucide"],
  },
  {
    id: "gestion",
    nombre: "Sistema interno",
    descripcion: "Panel, listados y carga de datos de oficina",
    tipoSitio: "interno",
    diseno: {
      paleta: "Muni Catamarca Capital",
      personalidad: "institucional",
      home: "dashboard",
      navbar: "app",
      sidebar: "fijo",
      footer: NINGUNO,
      menuMovil: NINGUNO,
      ubicacionMenu: "abajo-movil",
      efectos: [],
      animaciones: "ninguna",
    },
    rutas: [
      { nombre: "Ingresar", tipo: "login", detalle: "" },
      { nombre: "Expedientes", tipo: "listado", detalle: "filtros por estado, área y fecha" },
      { nombre: "Expediente", tipo: "detalle", detalle: "historial de movimientos y adjuntos" },
      { nombre: "Nuevo", tipo: "formulario", detalle: "" },
    ],
    funciones: ["login", "tablas", "graficos", "exportar", "formularios"],
    recursos: ["Lucide"],
  },
];

export function aplicarCombo(p: Pedido, c: Combo): Pedido {
  return {
    ...p,
    ...c.diseno,
    tipoSitio: c.tipoSitio,
    funciones: c.funciones,
    recursos: c.recursos,
    rutas: c.rutas.map((r, i) => ({ ...r, id: `${c.id}-${i}`, ruta: slug(r.nombre) })),
  };
}

// ─── Sorprendeme ───────────────────────────────────────────────────────
// No es azar puro: se sortea una personalidad y después cada parte entre las
// que le quedan bien. Para sumar variedad, agregá opciones a estas listas.
interface Mundo {
  personalidad: string;
  paletas: string[];
  homes: string[];
  navbars: string[];
  sidebars: string[];
  footers: string[];
  menus: string[];
  textos: string[];
  hovers: string[];
}

const mundosPublicos: Mundo[] = [
  {
    personalidad: "simpatica",
    paletas: ["Cafetería", "Editorial costero", "SaaS elegante", "Deportivo", "Interiorismo"],
    homes: ["bento", "hero-dividido", "masonry", "hero-centrado"],
    navbars: ["flotante", "simple"],
    sidebars: [NINGUNO],
    footers: ["cta", "columnas"],
    menus: ["minimal", "expandible", "fab"],
    textos: ["marker", "rotating-word", "wave", "squiggle"],
    hovers: ["magnetic", "tilt", "hover-reveal"],
  },
  {
    personalidad: "elegante",
    paletas: ["SaaS elegante", "Librería nocturna", "Interiorismo", "Producto nocturno", "Editorial costero"],
    homes: ["editorial-asimetrico", "full-bleed", "editorial", "masonry"],
    navbars: ["centrada", "simple"],
    sidebars: [NINGUNO],
    footers: ["columnas", "simple"],
    menus: ["vidrio", "linea"],
    textos: ["mask-rise", "blur-in", "word-stagger"],
    hovers: ["underline", "hover-reveal"],
  },
  {
    personalidad: "juguetona",
    paletas: ["Amigable", "Póster cálido", "Deportivo"],
    homes: ["bento", "hero-dividido", "hero-centrado"],
    navbars: ["flotante", "simple"],
    sidebars: [NINGUNO],
    footers: ["cta", "simple"],
    menus: ["fab", "bold", "expandible"],
    textos: ["letter-bounce", "extrude", "wave", "squiggle"],
    hovers: ["magnetic", "tilt"],
  },
  {
    personalidad: "tecnica",
    paletas: ["Tech nocturno", "Arquitectura", "Datos y energía", "Militar arena"],
    homes: ["bento", "hero-dividido", "hero-centrado"],
    navbars: ["simple", "flotante"],
    sidebars: [NINGUNO],
    footers: ["columnas", "simple"],
    menus: ["muesca", "linea"],
    textos: ["typewriter", "scramble", "count-up", "letter-flip"],
    hovers: ["spotlight", "underline"],
  },
  {
    personalidad: "audaz",
    paletas: ["Tech contraste", "Deportivo", "Póster cálido", "Fintech", "Tech nocturno"],
    homes: ["full-bleed", "editorial-asimetrico", "hero-dividido"],
    navbars: ["flotante", "simple"],
    sidebars: [NINGUNO],
    footers: ["cta", "institucional"],
    menus: ["bold", "muesca"],
    textos: ["zoom-punch", "split", "outline-fill", "strike"],
    hovers: ["magnetic", "hover-reveal"],
  },
];

// Los sistemas internos no cambian de paleta ni llevan efectos: varía el armado
const mundosInternos: Mundo[] = ["institucional", "tecnica"].map((personalidad) => ({
  personalidad,
  paletas: ["Muni Catamarca Capital"],
  homes: ["dashboard", "accesos"],
  navbars: ["app", "simple"],
  sidebars: ["fijo", "flotante", "iconos", "grupos"],
  footers: [NINGUNO, "simple"],
  menus: [NINGUNO],
  textos: [],
  hovers: [],
}));

export function sorprender(p: Pedido): Pedido {
  const interno = p.tipoSitio === "interno";
  // Evita repetir lo que ya está puesto, si hay otra opción
  const elegir = <T>(lista: T[], actual?: T | null): T => {
    const otras = lista.filter((x) => x !== actual);
    const de = otras.length ? otras : lista;
    return de[Math.floor(Math.random() * de.length)];
  };
  const mundos = interno ? mundosInternos : mundosPublicos;
  const nombre = elegir(mundos.map((m) => m.personalidad), p.personalidad);
  const m = mundos.find((x) => x.personalidad === nombre) ?? mundos[0];
  return {
    ...p,
    personalidad: m.personalidad,
    paleta: elegir(m.paletas, p.paleta),
    home: elegir(m.homes, p.home),
    navbar: elegir(m.navbars, p.navbar),
    sidebar: elegir(m.sidebars, p.sidebar),
    footer: elegir(m.footers, p.footer),
    menuMovil: elegir(m.menus, p.menuMovil),
    ubicacionMenu: PEDIDO_INICIAL.ubicacionMenu,
    efectos: interno ? [] : [elegir(m.textos), elegir(m.hovers)],
    animaciones: interno ? "ninguna" : "suaves",
  };
}
