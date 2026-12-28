import type { CSSProperties } from "react";

// PERSONALIDADES PARA "CREAR +"
// La paleta pone los colores; la personalidad define tipografía, formas, aire y
// tono de los textos. La muestra usa las fuentes de public/fuentes (licencia OFL,
// de Google Fonts), declaradas en src/components/crear/fuentes.css.

export interface Personalidad {
  id: string;
  nombre: string;
  descripcion: string;
  muestra: { titulo: string; boton: string; fuente: string; estiloTitulo?: CSSProperties; estiloBoton: CSSProperties };
  tipografia: string;
  formas: string;
  aire: string;
  tono: string;
}

export const personalidades: Personalidad[] = [
  {
    id: "simpatica",
    nombre: "Simpática",
    descripcion: "Cercana y moderna, como hablar con alguien amable",
    muestra: {
      titulo: "¡Qué bueno verte!",
      boton: "Dale, empecemos",
      fuente: "Muestra Bricolage",
      estiloTitulo: { letterSpacing: "-0.03em" },
      estiloBoton: { borderRadius: "999px" },
    },
    tipografia: "Bricolage Grotesque (800) para títulos, con el espaciado apenas cerrado, y Figtree para el texto",
    formas: "botones tipo pastilla, cards con radio grande (20 a 24px) y sin bordes marcados; el color separa, no las líneas",
    aire: "títulos grandes, párrafos cortos y una ilustración o foto alegre con gente en cada sección importante",
    tono: "de vos, cálido y con algún guiño, sin exagerar los signos de exclamación. Botones como \"Dale, empecemos\" o \"Quiero mi turno\"; los estados vacíos y errores también hablan amable (\"Todavía no hay nada por acá\")",
  },
  {
    id: "elegante",
    nombre: "Elegante",
    descripcion: "Tranquila y con aire, tipo revista",
    muestra: {
      titulo: "Hecho con calma.",
      boton: "Conocer más",
      fuente: "Muestra Instrument",
      estiloTitulo: { fontSize: "1.2em", letterSpacing: "-0.02em" },
      estiloBoton: { borderRadius: "2px" },
    },
    tipografia: "Instrument Serif para títulos muy grandes y Instrument Sans para el texto; nada en negrita pesada",
    formas: "esquinas rectas o casi (0 a 4px), líneas finas de 1px, sin sombras; fotos grandes sin marco",
    aire: "mucho espacio vacío, pocas cosas por pantalla y una grilla prolija con márgenes generosos",
    tono: "frases cortas y serenas, sin signos de exclamación ni adjetivos de folleto. Botones como \"Conocer más\" o \"Reservar una visita\"",
  },
  {
    id: "juguetona",
    nombre: "Juguetona",
    descripcion: "Divertida y gordita, para chicos, ferias y eventos",
    muestra: {
      titulo: "¡A jugar!",
      boton: "¡Vamos!",
      fuente: "Muestra Fredoka",
      estiloTitulo: { fontSize: "1.15em" },
      estiloBoton: { borderRadius: "14px", border: "2px solid currentColor", boxShadow: "0 4px 0 currentColor" },
    },
    tipografia: "Fredoka (600) para títulos y Nunito para el texto, todo un punto más grande de lo normal",
    formas: "bordes gruesos de 2 o 3px en el color de texto, radio de 14 a 20px y sombras duras y sólidas sin desenfoque; los botones se hunden al apretarlos",
    aire: "bloques de color plenos, formas simples y algún sticker o garabato apenas girado (como mucho dos por pantalla)",
    tono: "divertido y directo, con frases muy cortas. Botones como \"¡Vamos!\" o \"Quiero jugar\"; nunca infantil en datos importantes como fechas, precios o requisitos",
  },
  {
    id: "institucional",
    nombre: "Institucional",
    descripcion: "Clara y confiable, para algo oficial",
    muestra: {
      titulo: "Trámites en línea",
      boton: "Iniciar trámite",
      fuente: "Muestra Public",
      estiloTitulo: { fontSize: "0.9em", letterSpacing: "-0.01em" },
      estiloBoton: { borderRadius: "8px" },
    },
    tipografia: "Public Sans para todo: 700 en títulos y 400 en texto, con tamaños parejos y 16px como mínimo",
    formas: "radio medio (8 a 12px), bordes finos grises y sombra apenas visible; botones rectangulares claros",
    aire: "orden antes que impacto: lo más buscado arriba, títulos que dicen qué hay y espacios regulares",
    tono: "claro, respetuoso y de vos, sin jerga administrativa. Botones con la acción exacta, como \"Iniciar trámite\" o \"Descargar comprobante\"; siempre decir qué hace falta y cuánto tarda",
  },
  {
    id: "tecnica",
    nombre: "Técnica",
    descripcion: "Precisa y moderna, para datos e innovación",
    muestra: {
      titulo: "Datos abiertos",
      boton: "Ver datos",
      fuente: "Muestra JetBrains",
      estiloTitulo: { fontSize: "0.82em", letterSpacing: "-0.05em" },
      estiloBoton: { borderRadius: "4px", border: "1px solid currentColor" },
    },
    tipografia: "JetBrains Mono (700) para títulos cortos y números, e IBM Plex Sans para el texto",
    formas: "radio chico (4px), bordes de 1px bien visibles, grillas a la vista y cero sombras",
    aire: "información densa pero alineada, números en ancho fijo y cada dato con su unidad y su fecha",
    tono: "preciso y breve, sin adornos. Botones como \"Ver datos\" o \"Descargar CSV\"",
  },
  {
    id: "audaz",
    nombre: "Audaz",
    descripcion: "Letras gigantes, para campañas y deporte",
    muestra: {
      titulo: "SALÍ A CORRER",
      boton: "ME ANOTO",
      fuente: "Muestra Anton",
      estiloTitulo: { fontSize: "1.25em", lineHeight: 1.1 },
      estiloBoton: { borderRadius: "0" },
    },
    tipografia: "Anton en mayúsculas para títulos que ocupan casi todo el ancho y Archivo para el texto",
    formas: "bloques rectos sin radio, colores plenos de borde a borde y fotos con mucho contraste",
    aire: "un solo mensaje por pantalla, enorme, y saltos de escala fuertes entre el título y el resto",
    tono: "imperativo y con energía, de tres a cinco palabras por título. Botones como \"Me anoto\" o \"Quiero correr\"",
  },
];

export const personalidadDe = (id: string | null) => personalidades.find((x) => x.id === id);

export function seccionPersonalidad(id: string | null) {
  const x = personalidadDe(id);
  if (!x) return [];
  return [
    `## Personalidad: ${x.nombre}`,
    `${x.descripcion}.`,
    `- Tipografía (Google Fonts): ${x.tipografia}.`,
    `- Formas: ${x.formas}.`,
    `- Composición: ${x.aire}.`,
    `- Tono de los textos: ${x.tono}.`,
    `- Si la paleta o un layout sugieren otra tipografía, otros radios, sombras u otro tono, gana esta personalidad. Los colores y las reglas del logo no cambian.`,
    ``,
  ];
}
