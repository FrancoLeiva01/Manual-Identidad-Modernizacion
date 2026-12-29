import type { ComponentType } from "react";
import * as V from "../components/esqueletos/vistas";
import * as M from "../components/esqueletos/vistasMovil";

// ESQUELETOS PARA "CREAR +"
// Cada uno tiene una miniatura (Vista) y un texto (prompt) que describe la
// estructura para que la IA la arme. Para sumar uno: dibujá la Vista en
// src/components/esqueletos/vistas.tsx y agregalo a la lista que corresponda.
// Para que se pueda editar en "Resultado final", sumá sus textos en
// contenidoEditor.ts y su dibujo en src/components/editor/mapaVistas.ts.

export type ParaQuien = "publico" | "interno" | "ambos";

export interface Esqueleto {
  id: string;
  nombre: string;
  descripcion: string;
  prompt: string;
  para: ParaQuien;
  Vista: ComponentType;
  // Captura de un sitio real (public/layouts) que usa este layout. En las tarjetas
  // se ve la foto, con el esquema chiquito en una esquina.
  foto?: string;
  // De qué lado se apoya la foto si no entra entera (por defecto, al centro)
  fotoLado?: "left" | "right";
  // true = pantalla de celular: se muestra dentro de un teléfono
  movil?: boolean;
}

export const NINGUNO = "ninguno";

