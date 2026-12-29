// CONTENIDO DE LA PÁGINA "RECURSOS" (/recursos)
// Páginas recomendadas para fuentes, íconos, fondos, etc., y cómo usarlas.

export interface Paso {
  titulo: string;
  texto: string;
  codigo?: { lenguaje: string; contenido: string }[];
  prompt?: string;
}

export interface Herramienta {
  nombre: string;
  url: string;
  descripcion: string;
}

export const herramientas: { grupo: string; items: Herramienta[] }[] = [
  {
    grupo: "Colores",
    items: [
      {
        nombre: "Coolors",
        url: "https://coolors.co",
        descripcion:
          "Generador de paletas: tocás espacio y aparece otra. Bloqueás las que te gustan.",
      },
      {
        nombre: "UI Colors",
        url: "https://uicolors.app",
        descripcion:
          "Le das un color y te arma la escala 50–950 lista para Tailwind.",
      },
    ],
  },
  {
    grupo: "Tipografías",
    items: [
      {
        nombre: "Google Fonts",
        url: "https://fonts.google.com",
        descripcion:
          "La biblioteca clásica. Filtrá por categoría y probá con tu propio texto.",
      },
      {
        nombre: "Fontshare",
        url: "https://www.fontshare.com",
        descripcion:
          "Fuentes gratuitas de muy buena calidad, menos vistas que las de Google.",
      },
    ],
  },
  {
    grupo: "Íconos e ilustraciones",
    items: [
      {
        nombre: "Lucide",
        url: "https://lucide.dev",
        descripcion:
          "Los íconos que usa este manual. Buscás, copiás el nombre y lo importás de lucide-react.",
      },
      {
        nombre: "unDraw",
        url: "https://undraw.co",
        descripcion:
          "Ilustraciones planas (medio meh) donde elegís el color principal antes de bajarlas.",
      },
      {
        nombre: "Storyset",
        url: "https://storyset.com",
        descripcion: "Ilustraciones editables y animables, varios estilos.",
      },
    ],
  },
  {
    grupo: "Fondos y texturas",
    items: [
      {
        nombre: "Haikei",
        url: "https://haikei.app",
        descripcion:
          "Olas, blobs y degradados en SVG con tus colores. Pesan casi nada.",
      },
      {
        nombre: "fffuel",
        url: "https://www.fffuel.co",
        descripcion:
          "Generadores de patrones, ruido, gradientes y formas en SVG.",
      },
    ],
  },
  {
    grupo: "Componentes listos",
    items: [
      {
        nombre: "Uiverse",
        url: "https://uiverse.io",
        descripcion:
          "Botones, loaders, toggles y cards hechos por la comunidad, en Tailwind o CSS.",
      },
      {
        nombre: "shadcn/ui",
        url: "https://ui.shadcn.com",
        descripcion:
          "Componentes accesibles que se copian a tu proyecto. Muy prolijos.",
      },
      {
        nombre: "Magic UI",
        url: "https://magicui.design",
        descripcion:
          "Efectos llamativos (marquees, brillos, partículas) hechos con Motion.",
      },
    ],
  },
  {
    grupo: "Imágenes y animaciones",
    items: [
      {
        nombre: "Squoosh",
        url: "https://squoosh.app",
        descripcion:
          "Comprime y convierte imágenes a WebP/AVIF en el navegador.",
      },
      {
        nombre: "Unsplash",
        url: "https://unsplash.com",
        descripcion: "Fotos libres de alta calidad.",
      },
      {
        nombre: "LottieFiles",
        url: "https://lottiefiles.com",
        descripcion:
          "Animaciones livianas (ícono que se dibuja, check animado, etc.).",
      },
    ],
  },
];

