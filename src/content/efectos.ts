import type { ComponentType } from "react";
import * as D from "../components/efectos/demos";

// EFECTOS PARA "CREAR +"
// Animaciones de texto y efectos al pasar el mouse. Cada uno tiene su nombre en
// inglés (así lo entiende cualquier IA), una demo en vivo y el texto que va al
// prompt. Para sumar uno: dibujá la demo en src/components/efectos/demos.tsx
// y agregalo a la lista.

export interface Efecto {
  id: string;
  nombre: string;
  descripcion: string;
  prompt: string;
  // Fondo invertido en la demo (el color de texto de la paleta)
  oscuro?: boolean;
  Demo: ComponentType<{ anda: boolean }>;
}

export const efectosTexto: Efecto[] = [
  {
    id: "typewriter",
    nombre: "Typewriter",
    descripcion: "Se escribe solo, letra por letra",
    prompt: "el título se escribe solo, letra por letra, con un cursor que titila; al terminar queda fijo",
    oscuro: true,
    Demo: D.Typewriter,
  },
  {
    id: "mask-rise",
    nombre: "Mask Rise",
    descripcion: "Sube desde atrás de un borde",
    prompt: "cada línea del título sube desde abajo, tapada por una máscara (overflow hidden en el contenedor y translateY de 110% a 0)",
    Demo: D.MaskRise,
  },
  {
    id: "scramble",
    nombre: "Scramble Decode",
    descripcion: "Símbolos al azar que se decodifican",
    prompt: "el texto arranca como símbolos al azar y se va decodificando de izquierda a derecha hasta leerse, en fuente monoespaciada para que no cambie de ancho",
    oscuro: true,
    Demo: D.Scramble,
  },
  {
    id: "gradient-flow",
    nombre: "Gradient Flow",
    descripcion: "Un degradé que recorre las letras",
    prompt: "una palabra del título pintada con un degradé hecho con los colores de la paleta que se desplaza despacio (background-clip: text)",
    oscuro: true,
    Demo: D.GradientFlow,
  },
  {
    id: "word-stagger",
    nombre: "Word Stagger",
    descripcion: "Las palabras entran de a una",
    prompt: "las palabras del título entran de a una, con opacidad y un desplazamiento corto hacia arriba, separadas por unos 80ms",
    Demo: D.WordStagger,
  },
  {
    id: "blur-in",
    nombre: "Blur In",
    descripcion: "De borroso a nítido",
    prompt: "el título pasa de borroso a nítido mientras aparece (filter: blur de 12px a 0)",
    oscuro: true,
    Demo: D.BlurIn,
  },
  {
    id: "letter-bounce",
    nombre: "Letter Bounce",
    descripcion: "Letras de colores que rebotan",
    prompt: "las letras de una palabra corta caen y rebotan de a una con un resorte suave, cada una en un color de la paleta",
    Demo: D.LetterBounce,
  },
  {
    id: "marker",
    nombre: "Marker Highlight",
    descripcion: "Un resaltador pinta la palabra",
    prompt: "un resaltador en el color de acento se pinta de izquierda a derecha detrás de la palabra clave, cuidando que el texto se siga leyendo encima",
    Demo: D.Marker,
  },
  {
    id: "count-up",
    nombre: "Number Count-up",
    descripcion: "El número cuenta hasta llegar",
    prompt: "los números importantes cuentan desde 0 hasta su valor en 1,5 segundos cuando entran en pantalla, una sola vez, con separador de miles y cifras de ancho fijo (tabular-nums)",
    oscuro: true,
    Demo: D.CountUp,
  },
  {
    id: "rotating-word",
    nombre: "Rotating Word",
    descripcion: "Una palabra que va cambiando",
    prompt: "una palabra del título, en el color de acento, va rotando en vertical entre 3 o 4 opciones; reservá el ancho de la más larga para que no se mueva el resto",
    Demo: D.RotatingWord,
  },
  {
    id: "tracking",
    nombre: "Tracking Expand",
    descripcion: "Las letras se separan",
    prompt: "una etiqueta corta en mayúsculas entra con las letras juntas y se separa hasta su espaciado final, con una línea de acento que crece debajo",
    oscuro: true,
    Demo: D.Tracking,
  },
  {
    id: "outline-fill",
    nombre: "Outline to Fill",
    descripcion: "El contorno se rellena",
    prompt: "el título aparece solo con contorno (-webkit-text-stroke) y se rellena de izquierda a derecha con un recorte",
    Demo: D.OutlineFill,
  },
  {
    id: "glitch",
    nombre: "RGB Glitch",
    descripcion: "Interferencia de colores",
    prompt: "una palabra con un glitch RGB corto (dos copias corridas en rojo y cian) que dura menos de medio segundo y solo se dispara al cargar y al pasar el mouse, nunca parpadeando sin parar",
    oscuro: true,
    Demo: D.Glitch,
  },
  {
    id: "wave",
    nombre: "Wave",
    descripcion: "Las letras hacen una ola",
    prompt: "las letras de una frase corta suben y bajan en ola, con poca amplitud y un pequeño retraso entre una y otra",
    Demo: D.Wave,
  },
  {
    id: "letter-flip",
    nombre: "Letter Flip",
    descripcion: "Cada letra gira y aparece",
    prompt: "cada letra gira sobre su eje horizontal (rotateX de 90° a 0) y aparece, de a una, como un cartel de aeropuerto",
    oscuro: true,
    Demo: D.LetterFlip,
  },
  {
    id: "squiggle",
    nombre: "Squiggle Underline",
    descripcion: "Un subrayado ondulado a mano",
    prompt: "un subrayado ondulado en SVG, como hecho a mano, se dibuja debajo de la palabra clave en el color de acento (stroke-dashoffset)",
    Demo: D.Squiggle,
  },
  {
    id: "extrude",
    nombre: "3D Extrude",
    descripcion: "Letras con volumen",
    prompt: "una palabra grande en el color de acento gana volumen con varias capas de text-shadow sólidas en diagonal, sin desenfoque",
    Demo: D.Extrude,
  },
  {
    id: "zoom-punch",
    nombre: "Zoom Punch",
    descripcion: "Entra grande y golpea",
    prompt: "una palabra corta entra muy grande y cae a su tamaño con un golpe seco y un anillo que se expande por detrás; una sola vez",
    oscuro: true,
    Demo: D.ZoomPunch,
  },
  {
    id: "strike",
    nombre: "Strike & Replace",
    descripcion: "Tacha una palabra y pone otra",
    prompt: "la palabra vieja se tacha con una línea y debajo aparece la nueva en el color de acento, para mostrar un antes y un después",
    Demo: D.Strike,
  },
  {
    id: "split",
    nombre: "Split Halves",
    descripcion: "Dos mitades que se juntan",
    prompt: "el título entra partido en dos mitades horizontales (clip-path) que llegan de lados opuestos y encajan",
    oscuro: true,
    Demo: D.Split,
  },
];