export const homes: Esqueleto[] = [
  {
    id: "hero-centrado",
    nombre: "Hero centrado",
    descripcion: "Título grande al medio, dos botones y tres cards de beneficios abajo.",
    para: "publico",
    prompt:
      "Hero centrado: una etiqueta chica arriba, título grande en dos líneas, una bajada de dos líneas, botón principal (acento) y uno secundario. Debajo, una fila de 3 cards iguales con ícono, título corto y dos líneas de texto.",
    Vista: V.HomeHeroCentrado,
    foto: "/layouts/hero-centrado.webp",
  },
  {
    id: "hero-dividido",
    nombre: "Split screen",
    descripcion: "Pantalla partida en dos: imagen de un lado, texto y botones del otro.",
    para: "publico",
    prompt:
      "Split screen (split screen layout: image left, copy right): la primera pantalla partida en dos mitades iguales de alto completo. A la izquierda, una imagen o ilustración grande que ocupa toda su mitad; a la derecha, centrado en vertical, un título de dos líneas, una bajada corta y dos botones apilados del mismo ancho (el principal en acento, el secundario solo con borde). En celular se apilan: primero el texto con los botones, después la imagen.",
    Vista: V.HomeHeroDividido,
    foto: "/layouts/split-screen.webp",
  },
  {
    id: "portal",
    nombre: "Portal de trámites",
    descripcion: "Banda de color con un buscador grande, categorías con íconos y novedades.",
    para: "publico",
    prompt:
      "Portal de servicios: una banda ancha en el color de texto (bloque invertido) con título centrado, bajada y un buscador grande con botón de acento. Debajo, una grilla de 6 categorías (ícono + nombre + una línea) y una fila de 3 novedades con miniatura a la izquierda y título + resumen.",
    Vista: V.HomePortal,
    foto: "/layouts/portal.webp",
  },
  {
    id: "full-bleed",
    nombre: "Hero full bleed",
    descripcion: "Una foto gigante de borde a borde con el título apoyado encima.",
    para: "publico",
    prompt:
      "Hero full bleed (full-bleed hero image, edge to edge, copy bottom-left): una sola foto de muy buena calidad que ocupa toda la primera pantalla, de borde a borde, sin márgenes ni bordes redondeados. Abajo a la izquierda, sobre un degradé oscuro suave que asegure el contraste: una etiqueta chica, un título grande de dos líneas, una bajada de una línea y un botón. La navbar va transparente encima de la foto y toma fondo al hacer scroll. El resto del contenido recién aparece al bajar.",
    Vista: V.HomeFullBleed,
    foto: "/layouts/full-bleed.webp",
  },
  {
    id: "editorial-asimetrico",
    nombre: "Editorial asimétrico",
    descripcion: "Fotos de distinto tamaño repartidas sin simetría y mucho aire.",
    para: "publico",
    prompt:
      "Editorial asimétrico (asymmetric editorial layout, offset images, generous white space): composición de revista sobre un fondo liso. Un título en mayúsculas de 3 o 4 líneas en el centro, con una de las líneas en itálica, y tres fotos de tamaños distintos ubicadas a propósito fuera de eje: una arriba a la izquierda, una más alta a la derecha que el título apenas pisa y una abajo que se corta con el borde de la pantalla. Fotos sin bordes redondeados, mucho espacio vacío y un link subrayado como única acción. Armalo con CSS Grid (no con posiciones absolutas sueltas) y en celular pasalo a una columna alternando fotos anchas y angostas.",
    Vista: V.HomeAsimetrico,
    foto: "/layouts/editorial-asimetrico.webp",
  },
  {
    id: "masonry",
    nombre: "Masonry",
    descripcion: "Título con buscador y columnas de fotos que se apilan como ladrillos.",
    para: "publico",
    prompt:
      "Masonry (masonry grid, columns of images with different heights): arriba, título, una línea de texto y un buscador ancho tipo pastilla; debajo, tres columnas de imágenes de distintas alturas que se apilan como ladrillos, con la misma separación en horizontal y vertical y sin recortar las fotos. Al pasar el mouse, cada foto muestra su título y autor. Dos columnas en tablet y una en celular; reservá el alto de cada imagen para que la página no salte al cargar.",
    Vista: V.HomeMasonry,
    foto: "/layouts/masonry.webp",
  },
  {
    id: "editorial",
    nombre: "Diario",
    descripcion: "Nota destacada grande, columna de notas al costado y grilla de 4 abajo.",
    para: "publico",
    prompt:
      "Home editorial tipo diario: a la izquierda (2/3) una nota destacada con imagen grande, etiqueta de sección en el acento, título y bajada; a la derecha (1/3) una lista de 4 notas con miniatura, sección y título separadas por divisores. Debajo, una grilla de 4 notas con imagen y título.",
    Vista: V.HomeEditorial,
    foto: "/layouts/diario.webp",
  },
  {
    id: "bento",
    nombre: "Bento grid",
    descripcion: "Cards de distintos tamaños encastradas, como una lonchera japonesa.",
    para: "publico",
    prompt:
      "Bento grid (bento grid layout, rounded cards of different sizes): una grilla de 4 columnas donde las cards encastran sin dejar huecos. Una grande (2x2) con imagen y título, una ancha en el color de acento con un mensaje corto, dos chicas (un ícono o dato, y una imagen) y abajo una imagen chica al lado de una card ancha oscura con título y botón. Todas con el mismo radio y la misma separación, una sola idea por card y fondos distintos entre vecinas. En tablet pasa a 2 columnas y en celular a una.",
    Vista: V.HomeBento,
    foto: "/layouts/bento.webp",
  },
  {
    id: "dashboard",
    nombre: "Dashboard",
    descripcion: "Título, 4 indicadores, gráfico de barras y lista de actividad.",
    para: "interno",
    prompt:
      "Dashboard: título con subtítulo y botón de acción a la derecha; una fila de 4 indicadores (etiqueta, número grande, barrita de progreso en el acento); debajo, un gráfico de barras (2/3 del ancho, una barra destacada en acento) y al costado una lista de actividad reciente con avatar, texto y fecha.",
    Vista: V.HomeDashboard,
    foto: "/layouts/dashboard.webp",
  },
  {
    id: "accesos",
    nombre: "Accesos rápidos",
    descripcion: "Saludo, grilla de 8 accesos con ícono y una columna de avisos.",
    para: "interno",
    prompt:
      "Inicio de sistema interno: saludo con el nombre del usuario y la fecha; a la izquierda una grilla de 8 accesos rápidos (ícono, nombre y una línea de ayuda); a la derecha una card de avisos con 4 ítems marcados con una barrita de color (el más nuevo en acento).",
    Vista: V.HomeAccesos,
    foto: "/layouts/accesos.webp",
  },
];