// Se muestran en /paletas, debajo de las tarjetas
export const pasosPaletas: Paso[] = [
  {
    titulo: "Elegí una de las paletas de arriba",
    texto:
      "No arranques de cero: de las paletas de arriba, elegí la que mejor le quede al tema (fijate en \"Ideal para\"). Si es un sitio oficial de la Muni, usá \"Muni Catamarca Capital\" sin tocarla.\n\nTocá cada color para copiar su hex y pasalo a variables CSS respetando los roles: el fondo es el 60% de la página, el texto el 30% y el acento el 10% (solo botones principales, una palabra del título y algún detalle). Si el acento aparece en todos lados, deja de ser acento.\n\nSolo si ninguna te sirve, generá una en Coolors con la misma receta de tres colores.",
    codigo: [
      {
        lenguaje: "index.css",
        contenido: `@import "tailwindcss";

/* Ejemplo con la paleta "Editorial costero" */
:root {
  --fondo: #ecfeff;   /* 60% */
  --texto: #0e7490;   /* 30% */
  --acento: #fb7185;  /* 10% */
}

@theme inline {
  --color-fondo: var(--fondo);
  --color-texto: var(--texto);
  --color-acento: var(--acento);
}
/* Ahora tenés bg-fondo, text-texto, bg-acento, etc. */`,
      },
    ],
  },
  {
    titulo: "Copiá el concepto y dáselo a tu IA",
    texto:
      "Cada paleta tiene un botón \"Copiar concepto\": copia los colores con su rol, la vibra y la lista de estilo (tipografía, botones, cards, decoración). Pegalo al principio de tu pedido a la IA y después contale qué página querés. Así todo lo que genere sale con la misma identidad, en vez de un diseño genérico distinto cada vez.",
    prompt:
      "[Pegá acá el concepto copiado de la paleta]\n\nCon ese estilo, armame [qué página, ej: la landing de la Hemeroteca] en React + Tailwind v4. Poné los colores como variables CSS en :root con el bloque @theme inline, usá las tipografías que sugiere el concepto cargadas desde Google Fonts o Fontshare, e íconos de lucide-react. Nada de vidrio ni degradés que no estén en el concepto.",
  },
];

export const pasosRecursos: Paso[] = [
  {
    titulo: "La tipografía, de Google Fonts o Fontshare",
    texto:
      "Cada paleta ya sugiere fuentes en su estilo (Instrument Serif, Fraunces, Anton, Satoshi, Playfair Display...). Buscalas en Google Fonts o Fontshare, no en páginas de \"fuentes gratis\" random: esas dos son gratis para uso comercial y se cargan desde un link, sin bajar archivos.\n\nLa regla: máximo dos familias, una con personalidad para los títulos y una neutra para el texto. En Google Fonts elegí solo los pesos que vas a usar (por ejemplo 400 y 700) y copiá el `@import`. En Fontshare, entrá a la fuente → \"Get font\" → copiá el link CSS.",
    codigo: [
      {
        lenguaje: "index.css",
        contenido: `/* Google Fonts: títulos en Fraunces */
@import url("https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&display=swap");
/* Fontshare: texto en Satoshi */
@import url("https://api.fontshare.com/v2/css?f[]=satoshi@400,700&display=swap");
@import "tailwindcss";

@theme {
  --font-titulo: "Fraunces", serif;
  --font-sans: "Satoshi", sans-serif;
}`,
      },
      {
        lenguaje: "tsx",
        contenido: `<h1 className="font-titulo text-6xl font-bold">
  El archivo de la ciudad, <span className="italic font-medium text-acento">abierto.</span>
</h1>`,
      },
    ],
  },
  {
    titulo: "Íconos e ilustraciones con los colores de la paleta",
    texto:
      "Íconos siempre de Lucide (`lucide-react`), el mismo set que usa este manual: no mezcles con otros sets porque cambia el grosor del trazo. Para ilustraciones, en unDraw cargá el hex del acento de tu paleta antes de descargar, y en Storyset cambiá los colores del editor por los de la paleta. Así no queda una ilustración violeta en un sitio verde.",
    codigo: [
      {
        lenguaje: "tsx",
        contenido: `import { CalendarDays } from "lucide-react";

<CalendarDays size={20} className="text-acento" />`,
      },
    ],
  },
  {
    titulo: "Un fondo que no sea liso",
    texto:
      'En Haikei elegí un generador ("Layered Waves", "Blob Scene") y cargá los colores de tu paleta: el fondo y un tono apenas más oscuro, con el acento como mucho en una capa. Descargá el SVG, dejalo en `public/` y usalo de fondo de una sección. Pesa 2 o 3 KB. En fffuel tenés ruido y patrones para lo mismo.',
    codigo: [
      {
        lenguaje: "tsx",
        contenido: `<section
  style={{ backgroundImage: "url(/olas.svg)" }}
  className="bg-cover bg-bottom py-24"
>
  ...
</section>`,
      },
    ],
  },
  {
    titulo: "Fotos livianas y componentes adaptados",
    texto:
      "• Fotos de Unsplash, siempre pasadas por Squoosh a WebP o AVIF y con 1600px de ancho como máximo. Varias paletas quedan mejor con fotos en blanco y negro (`grayscale`) y el acento como único color.\n• Si sacás un componente de Uiverse, shadcn/ui o Magic UI, reemplazá sus colores por tus variables (`bg-acento`, `text-texto`) antes de pegarlo. Si no, cada componente trae su propia paleta y el sitio pierde identidad.\n• Las animaciones de LottieFiles también se pueden recolorear antes de bajarlas.",
  },
];
