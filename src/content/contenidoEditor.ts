import type { Pedido, RutaExtra } from "./pedido";

// TEXTOS DEL EDITOR DE "CREAR +" (Resultado final)
// Cada pieza (home, navbar, página…) tiene sus textos de ejemplo. Lo que la
// persona cambia se guarda en pedido.textos y lo que borra en pedido.quitados,
// con una clave tipo "home.hero-centrado.cards.0.titulo".
// Las vistas que dibujan estos textos están en src/components/editor/.

export type Item = Record<string, string>;
// Un campo es un texto suelto o una lista (cards, links, filas…)
export type Contenido = Record<string, string | Item[]>;

// Cómo se llama cada campo en los botones del editor y en el prompt
const CAMPOS: Record<string, string> = {
  etiqueta: "Etiqueta",
  titulo: "Título",
  destacado: "Palabras destacadas",
  bajada: "Bajada",
  texto: "Texto",
  texto2: "Segundo párrafo",
  boton: "Botón principal",
  boton2: "Botón secundario",
  buscador: "Buscador",
  foto: "Foto",
  fecha: "Fecha",
  numero: "Número",
  valor: "Valor",
  estado: "Estado",
  nombre: "Nombre",
  rol: "Rol",
  pregunta: "Pregunta",
  respuesta: "Respuesta",
  miga: "Miga de pan",
  mapa: "Mapa",
  filtro: "Filtro",
  filtro2: "Segundo filtro",
  volver: "Botón volver",
  olvide: "Link de contraseña olvidada",
  copyright: "Copyright",
  legales: "Links legales",
  usuario: "Usuario",
  ayuda: "Card de ayuda",
  grupo: "Título del primer grupo",
  grupo2: "Título del segundo grupo",
  grafico: "Gráfico",
  tituloNovedades: "Título de novedades",
  tituloActividad: "Título de actividad",
  tituloAvisos: "Título de avisos",
  tituloDatos: "Título de los datos",
  interruptor: "Interruptor",
  resumen: "Resumen",
  escribir: "Campo para escribir",
  link1: "Link 1",
  link2: "Link 2",
  link3: "Link 3",
};

// [uno, muchos]
const LISTAS: Record<string, [string, string]> = {
  cards: ["Card", "Cards"],
  categorias: ["Categoría", "Categorías"],
  novedades: ["Novedad", "Novedades"],
  fotos: ["Foto", "Fotos"],
  notas: ["Nota", "Notas"],
  masNotas: ["Nota de abajo", "Notas de abajo"],
  indicadores: ["Indicador", "Indicadores"],
  actividad: ["Actividad", "Actividad reciente"],
  accesos: ["Acceso", "Accesos rápidos"],
  dock: ["Acceso del dock", "Dock"],
  avisos: ["Aviso", "Avisos"],
  links: ["Link", "Links"],
  links2: ["Link del segundo grupo", "Links del segundo grupo"],
  contactos: ["Dato de la franja", "Franja de contacto"],
  columnas: ["Columna", "Columnas"],
  filas: ["Fila", "Filas"],
  datos: ["Dato", "Datos"],
  pasos: ["Paso", "Pasos"],
  campos: ["Campo", "Campos"],
  equipo: ["Integrante", "Equipo"],
  filtros: ["Filtro", "Filtros"],
  preguntas: ["Pregunta", "Preguntas"],
  tarjetas: ["Tarjeta", "Tarjetas"],
  mensajes: ["Mensaje", "Mensajes"],
  lugares: ["Lugar", "Lugares"],
  pestanas: ["Pestaña", "Pestañas"],
};

const lista = (campo: string, valores: string[]): Item[] => valores.map((v) => ({ [campo]: v }));
const claveItem = (it: Item, i: number) => it.id ?? String(i);
export const itemsConClave = (items: Item[]) => items.map((it, i) => ({ k: claveItem(it, i), it }));

// "cards.0.titulo" → "Card 1, título" (para aria-label y avisos)
export function nombreCampo(ruta: string, contenido: Contenido) {
  const [campo, k, sub] = ruta.split(".");
  if (k === undefined) return CAMPOS[campo] ?? LISTAS[campo]?.[1] ?? campo;
  const items = contenido[campo];
  const i = Array.isArray(items) ? items.findIndex((it, j) => claveItem(it, j) === k) : 0;
  const uno = `${LISTAS[campo]?.[0] ?? campo} ${i + 1}`;
  return sub ? `${uno}, ${(CAMPOS[sub] ?? sub).toLowerCase()}` : uno;
}