export const navbars: Esqueleto[] = [
  {
    id: "simple",
    nombre: "Simple",
    descripcion: "Logo a la izquierda, links y botón a la derecha.",
    para: "ambos",
    prompt:
      "Navbar simple: logo + nombre a la izquierda; a la derecha 4 links y un botón pill en el acento. Borde inferior fino. En celular, los links pasan a un menú hamburguesa.",
    Vista: V.NavSimple,
  },
  {
    id: "centrada",
    nombre: "Logo al centro",
    descripcion: "Links a la izquierda, logo centrado y botón a la derecha.",
    para: "publico",
    prompt:
      "Navbar con el logo centrado: 3 links a la izquierda, logo al medio, un link y un botón a la derecha. En celular: logo a la izquierda y menú hamburguesa.",
    Vista: V.NavCentrada,
  },
  {
    id: "institucional",
    nombre: "Institucional",
    descripcion: "Franja superior con contacto, barra con logo grande y franja de color.",
    para: "ambos",
    prompt:
      "Navbar institucional en tres capas: una franja fina arriba en el color de texto con contacto/redes a la derecha; la barra principal blanca con el logo grande, 5 links y un botón; y debajo una franja delgada en degradé del color de texto al acento.",
    Vista: V.NavInstitucional,
  },
  {
    id: "flotante",
    nombre: "Flotante",
    descripcion: "Barra tipo pastilla separada de los bordes, con sombra suave.",
    para: "publico",
    prompt:
      "Navbar flotante: una pastilla redondeada separada de los bordes de la pantalla (margen arriba y a los costados), fondo apenas distinto al de la página y sombra suave; logo, 4 links y botón pill. Queda fija al hacer scroll.",
    Vista: V.NavFlotante,
  },
  {
    id: "app",
    nombre: "Barra de sistema",
    descripcion: "Título de la sección, buscador, notificaciones y avatar.",
    para: "interno",
    prompt:
      "Barra superior de sistema: título de la sección actual a la izquierda, buscador en el centro, y a la derecha íconos de ayuda y notificaciones más el avatar del usuario con menú desplegable.",
    Vista: V.NavApp,
  },
];

export const sidebars: Esqueleto[] = [
  {
    id: "fijo",
    nombre: "Fijo",
    descripcion: "Alto completo con borde, lista de secciones y usuario abajo.",
    para: "interno",
    prompt:
      "Sidebar fijo a la izquierda, de alto completo y separado por un borde fino: logo arriba, lista de secciones con ícono (la activa en el color de acento) y abajo la tarjeta del usuario con avatar, nombre y rol.",
    Vista: V.SbFijo,
  },
  {
    id: "flotante",
    nombre: "Flotante",
    descripcion: "Tarjeta redondeada con margen alrededor y una card de ayuda.",
    para: "ambos",
    prompt:
      "Sidebar flotante: una tarjeta con bordes muy redondeados y margen alrededor (no pegada a los bordes), sombra suave; logo, divisor, lista de secciones (la activa en acento) y abajo una card chica de ayuda. Se puede colapsar.",
    Vista: V.SbFlotante,
  },
  {
    id: "iconos",
    nombre: "Solo íconos",
    descripcion: "Angosto, solo íconos con tooltip; el activo en acento.",
    para: "interno",
    prompt:
      "Sidebar angosto de solo íconos: logo redondo arriba, columna de íconos con tooltip al pasar el mouse (el activo en un cuadrado del color de acento) y el avatar del usuario abajo.",
    Vista: V.SbIconos,
  },
  {
    id: "grupos",
    nombre: "Oscuro con grupos",
    descripcion: "Fondo en el color de texto, secciones agrupadas y plegables.",
    para: "interno",
    prompt:
      "Sidebar oscuro (fondo en el color de texto, letras claras) con las secciones agrupadas bajo títulos chicos en mayúsculas; cada grupo se pliega con una flechita y el ítem activo va en el acento.",
    Vista: V.SbGrupos,
  },
  {
    id: "vidrio",
    nombre: "Vidrio con submenús",
    descripcion: "Panel de vidrio esmerilado sobre una foto, con grupos que se despliegan.",
    para: "publico",
    prompt:
      "Sidebar flotante de vidrio esmerilado (fondo blanco al 10% con backdrop-blur, borde blanco translúcido y bordes muy redondeados) apoyado sobre una foto de fondo a pantalla completa. Arriba un ícono con el título y el botón para colapsar; lista de secciones con íconos de trazo fino; el grupo activo resaltado y desplegado mostrando sus submenús con un puntito; otros grupos con flechita para desplegar; y \"Configuración\" fija abajo. Texto blanco.",
    Vista: V.SbVidrio,
  },
];