export const efectosHover: Efecto[] = [
  {
    id: "hover-reveal",
    nombre: "Hover Reveal",
    descripcion: "Una foto aparece al pasar por la lista",
    prompt: "en una lista de ítems con texto grande, al pasar el mouse por una fila se pinta su fondo y aparece una foto de ese ítem que sigue al cursor; en celular la foto va fija y chica en cada fila",
    oscuro: true,
    Demo: D.HoverReveal,
  },
  {
    id: "magnetic",
    nombre: "Botón magnético",
    descripcion: "El botón se acerca al mouse",
    prompt: "el botón principal (magnetic button) se corre unos pocos píxeles hacia el cursor cuando está cerca y vuelve con un resorte al alejarse",
    oscuro: true,
    Demo: D.Magnetico,
  },
  {
    id: "tilt",
    nombre: "Tilt 3D",
    descripcion: "La tarjeta se inclina",
    prompt: "una card destacada se inclina siguiendo al cursor (tilt 3D: perspective de 900px y rotateX / rotateY de ±12° como máximo) y vuelve suave a su lugar al salir; solo en una o dos cards, no en grillas enteras",
    oscuro: true,
    Demo: D.Tilt,
  },
  {
    id: "spotlight",
    nombre: "Spotlight",
    descripcion: "Una luz sigue al mouse",
    prompt: "una grilla en penumbra donde un foco de luz (radial-gradient con la posición del cursor en variables CSS) ilumina la card que está debajo; que los textos se lean igual sin el foco",
    oscuro: true,
    Demo: D.Spotlight,
  },
  {
    id: "underline",
    nombre: "Underline Draw",
    descripcion: "El subrayado se dibuja",
    prompt: "en los links del menú y del texto, el subrayado se dibuja de izquierda a derecha al pasar el mouse y se va por la derecha al salir (scaleX con transform-origin)",
    Demo: D.Underline,
  },
];

export const todosLosEfectos = [...efectosTexto, ...efectosHover];

// Más de esto en una misma página ya marea
export const EFECTOS_RECOMENDADOS = 3;