export function textoOriginal(ruta: string, contenido: Contenido): string {
  const [campo, k, sub] = ruta.split(".");
  const v = contenido[campo];
  if (typeof v === "string") return v;
  return v?.find((it, i) => claveItem(it, i) === k)?.[sub] ?? "";
}

export const nombreSitio = (p: Pedido) => p.nombre.trim() || "Tu sitio";

// ─── Navegación: sale de las rutas que se agregaron ───────────────────
function linksDe(p: Pedido, max = 5): Item[] {
  const rutas = p.rutas.map((r, i) => ({ id: `r-${r.id}`, texto: r.nombre.trim() || `Página ${i + 2}` }));
  const links = rutas.length ? rutas : lista("texto", ["Servicios", "Novedades", "Contacto"]).map((x, i) => ({ ...x, id: `e${i}` }));
  return [{ id: "inicio", texto: "Inicio" }, ...links].slice(0, max);
}

const columnasFooter = (p: Pedido): Item[] => {
  const [, a = "Servicios", b = "Novedades", c = "Contacto"] = linksDe(p).map((l) => l.texto);
  return [
    { titulo: "El sitio", link1: a, link2: b, link3: c },
    { titulo: "Contacto", link1: "Escribinos", link2: "Teléfonos", link3: "Dónde estamos" },
    { titulo: "Horarios", link1: "Lunes a viernes", link2: "de 7 a 13", link3: "Feriados cerrado" },
  ];
};

const layout: Record<string, (p: Pedido) => Contenido> = {
  "navbar.simple": (p) => ({ links: linksDe(p), boton: "Ingresar" }),
  "navbar.centrada": (p) => ({ links: linksDe(p, 4), boton: "Ingresar" }),
  "navbar.institucional": (p) => ({
    contactos: lista("texto", ["Atención al vecino", "Teléfonos útiles", "Redes"]),
    links: linksDe(p),
    boton: "Ingresar",
  }),
  "navbar.flotante": (p) => ({ links: linksDe(p, 4), boton: "Ingresar" }),
  "navbar.app": () => ({ titulo: "Inicio", buscador: "Buscar en el sistema" }),

  "sidebar.fijo": (p) => ({ links: linksDe(p, 9), usuario: "Nombre y apellido", rol: "Administración" }),
  "sidebar.flotante": (p) => ({ links: linksDe(p, 9), ayuda: "¿Necesitás una mano? Escribinos." }),
  "sidebar.iconos": (p) => ({ links: linksDe(p, 9) }),
  "sidebar.grupos": (p) => ({
    grupo: "Principal",
    links: linksDe(p, 9),
    grupo2: "Configuración",
    links2: lista("texto", ["Usuarios", "Permisos"]),
  }),
  "sidebar.vidrio": (p) => ({ links: linksDe(p, 9), links2: lista("texto", ["Ver todo", "Destacados"]) }),

  "footer.simple": (p) => ({ links: linksDe(p, 4), copyright: "Todos los derechos reservados" }),
  "footer.columnas": (p) => ({
    texto: "Una descripción corta de quiénes son y qué hacen.",
    columnas: columnasFooter(p),
    copyright: "Todos los derechos reservados",
    legales: "Términos y privacidad",
  }),
  "footer.institucional": (p) => ({
    texto: "Secretaría de Modernización, Municipalidad de San Fernando del Valle de Catamarca.",
    columnas: columnasFooter(p),
    copyright: "Todos los derechos reservados",
  }),
  "footer.cta": (p) => ({
    titulo: "¿Arrancamos?",
    bajada: "Te lleva dos minutos y lo hacés desde el celular.",
    boton: "Empezar ahora",
    links: linksDe(p, 4),
    copyright: "Todos los derechos reservados",
  }),
};

// ─── Homes ────────────────────────────────────────────────────────────
const bajadaDe = (p: Pedido) =>
  p.descripcion.trim()
    ? p.descripcion.trim()[0].toUpperCase() + p.descripcion.trim().slice(1)
    : "Contá en una o dos líneas qué puede hacer la gente en esta página.";