export const footers: Esqueleto[] = [
  {
    id: "simple",
    nombre: "Simple",
    descripcion: "Una sola fila: logo, links y copyright.",
    para: "ambos",
    prompt: "Footer de una sola fila: logo a la izquierda, 4 links al centro y el copyright a la derecha, con borde superior fino.",
    Vista: V.FtSimple,
  },
  {
    id: "columnas",
    nombre: "Columnas",
    descripcion: "Marca con descripción y tres columnas de links.",
    para: "publico",
    prompt:
      "Footer en 4 columnas: la primera con logo y una descripción corta, y tres columnas de links con su título. Abajo, una fila separada por un borde con el copyright y links legales.",
    Vista: V.FtColumnas,
  },
  {
    id: "institucional",
    nombre: "Institucional",
    descripcion: "Oscuro, franja de color arriba, columnas y botón para subir.",
    para: "ambos",
    prompt:
      "Footer institucional oscuro (fondo en el color de texto): franja fina en degradé arriba, logo grande con descripción, columnas de navegación, contacto y horario de atención; abajo el copyright y un botón redondo de acento para volver arriba.",
    Vista: V.FtInstitucional,
  },
  {
    id: "cta",
    nombre: "Con llamado a la acción",
    descripcion: "Bloque grande con título y botón, y una fila simple abajo.",
    para: "publico",
    prompt:
      "Footer con llamado a la acción: un bloque redondeado en el color de texto con título grande, bajada y botón en acento; debajo una fila con logo, links y copyright.",
    Vista: V.FtCta,
  },
];

// Para las rutas extra (además del Home)
export const paginas: Esqueleto[] = [
  {
    id: "listado",
    nombre: "Listado con tabla",
    descripcion: "Título, filtros y una tabla con estados.",
    para: "interno",
    prompt:
      "Título con botón \"Nuevo\", barra de filtros (buscador + 2 selects) y una tabla con encabezado, filas con divisores, una columna de estado con badge y acciones al final. Con paginación.",
    Vista: V.PagListado,
  },
  {
    id: "detalle",
    nombre: "Detalle",
    descripcion: "Miga de pan, imagen, texto y card lateral con datos.",
    para: "ambos",
    prompt:
      "Página de detalle: miga de pan, título, imagen grande y texto en la columna principal; a la derecha una card fija con datos clave en filas (etiqueta / valor) y un botón de acción.",
    Vista: V.PagDetalle,
  },
  {
    id: "formulario",
    nombre: "Formulario por pasos",
    descripcion: "Card centrada con indicador de pasos y campos en dos columnas.",
    para: "ambos",
    prompt:
      "Formulario en una card centrada: título, indicador de 3 pasos, campos en dos columnas con label visible, un textarea y botones Volver / Continuar abajo a la derecha. Errores debajo de cada campo.",
    Vista: V.PagFormulario,
  },
  {
    id: "contacto",
    nombre: "Contacto",
    descripcion: "Datos de contacto con mapa a la izquierda, formulario a la derecha.",
    para: "publico",
    prompt:
      "Contacto en dos columnas: a la izquierda título, bajada, 3 datos con ícono (dirección, mail, horario) y un mapa; a la derecha una card con formulario (nombre, mail, asunto, mensaje) y botón de enviar.",
    Vista: V.PagContacto,
  },
  {
    id: "nosotros",
    nombre: "Nosotros",
    descripcion: "Título centrado, foto ancha y grilla del equipo.",
    para: "publico",
    prompt: "Página Nosotros: título y bajada centrados, una foto ancha y una grilla de 4 integrantes con foto redonda, nombre y rol.",
    Vista: V.PagNosotros,
  },
  {
    id: "noticias",
    nombre: "Noticias",
    descripcion: "Nota destacada y grilla de 6 notas.",
    para: "publico",
    prompt: "Listado de noticias: una nota destacada en dos columnas (imagen y texto con etiqueta en acento) y debajo una grilla de 6 notas con imagen, fecha y título.",
    Vista: V.PagNoticias,
  },
  {
    id: "galeria",
    nombre: "Galería masonry",
    descripcion: "Filtros tipo pastilla y columnas de fotos que se apilan como ladrillos.",
    para: "publico",
    prompt:
      "Galería masonry (masonry grid, columns of images with different heights): título con filtros tipo pastilla (el activo en acento) y tres columnas de imágenes de distintas alturas que se apilan como ladrillos, sin recortarlas y con la misma separación en los dos sentidos. Al tocar una se abre en grande, con flechas, y se cierra con Escape. Dos columnas en tablet y una en celular.",
    Vista: V.PagGaleria,
    foto: "/layouts/masonry.webp",
  },
  {
    id: "faq",
    nombre: "Preguntas frecuentes",
    descripcion: "Título centrado y acordeón de preguntas.",
    para: "ambos",
    prompt: "Preguntas frecuentes: título y bajada centrados y un acordeón de 6 preguntas en cards; la abierta muestra la respuesta y su ícono en acento.",
    Vista: V.PagFaq,
  },
  {
    id: "login",
    nombre: "Login",
    descripcion: "Imagen a la izquierda, formulario de ingreso a la derecha.",
    para: "interno",
    prompt: "Login en dos mitades: imagen o ilustración a la izquierda; a la derecha logo, título, bajada, campos de usuario y contraseña, botón de ingresar a todo el ancho en acento y link de \"olvidé mi contraseña\". Sin sidebar ni navbar.",
    Vista: V.PagLogin,
  },
  {
    id: "panel",
    nombre: "Panel con indicadores",
    descripcion: "Indicadores, gráfico y actividad reciente.",
    para: "interno",
    prompt: "Panel con una fila de 4 indicadores, un gráfico de barras y una lista de actividad reciente al costado.",
    Vista: V.HomeDashboard,
  },
];


