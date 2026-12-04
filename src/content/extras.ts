import type { ComponentType } from "react";
import {
  BellRing,
  CalendarDays,
  ChartColumn,
  ClipboardCheck,
  CloudDownload,
  FileDown,
  FlaskConical,
  GalleryHorizontal,
  HardDrive,
  ListOrdered,
  LockKeyhole,
  MapPinned,
  QrCode,
  Search,
  Table2,
  Upload,
} from "lucide-react";

// EXTRAS DE "CREAR +"
// 1) Qué le dice el prompt a la IA por cada página de /recursos que se elija.
// 2) Funcionalidades (mapa, gráficos…) con la librería que conviene en cada framework.

// ─── 1. Recursos ───────────────────────────────────────────────────────
// La clave es el nombre exacto de la herramienta en src/content/recursos.ts
export const usoRecurso: Record<string, string> = {
  Coolors:
    "Si hace falta un color de apoyo además de la paleta, que salga de Coolors y respete la regla 60 · 30 · 10.",
  "UI Colors":
    "Armá la escala 50–950 del color de acento (como la genera UI Colors) y usala para hovers, fondos suaves y bordes.",
  "Google Fonts":
    "Tipografías de Google Fonts: una con personalidad para títulos y una neutra para el texto, solo los pesos que se usan y con display=swap.",
  Fontshare:
    "Tipografías de Fontshare (por ejemplo Satoshi, General Sans o Clash Display), cargadas con su link CSS.",
  Lucide: "Íconos de Lucide, un solo set en todo el sitio, trazo 1.75–2 y 20px de tamaño por defecto.",
  unDraw:
    "Ilustraciones de unDraw en SVG, recoloreadas con el color de acento. Dejá el lugar listo con un comentario que diga cuál buscar (ej: <!-- unDraw: 'online calendar' -->).",
  Storyset:
    "Ilustraciones de Storyset recoloreadas con la paleta, todas del mismo estilo. Dejá el lugar listo con un comentario que diga cuál buscar.",
  Haikei: "Fondos SVG livianos estilo Haikei (olas, blobs o capas) con los colores de la paleta, en una o dos secciones.",
  fffuel: "Una textura sutil de ruido o degradé tipo fffuel, en SVG inline, sobre algún fondo grande.",
  Uiverse: "Uno o dos componentes llamativos estilo Uiverse (un botón, un loader o un toggle), adaptados a las variables de color.",
  "shadcn/ui":
    "Componentes base de shadcn/ui (botones, inputs, diálogos, dropdowns) tematizados con la paleta. Solo si el stack es React + Tailwind.",
  "Magic UI": "Uno o dos efectos de Magic UI (marquee, borde con brillo, texto animado) solo en el hero, no en todo el sitio.",
  Squoosh: "Imágenes en WebP o AVIF, de 1600px de ancho como máximo y con loading=\"lazy\" (como si pasaran por Squoosh).",
  Unsplash:
    "Fotos de Unsplash de placeholder (URLs de images.unsplash.com con ?w=1600&q=80), con alt descriptivo, para cambiar después por fotos propias.",
  LottieFiles: "Animaciones Lottie livianas (con lottie-react o dotLottie) para estados vacíos, de carga o de éxito.",
};

// ─── 2. Funcionalidades ────────────────────────────────────────────────
type Framework = "react" | "next" | "astro" | "vue" | "angular" | "html";

export interface Funcionalidad {
  id: string;
  nombre: string;
  descripcion: string;
  icono: ComponentType<{ size?: number; className?: string }>;
  // Qué tiene que hacer (va al prompt)
  pedido: string;
  // Librería por framework; "otros" es el valor por defecto
  libs: Partial<Record<Framework, string>> & { otros: string };
}