const dashboard: Contenido = {
  titulo: "Resumen del mes",
  bajada: "Cómo viene todo hasta hoy",
  boton: "Nuevo registro",
  indicadores: [
    { titulo: "Pendientes", numero: "24" },
    { titulo: "En proceso", numero: "58" },
    { titulo: "Terminados", numero: "312" },
    { titulo: "Vencidos", numero: "7" },
  ],
  grafico: "Registros por mes",
  tituloActividad: "Actividad reciente",
  actividad: [
    { texto: "Se cargó un registro nuevo", fecha: "Hace 5 minutos" },
    { texto: "Se aprobó una solicitud", fecha: "Hace 1 hora" },
    { texto: "Se actualizó un dato", fecha: "Ayer" },
    { texto: "Se cerró un pedido", fecha: "Ayer" },
  ],
};

const cardsBento = (p: Pedido): Item[] => [
  { id: "grande", foto: "Foto principal", titulo: nombreSitio(p) },
  { id: "mensaje", titulo: "Todo en un solo lugar" },
  { id: "dato", numero: "24 h", texto: "Siempre disponible" },
  { id: "foto", foto: "Foto de un detalle" },
  { id: "foto2", foto: "Foto del lugar" },
  { id: "cierre", titulo: "¿Te sumás?", boton: "Quiero empezar" },
];

const homes: Record<string, (p: Pedido) => Contenido> = {
  "hero-centrado": (p) => ({
    etiqueta: "Nuevo",
    titulo: `Te damos la bienvenida a ${nombreSitio(p)}`,
    bajada: bajadaDe(p),
    boton: "Empezar",
    boton2: "Cómo funciona",
    cards: [
      { titulo: "Rápido", texto: "Lo resolvés en pocos pasos, sin vueltas." },
      { titulo: "Desde el celular", texto: "Funciona en cualquier pantalla y a cualquier hora." },
      { titulo: "Con ayuda", texto: "Si te trabás, hay alguien para darte una mano." },
    ],
  }),
  "hero-dividido": (p) => ({
    foto: "Foto grande que muestre de qué se trata",
    titulo: nombreSitio(p),
    bajada: bajadaDe(p),
    boton: "Empezar",
    boton2: "Conocer más",
  }),
  portal: (p) => ({
    titulo: "¿Qué necesitás hacer?",
    bajada: bajadaDe(p),
    buscador: "Buscá por nombre o tema",
    boton: "Buscar",
    categorias: [
      { titulo: "Turnos", texto: "Sacá o cancelá un turno" },
      { titulo: "Pagos", texto: "Consultá y pagá" },
      { titulo: "Documentos", texto: "Descargá formularios" },
      { titulo: "Reclamos", texto: "Avisanos qué pasa" },
      { titulo: "Lugares", texto: "Oficinas y horarios" },
      { titulo: "Consultas", texto: "Escribinos tu duda" },
    ],
    tituloNovedades: "Novedades",
    novedades: [
      { titulo: "Nuevos horarios de atención", texto: "Desde este mes atendemos también a la tarde." },
      { titulo: "Ya podés hacerlo online", texto: "Sumamos más gestiones para que no tengas que ir." },
      { titulo: "Sumamos una oficina", texto: "Queda más cerca de tu barrio." },
    ],
  }),
  "full-bleed": (p) => ({
    foto: "Foto de muy buena calidad, de borde a borde",
    etiqueta: "Bienvenida",
    titulo: nombreSitio(p),
    bajada: bajadaDe(p),
    boton: "Descubrir",
  }),
  "editorial-asimetrico": (p) => ({
    titulo: nombreSitio(p),
    destacado: "como nunca lo viste",
    bajada: bajadaDe(p),
    boton: "Ver más",
    fotos: lista("foto", ["Foto chica, un detalle", "Foto alta, el protagonista", "Foto ancha, el lugar"]),
  }),
  masonry: (p) => ({
    titulo: nombreSitio(p),
    bajada: bajadaDe(p),
    buscador: "Buscar fotos",
    fotos: lista("foto", ["Foto 1", "Foto 2", "Foto 3", "Foto 4", "Foto 5", "Foto 6", "Foto 7"]),
  }),
  editorial: () => ({
    foto: "Foto de la nota principal",
    etiqueta: "Actualidad",
    titulo: "El título de la nota más importante del día",
    bajada: "Un resumen de dos líneas que cuenta lo principal y da ganas de seguir leyendo.",
    notas: [
      { etiqueta: "Ciudad", titulo: "Una noticia corta de la ciudad" },
      { etiqueta: "Cultura", titulo: "Lo que se viene este fin de semana" },
      { etiqueta: "Deportes", titulo: "Los resultados de la fecha" },
      { etiqueta: "Barrios", titulo: "Una historia de vecinos" },
    ],
    masNotas: lista("titulo", ["Otra nota para leer", "Una entrevista", "Una guía útil", "Un repaso de la semana"]),
  }),
  bento: (p) => ({ cards: cardsBento(p) }),
  dashboard: () => dashboard,
  accesos: () => ({
    titulo: "Hola, qué bueno verte",
    bajada: "¿Qué querés hacer hoy?",
    accesos: [
      { titulo: "Cargar", texto: "Nuevo registro" },
      { titulo: "Buscar", texto: "Por nombre o número" },
      { titulo: "Listados", texto: "Ver todo lo cargado" },
      { titulo: "Reportes", texto: "Descargar en Excel" },
      { titulo: "Agenda", texto: "Turnos y fechas" },
      { titulo: "Mensajes", texto: "Avisos internos" },
      { titulo: "Personas", texto: "Datos y contactos" },
      { titulo: "Ajustes", texto: "Tu cuenta" },
    ],
    tituloAvisos: "Avisos",
    avisos: lista("texto", [
      "El sistema se actualiza el viernes a la tarde",
      "Hay solicitudes esperando revisión",
      "Se sumó un reporte nuevo",
      "Revisá tus datos de contacto",
    ]),
  }),
};