// Menús de pestañas: abajo en el celular o flotando arriba en la compu (ver ubicacionesMenu en pedido.ts)
export const navsMoviles: Esqueleto[] = [
  {
    id: "minimal",
    nombre: "Minimal",
    descripcion: "Pastilla blanca con sombra; el activo en acento y un puntito abajo.",
    para: "publico",
    prompt:
      "Menú de pestañas tipo pastilla flotante, con margen a los costados, fondo claro, bordes muy redondeados y sombra suave; 5 ítems con ícono y etiqueta; el activo en el color de acento con un puntito debajo.",
    Vista: M.MvMinimal,
  },
  {
    id: "linea",
    nombre: "Línea inferior",
    descripcion: "Barra pegada abajo con borde fino; el activo subrayado.",
    para: "ambos",
    prompt:
      "Menú de pestañas pegado al borde, de ancho completo, con borde superior fino; 5 ítems con ícono y etiqueta; el activo en acento y subrayado con una línea gruesa debajo.",
    Vista: M.MvLinea,
  },
  {
    id: "vidrio",
    nombre: "Vidrio",
    descripcion: "Pastilla translúcida con borde en degradé; el activo es una tarjetita elevada.",
    para: "publico",
    prompt:
      "Menú de pestañas flotante tipo glassmorphism: pastilla translúcida con backdrop-blur y un borde en degradé suave del acento a transparente; el ítem activo va dentro de una tarjetita blanca elevada con sombra.",
    Vista: M.MvVidrio,
  },
  {
    id: "expandible",
    nombre: "Pestaña que se expande",
    descripcion: "Solo íconos; el activo se estira y muestra su nombre.",
    para: "ambos",
    prompt:
      "Menú de pestañas de solo íconos; la pestaña activa se expande (con una transición de ancho) para mostrar ícono + nombre sobre un fondo del acento al 15% y una línea de acento abajo.",
    Vista: M.MvExpandible,
  },
  {
    id: "fab",
    nombre: "Botón central",
    descripcion: "Pastilla con 4 ítems y un botón + redondo flotando al medio.",
    para: "publico",
    prompt:
      "Menú de pestañas tipo pastilla con 4 ítems (2 a cada lado) y un botón redondo \"+\" en el color de acento que sobresale flotando en el centro, con sombra, para la acción principal (crear, cargar, reservar).",
    Vista: M.MvFab,
  },
  {
    id: "bold",
    nombre: "Degradé fuerte",
    descripcion: "Barra en degradé del color de texto al acento, con botón + al medio.",
    para: "publico",
    prompt:
      "Menú de pestañas llamativo: pastilla con un degradé del color de texto al acento, íconos y etiquetas en blanco, el activo dentro de una pastilla blanca, y un botón \"+\" blanco redondo que sobresale en el centro.",
    Vista: M.MvBold,
  },
  {
    id: "muesca",
    nombre: "Muesca",
    descripcion: "Barra oscura; el activo sube como una gota y la barra se curva debajo.",
    para: "publico",
    prompt:
      "Menú de pestañas oscuro (fondo en el color de texto) con 5 íconos; el ítem activo sube como una gota redonda en el color de acento, con un brillo suave, y la barra tiene una muesca curva debajo de esa gota (hecha con un SVG o un recorte). Al tocar otro ítem, la gota y la muesca se deslizan hasta él.",
    Vista: M.MvMuesca,
  },
];