export const funcionalidades: Funcionalidad[] = [
  {
    id: "mapa",
    nombre: "Mapa",
    descripcion: "Ubicaciones con marcadores",
    icono: MapPinned,
    pedido: "un mapa con marcadores y un popup con los datos de cada lugar, centrado en San Fernando del Valle de Catamarca",
    libs: {
      react: "react-leaflet + Leaflet con tiles de OpenStreetMap",
      next: "react-leaflet + Leaflet con OpenStreetMap, cargado con dynamic import y ssr: false",
      vue: "@vue-leaflet/vue-leaflet con OpenStreetMap",
      angular: "@bluehalo/ngx-leaflet con OpenStreetMap",
      otros: "Leaflet con tiles de OpenStreetMap",
    },
  },
  {
    id: "graficos",
    nombre: "Gráficos",
    descripcion: "Barras, líneas, tortas",
    icono: ChartColumn,
    pedido: "gráficos (barras y líneas) con los colores de la paleta, responsive y con tooltip",
    libs: { react: "Recharts", next: "Recharts", vue: "vue-chartjs (Chart.js)", angular: "ng2-charts (Chart.js)", otros: "Chart.js" },
  },
  {
    id: "formularios",
    nombre: "Formularios validados",
    descripcion: "Errores claros por campo",
    icono: ClipboardCheck,
    pedido: "formularios con validación y el mensaje de error debajo de cada campo",
    libs: {
      react: "React Hook Form + Zod",
      next: "React Hook Form + Zod",
      vue: "VeeValidate + Zod",
      angular: "Reactive Forms con Validators",
      otros: "validación nativa de HTML5 más mensajes propios en JS",
    },
  },
  {
    id: "tablas",
    nombre: "Tablas con filtros",
    descripcion: "Orden, búsqueda y páginas",
    icono: Table2,
    pedido: "tablas con orden por columna, filtro de búsqueda y paginación",
    libs: {
      react: "TanStack Table",
      next: "TanStack Table",
      vue: "TanStack Table para Vue",
      angular: "Angular Material Table (MatTable, MatSort, MatPaginator)",
      otros: "una tabla propia con orden y filtro en JS",
    },
  },
  {
    id: "calendario",
    nombre: "Calendario",
    descripcion: "Turnos, agenda, eventos",
    icono: CalendarDays,
    pedido: "un calendario mensual y semanal para ver y elegir turnos o eventos, en español",
    libs: {
      react: "FullCalendar (@fullcalendar/react) con locale es",
      next: "FullCalendar (@fullcalendar/react) con locale es",
      vue: "FullCalendar (@fullcalendar/vue3) con locale es",
      angular: "FullCalendar (@fullcalendar/angular) con locale es",
      otros: "FullCalendar con locale es",
    },
  },
  {
    id: "archivos",
    nombre: "Subir archivos",
    descripcion: "Arrastrar y soltar",
    icono: Upload,
    pedido: "una zona para subir archivos arrastrando y soltando, con vista previa, tipo y tamaño máximo",
    libs: {
      react: "react-dropzone",
      next: "react-dropzone",
      vue: "useDropZone de VueUse",
      angular: "ngx-dropzone",
      otros: "un input file con drag & drop nativo",
    },
  },
  {
    id: "exportar",
    nombre: "Exportar PDF / Excel",
    descripcion: "Descargar listados",
    icono: FileDown,
    pedido: "botones para exportar los listados a Excel y a PDF",
    libs: { otros: "SheetJS (xlsx) para Excel y jsPDF + jspdf-autotable para PDF" },
  },
  {
    id: "carrusel",
    nombre: "Carrusel",
    descripcion: "Fotos o novedades",
    icono: GalleryHorizontal,
    pedido: "un carrusel de imágenes o novedades que se pueda deslizar con el dedo y con flechas",
    libs: {
      react: "Embla Carousel (embla-carousel-react)",
      next: "Embla Carousel (embla-carousel-react)",
      vue: "Embla Carousel (embla-carousel-vue)",
      otros: "Embla Carousel",
    },
  },
  {
    id: "avisos",
    nombre: "Avisos (toasts)",
    descripcion: "Guardado, error, éxito",
    icono: BellRing,
    pedido: "avisos flotantes (toasts) para confirmar acciones y mostrar errores",
    libs: { react: "Sonner", next: "Sonner", vue: "vue-sonner", angular: "ngx-sonner", otros: "toasts propios en JS" },
  },
  {
    id: "login",
    nombre: "Login y rutas privadas",
    descripcion: "Sesión simulada",
    icono: LockKeyhole,
    pedido:
      "login con rutas protegidas y una sesión simulada (sin backend), con un servicio o contexto de auth fácil de conectar después a la API real",
    libs: { otros: "lo propio del framework (contexto, store o guard de rutas)" },
  },
  {
    id: "buscador",
    nombre: "Buscador",
    descripcion: "Encuentra aunque escribas mal",
    icono: Search,
    pedido: "un buscador con resultados al instante que tolere errores de tipeo y tildes",
    libs: { otros: "Fuse.js" },
  },
  {
    id: "qr",
    nombre: "Código QR",
    descripcion: "Para turnos o comprobantes",
    icono: QrCode,
    pedido: "generar códigos QR (por ejemplo, de un turno o comprobante) para mostrar y descargar",
    libs: { react: "qrcode.react", next: "qrcode.react", otros: "la librería qrcode" },
  },
  {
    id: "local",
    nombre: "Guardar en el navegador",
    descripcion: "Recuerda borradores y preferencias aunque recargues la página",
    icono: HardDrive,
    pedido:
      "guardar en el navegador (localStorage) los borradores de formularios, los filtros y las preferencias del usuario, para que no se pierdan al recargar o volver otro día; con una clave por app, manejo de errores si el storage no está disponible y un botón para borrar lo guardado",
    libs: {
      react: "Zustand con el middleware persist",
      next: "Zustand con el middleware persist (leído solo en el cliente para evitar errores de hidratación)",
      vue: "Pinia + pinia-plugin-persistedstate",
      angular: "un servicio con signals y effect() que sincroniza con localStorage",
      otros: "localStorage nativo con JSON.parse / JSON.stringify",
    },
  },
  {
    id: "api",
    nombre: "Datos de una API",
    descripcion: "Trae información del servidor con carga, error y reintento",
    icono: CloudDownload,
    pedido:
      "traer los datos desde una API REST con un estado de carga (skeleton), un mensaje de error con botón de reintentar, un estado vacío cuando no hay resultados y caché para no pedir lo mismo dos veces; con la URL base en una variable de entorno y todas las llamadas juntas en un solo archivo de servicios",
    libs: {
      react: "TanStack Query",
      next: "TanStack Query (o fetch en Server Components para datos que no cambian)",
      vue: "TanStack Vue Query",
      angular: "HttpClient con resource() o httpResource()",
      otros: "fetch con async/await y estados propios",
    },
  },
  {
    id: "mock",
    nombre: "Datos de prueba",
    descripcion: "Simula el backend para armar el front antes de tener la API",
    icono: FlaskConical,
    pedido:
      "datos de prueba realistas (nombres, DNI, direcciones y barrios de Catamarca) servidos por una API simulada que responda como la real, con demoras y algún error de ejemplo, fácil de apagar con una variable de entorno cuando el backend esté listo",
    libs: { otros: "MSW (Mock Service Worker) + @faker-js/faker con locale es" },
  },
  {
    id: "pasos",
    nombre: "Trámite por pasos",
    descripcion: "Divide un formulario largo en etapas con barra de progreso",
    icono: ListOrdered,
    pedido:
      "un trámite dividido en pasos (por ejemplo: datos personales → domicilio → documentación → confirmar), con barra de progreso, botones de anterior y siguiente, validación al pasar de paso, un resumen final para revisar antes de enviar y una pantalla de éxito con número de trámite",
    libs: {
      react: "React Hook Form + Zod, con un esquema por paso",
      next: "React Hook Form + Zod, con un esquema por paso",
      vue: "VeeValidate + Zod, con un esquema por paso",
      angular: "MatStepper de Angular Material con Reactive Forms",
      otros: "secciones que se muestran de a una con validación nativa en JS",
    },
  },
];

export function libPara(f: Funcionalidad, framework: string) {
  return f.libs[framework as Framework] ?? f.libs.otros;
}