// ─── Otras páginas ────────────────────────────────────────────────────
const FOTOS_GRILLA = lista("foto", ["Foto 1", "Foto 2", "Foto 3", "Foto 4", "Foto 5", "Foto 6", "Foto 7"]);

const paginas: Record<string, (titulo: string) => Contenido> = {
  listado: (titulo) => ({
    titulo,
    boton: "Nuevo",
    buscador: "Buscar por nombre",
    filtro: "Estado",
    filtro2: "Fecha",
    columnas: lista("texto", ["Nombre", "Fecha", "Estado"]),
    filas: [
      { nombre: "Primer registro", fecha: "12 de marzo", estado: "Pendiente" },
      { nombre: "Segundo registro", fecha: "10 de marzo", estado: "Aprobado" },
      { nombre: "Tercer registro", fecha: "8 de marzo", estado: "Aprobado" },
      { nombre: "Cuarto registro", fecha: "5 de marzo", estado: "Rechazado" },
    ],
  }),
  detalle: (titulo) => ({
    miga: `Inicio / ${titulo}`,
    titulo,
    foto: "Foto principal",
    texto: "Acá va la explicación completa: qué es, para quién sirve y qué hay que saber antes de empezar.",
    texto2: "Un segundo párrafo con los detalles que siempre preguntan.",
    tituloDatos: "Datos clave",
    datos: [
      { etiqueta: "Costo", valor: "Gratis" },
      { etiqueta: "Demora", valor: "10 minutos" },
      { etiqueta: "Dónde", valor: "Online" },
      { etiqueta: "Para quién", valor: "Todos los vecinos" },
    ],
    boton: "Empezar",
  }),
  formulario: (titulo) => ({
    titulo,
    pasos: lista("texto", ["Tus datos", "Qué necesitás", "Confirmar"]),
    campos: lista("texto", ["Nombre y apellido", "DNI", "Mail", "Teléfono", "Contanos más"]),
    volver: "Volver",
    boton: "Continuar",
  }),
  contacto: (titulo) => ({
    titulo,
    bajada: "Escribinos y te respondemos lo antes posible.",
    datos: [
      { etiqueta: "Dirección", valor: "Tu dirección" },
      { etiqueta: "Mail", valor: "Tu mail de contacto" },
      { etiqueta: "Horario", valor: "Lunes a viernes de 7 a 13" },
    ],
    mapa: "Mapa con la ubicación",
    campos: lista("texto", ["Nombre", "Mail", "Asunto", "Mensaje"]),
    boton: "Enviar mensaje",
  }),
  nosotros: (titulo) => ({
    titulo,
    bajada: "Quiénes somos, qué hacemos y por qué lo hacemos.",
    foto: "Foto ancha del equipo o del lugar",
    equipo: [1, 2, 3, 4].map((n) => ({ nombre: `Integrante ${n}`, rol: "Su rol" })),
  }),
  noticias: (titulo) => ({
    foto: "Foto de la nota destacada",
    etiqueta: titulo,
    titulo: "El título de la noticia destacada",
    bajada: "Un resumen corto de lo que pasó y por qué importa.",
    notas: [1, 2, 3, 4, 5, 6].map((n) => ({ fecha: `${20 - n * 2} de marzo`, titulo: `Título de la noticia ${n}` })),
  }),
  galeria: (titulo) => ({
    titulo,
    filtros: lista("texto", ["Todas", "Lugares", "Personas", "Eventos"]),
    fotos: FOTOS_GRILLA,
  }),
  faq: (titulo) => ({
    titulo,
    bajada: "Las dudas más comunes, respondidas en corto.",
    preguntas: [
      { pregunta: "¿Qué necesito para empezar?", respuesta: "Solo tu DNI y un mail. No hace falta imprimir nada." },
      { pregunta: "¿Tiene algún costo?", respuesta: "No, es gratis." },
      { pregunta: "¿Cuánto demora?", respuesta: "Unos diez minutos." },
      { pregunta: "¿Puedo hacerlo desde el celular?", respuesta: "Sí, funciona en cualquier teléfono." },
      { pregunta: "¿Qué hago si me equivoqué?", respuesta: "Podés corregirlo desde la misma página." },
    ],
  }),
  login: () => ({
    foto: "Foto o ilustración",
    titulo: "Ingresá a tu cuenta",
    bajada: "Con el usuario que te dieron en tu área.",
    campos: lista("texto", ["Usuario", "Contraseña"]),
    boton: "Ingresar",
    olvide: "Olvidé mi contraseña",
  }),
  panel: (titulo) => ({ ...dashboard, titulo }),

  "m-accesos": (titulo) => ({
    titulo,
    accesos: lista("titulo", ["Turnos", "Pagos", "Mapa", "Avisos", "Agenda", "Fotos", "Ayuda", "Perfil"]),
    dock: lista("titulo", ["Inicio", "Buscar", "Mensajes", "Cuenta"]),
  }),
  "m-billetera": (titulo) => ({
    titulo,
    tarjetas: [
      { titulo: "Credencial", texto: "Vigente" },
      { titulo: "Boleto", texto: "12 viajes" },
      { titulo: "Biblioteca", texto: "2 libros prestados" },
      { titulo: "Descuentos", texto: "4 disponibles" },
    ],
    resumen: "4 tarjetas guardadas",
  }),
  "m-formulario": (titulo) => ({
    titulo,
    interruptor: "Avisarme por mail",
    campos: lista("texto", ["Nombre y apellido", "DNI", "Motivo"]),
    boton: "Enviar",
  }),
  "m-tarjeta": (titulo) => ({
    titulo,
    tarjetas: [
      { foto: "Foto de la primera", titulo: "Lo más visto", texto: "Una línea que cuenta qué es.", boton: "Ver" },
      { foto: "Foto de la segunda", titulo: "Recién llegado", texto: "Una línea que cuenta qué es.", boton: "Ver" },
    ],
  }),
  "m-chat": () => ({
    nombre: "Atención al vecino",
    mensajes: [
      { id: "e1", texto: "¡Hola! ¿En qué te ayudo?" },
      { id: "p1", texto: "Quiero saber los horarios" },
      { id: "e2", texto: "De lunes a viernes, de 7 a 13" },
      { id: "p2", texto: "¡Gracias!" },
    ],
    escribir: "Escribí un mensaje",
  }),
  "m-fotos": (titulo) => ({ titulo, fotos: lista("foto", [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `Foto ${n}`)) }),
  "m-mapa": (titulo) => ({
    mapa: "Mapa a pantalla completa",
    titulo,
    lugares: [
      { titulo: "Primer lugar", texto: "A 3 cuadras" },
      { titulo: "Segundo lugar", texto: "A 8 cuadras" },
      { titulo: "Tercer lugar", texto: "A 15 cuadras" },
    ],
  }),
  "m-reproductor": (titulo) => ({ foto: "Portada", titulo, bajada: "Autor o programa" }),
  "m-onboarding": (titulo) => ({
    foto: "Ilustración",
    titulo,
    bajada: "Una frase corta que explique para qué sirve.",
    boton: "Seguir",
  }),
};

