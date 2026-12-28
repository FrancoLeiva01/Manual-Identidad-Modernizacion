// TASTE SKILL (github.com/Leonxlnx/taste-skill, licencia MIT)
// La skill de diseño que viaja con el prompt de Crear +. No se copia al repo ni
// al .zip porque pesa más de 100 MB: el prompt le pide a Claude que la instale.
// La versión va fija a propósito: para actualizarla, probá la nueva y cambiala acá.

export const TASTE_VERSION = "v2.6.0";
export const TASTE_URL = "https://github.com/Leonxlnx/taste-skill";
export const TASTE_CARPETA = ".claude/skills/design-taste-frontend";
export const TASTE_COMANDO = `npx --yes skills add Leonxlnx/taste-skill#${TASTE_VERSION} --skill design-taste-frontend -a claude-code --copy -y`;

// Va en el prompt. `interno`: los sistemas de oficina no son una landing
export function seccionTaste(interno: boolean) {
  return [
    `## Buen gusto (taste skill)`,
    `- Antes de escribir código, fijate si tenés la skill \`design-taste-frontend\`. Si no está, instalala en este proyecto con \`${TASTE_COMANDO}\` (necesita Node 22.20 o más nuevo) y leé \`${TASTE_CARPETA}/SKILL.md\`. Sumá esa carpeta al .gitignore: pesa más de 100 MB.`,
    `- Usala para la composición, la tipografía, los espacios, los textos y la revisión final. Si algo de la skill contradice este pedido (paleta, layout, efectos, stack, cantidad de secciones), gana este pedido.`,
    ...(interno
      ? [`- Esto es un sistema de trabajo, no una landing: de la skill tomá solo la jerarquía, el orden y la claridad, sin sumar secciones ni adornos.`]
      : []),
    `- Si no podés instalarla, seguí igual y avisame. Estas reglas valen siempre:`,
    `  - Una sola idea protagonista por pantalla, con el título bien grande y mucho aire alrededor.`,
    `  - Un solo sistema: un tipo de botón, una escala de radios, una de espacios y como mucho dos tipografías.`,
    `  - Nada de look genérico de IA: ni degradés violetas, ni brillos porque sí, ni emojis de íconos, ni tres cards iguales de relleno.`,
    `  - Botones, links y cards responden al mouse, al foco y al click con un gesto chico y rápido.`,
    `  - Textos concretos y simpáticos, con verbos en los botones ("Sacar turno", no "Enviar"). Sin frases de folleto ni cifras inventadas presentadas como reales.`,
    `  - Al terminar, miralo en 390, 768 y 1440 px y corregí lo que se corte, se pise o quede vacío.`,
    ``,
  ];
}