// Pantallas de celular para sumar como rutas
export const pantallasMoviles: Esqueleto[] = [
  {
    id: "m-accesos",
    nombre: "Accesos rápidos",
    descripcion: "Grilla de íconos grandes, paginada, con un dock abajo.",
    para: "publico",
    movil: true,
    prompt: "Pantalla mobile de accesos rápidos: título, grilla de 4 columnas de íconos grandes redondeados (uno destacado en acento), puntitos de paginación y un dock fijo abajo con 4 accesos.",
    Vista: M.MovAccesos,
  },
  {
    id: "m-billetera",
    nombre: "Tarjetas apiladas",
    descripcion: "Tarjetas que se superponen; la elegida se agranda.",
    para: "publico",
    movil: true,
    prompt: "Pantalla mobile tipo billetera: título con botón +, y una pila de tarjetas que se superponen dejando ver solo su encabezado; al tocar una, se agranda y muestra su detalle. Abajo un resumen en una línea.",
    Vista: M.MovBilletera,
  },
  {
    id: "m-formulario",
    nombre: "Formulario",
    descripcion: "Campos grandes, un interruptor y el teclado abierto.",
    para: "ambos",
    movil: true,
    prompt: "Pantalla mobile de formulario: título con un interruptor, campos grandes con label arriba (el enfocado con borde de acento) pensados para escribir con el teclado abierto, y el botón de enviar siempre visible arriba del teclado.",
    Vista: M.MovFormulario,
  },
  {
    id: "m-tarjeta",
    nombre: "Tarjeta que se expande",
    descripcion: "Cards grandes con imagen que se abren a pantalla completa.",
    para: "publico",
    movil: true,
    prompt: "Pantalla mobile con cards grandes una debajo de la otra (imagen, título, bajada y botón); al tocar una, se expande a pantalla completa con una animación compartida.",
    Vista: M.MovTarjeta,
  },
  {
    id: "m-chat",
    nombre: "Chat",
    descripcion: "Encabezado con avatar, burbujas y campo para escribir.",
    para: "ambos",
    movil: true,
    prompt: "Pantalla mobile de chat: encabezado con avatar y nombre centrados, burbujas de mensajes (las recibidas en gris claro a la izquierda, las enviadas en acento a la derecha, con una imagen intercalada) y una barra fija abajo con adjuntar, campo de texto y botón de enviar.",
    Vista: M.MovChat,
  },
  {
    id: "m-fotos",
    nombre: "Grilla de fotos",
    descripcion: "Fotos en 3 columnas, pegadas, con selección.",
    para: "publico",
    movil: true,
    prompt: "Pantalla mobile de galería: título y grilla de fotos cuadradas en 3 columnas casi sin separación; al mantener apretado se seleccionan con un check en acento.",
    Vista: M.MovFotos,
  },
  {
    id: "m-mapa",
    nombre: "Mapa con hoja",
    descripcion: "Mapa a pantalla completa y una hoja flotante con resultados.",
    para: "publico",
    movil: true,
    prompt: "Pantalla mobile con un mapa a pantalla completa (Leaflet + OpenStreetMap) con marcadores, y una hoja flotante abajo que se arrastra hacia arriba, con una manija, título y la lista de lugares cercanos.",
    Vista: M.MovMapa,
  },
  {
    id: "m-reproductor",
    nombre: "Reproductor",
    descripcion: "Portada grande, título, barra de progreso y controles.",
    para: "publico",
    movil: true,
    prompt: "Pantalla mobile de reproductor (audio, video o podcast): portada cuadrada grande con sombra, título y autor, barra de progreso con los tiempos y los controles con el botón de play grande en acento.",
    Vista: M.MovReproductor,
  },
  {
    id: "m-onboarding",
    nombre: "Bienvenida por pasos",
    descripcion: "Ilustración, título, puntitos de paginación y botón.",
    para: "publico",
    movil: true,
    prompt: "Pantallas mobile de bienvenida (onboarding) que se deslizan de a una: ilustración o ícono grande en un círculo, título, texto corto, puntitos de paginación (el actual alargado en acento) y un botón de ancho completo abajo.",
    Vista: M.MovOnboarding,
  },
];

export const todasLasPaginas = [...paginas, ...pantallasMoviles];

export function buscarEsqueleto(lista: Esqueleto[], id: string | null) {
  return id ? lista.find((e) => e.id === id) : undefined;
}

export const etiquetaPara: Record<ParaQuien, string> = {
  publico: "Sitio público",
  interno: "Sistema interno",
  ambos: "Sirve para los dos",
};