// ─── Qué piezas tiene la página ───────────────────────────────────────
export interface Pieza {
  // Prefijo de las claves, ej: "home.portal" o "ruta-ab12.listado"
  base: string;
  tipo: string;
  contenido: Contenido;
}

function pieza(donde: string, tipo: string | null, contenido?: Contenido): Pieza | undefined {
  return tipo && contenido ? { base: `${donde}.${tipo}`, tipo, contenido } : undefined;
}

export const piezaHome = (p: Pedido) => pieza("home", p.home, homes[p.home ?? ""]?.(p));
export const piezaLayout = (parte: "navbar" | "sidebar" | "footer", p: Pedido) =>
  pieza(parte, p[parte], layout[`${parte}.${p[parte]}`]?.(p));
export const piezaRuta = (r: RutaExtra) =>
  pieza(`ruta-${r.id}`, r.tipo, paginas[r.tipo ?? ""]?.(r.nombre.trim() || "Página"));
export const piezaMenu = (p: Pedido) =>
  pieza("menuMovil", p.menuMovil, p.menuMovil && p.menuMovil !== "ninguno" ? { pestanas: linksDe(p) } : undefined);

// ─── Lo editado, para el prompt ───────────────────────────────────────
const EJEMPLO = " (ejemplo)";

function lineasPieza(titulo: string, pz: Pieza | undefined, p: Pedido): string[] {
  if (!pz) return [];
  const dentro = (k: string) => k.startsWith(pz.base + ".");
  if (!Object.keys(p.textos).some(dentro) && !p.quitados.some(dentro)) return [];

  const fuera = new Set(p.quitados);
  const lineas: string[] = [];
  const noLleva: string[] = [];
  const texto = (ruta: string, original: string) =>
    p.textos[ruta] !== undefined ? `"${p.textos[ruta]}"` : `"${original}"${EJEMPLO}`;

  for (const [campo, valor] of Object.entries(pz.contenido)) {
    const ruta = `${pz.base}.${campo}`;
    if (fuera.has(ruta)) {
      noLleva.push(nombreCampo(campo, pz.contenido).toLowerCase());
      continue;
    }
    if (typeof valor === "string") {
      lineas.push(`- ${nombreCampo(campo, pz.contenido)}: ${texto(ruta, valor)}`);
      continue;
    }
    const quedan = itemsConClave(valor).filter(({ k, it }) => {
      if (!fuera.has(`${ruta}.${k}`)) return true;
      const muestra = Object.entries(it).find(([c]) => c !== "id");
      noLleva.push(`${LISTAS[campo][0].toLowerCase()} "${muestra ? (p.textos[`${ruta}.${k}.${muestra[0]}`] ?? muestra[1]) : k}"`);
      return false;
    });
    if (!quedan.length) continue;
    lineas.push(`- ${LISTAS[campo][1]} (${quedan.length}):`);
    for (const { k, it } of quedan) {
      const campos = Object.entries(it).filter(([c]) => c !== "id" && !fuera.has(`${ruta}.${k}.${c}`));
      const partes = campos.map(([c, v]) => {
        const t = texto(`${ruta}.${k}.${c}`, v);
        return campos.length > 1 ? `${CAMPOS[c].toLowerCase()} ${t}` : t;
      });
      if (partes.length) lineas.push(`  - ${partes.join(", ")}`);
    }
  }
  if (noLleva.length) lineas.push(`- NO lleva: ${noLleva.join("; ")}.`);
  return [`### ${titulo}`, ...lineas];
}

export function seccionContenido(p: Pedido): string[] {
  const partes = [
    ...lineasPieza("Navbar", piezaLayout("navbar", p), p),
    ...lineasPieza("Sidebar", piezaLayout("sidebar", p), p),
    ...lineasPieza("Menú de pestañas", piezaMenu(p), p),
    ...lineasPieza("Home (/)", piezaHome(p), p),
    ...p.rutas.flatMap((r) => lineasPieza(`${r.nombre.trim() || "Página"} (${r.ruta || "/"})`, piezaRuta(r), p)),
    ...lineasPieza("Footer", piezaLayout("footer", p), p),
  ];
  if (!partes.length) return [];
  return [
    `## Contenido final`,
    `Esto ya lo revisé y edité a mano, en este orden. Si contradice la descripción de un layout de más arriba (por ejemplo, la cantidad de cards), gana esto.`,
    `- Los textos sin marca van tal cual, palabra por palabra.`,
    `- Los que dicen "(ejemplo)" son de relleno: respetá el lugar y el largo, pero adaptalos al tema del sitio.`,
    `- Donde dice "Foto", el texto describe qué imagen va ahí; no lo escribas en la página.`,
    `- Lo que figura en "NO lleva" no lo pongas, ni lo reemplaces por otra cosa: reacomodá el espacio.`,
    ``,
    ...partes,
    ``,
  ];
}
