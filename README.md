# Manual de Identidad · Secretaría de Modernización

Todo lo que usa la oficina en un solo lugar: qué estilos usamos, qué componentes se pueden reutilizar y cómo armar tu propia página.

**Este manual es de todo el equipo.** Podés (y deberías) sumar componentes, layouts o paletas. No hace falta pedir permiso: hacé tu rama, cargá lo tuyo y abrí un PR.

## Cómo levantarlo

```bash
pnpm install
pnpm dev
```

Antes de subir cambios, corré `pnpm build` para asegurarte de que compila (y `pnpm lint` si querés revisar el código).

Stack: React 19 + TypeScript + Vite, Tailwind CSS v4, `react-router-dom` y `lucide-react`.

## Qué tiene el manual

| Sección | Ruta | Qué hay |
| --- | --- | --- |
| **Home** | `/` | Presentación, **Fundamentos** de la marca (colores oficiales, tipografía, reglas del logo) y el carrusel del equipo |
| **Crear +** | `/crear` | Armás tu página como un carrito (un combo listo o parte por parte: paleta, personalidad, Home, navbar, sidebar, footer, rutas extra, efectos y stack) y copiás un solo prompt para la IA. Abajo de todo, **Resultado final** muestra la página en tamaño real: se cambian los textos tocándolos y se borra lo que no va, y todo eso sale en el prompt y en el zip. Lo elegido queda guardado en el navegador |
| **Caja de herramientas** | `/paletas`, `/recursos`, `/layouts`, `/efectos`, `/navbars`, `/sidebars`, `/footers` | Paletas, páginas de fuentes/íconos/fondos, esqueletos de páginas, textos animados y efectos de mouse, y código de layouts para copiar. Todo se puede sumar a Crear + |
| **Kit UI** | `/ui` | Botones, formularios, tablas, alertas, modal, etc., con vista previa en vivo y descarga en zip |

Todo se encuentra con el **buscador** de arriba (`Ctrl + K`). El sidebar se puede colapsar y el sitio tiene modo claro y oscuro.

## Qué hay adentro del repo

| Carpeta / archivo | Qué tiene |
| --- | --- |
| `src/content/paletas.ts` | Las paletas de la Caja de herramientas |
| `src/content/recursos.ts` | Las páginas recomendadas y los pasos de /recursos y /paletas |
| `src/content/esqueletos.ts` | Los esqueletos (homes, navbars, sidebars, footers, menús de celular, páginas y pantallas mobile) con el texto que va al prompt |
| `src/content/efectos.ts` | Los efectos (textos animados y de mouse) con el texto que va al prompt. Las demos están en `src/components/efectos/` |
| `src/content/personalidades.ts` | Las personalidades (tipografía, formas y tono) que van al prompt. Las fuentes de muestra están en `public/fuentes/` |
| `src/content/combos.ts` | Los combos listos y las reglas de "Sorprendeme" |
| `src/content/taste.ts` | La taste skill que se instala con el prompt: versión, comando y reglas de diseño |
| `src/content/pedido.ts` | Opciones de stack de Crear + y el armado del prompt final |
| `src/content/contenidoEditor.ts` | Los textos de ejemplo de cada pieza en "Resultado final" y cómo lo editado pasa al prompt |
| `src/components/editor/` | El editor de "Resultado final": cómo se dibuja cada pieza (`mapaVistas.ts` las une con los ids de `esqueletos.ts`) y el tema según paleta y personalidad |
| `src/components/esqueletos/` | Las miniaturas de los esqueletos y el marco que las compone |
| `src/components/home/` | Hero, Fundamentos, carrusel del equipo y foto de fondo del Home |
| `src/components/tecnologias/` | Los bloques de /paletas y /recursos (tarjetas de paletas, mini vistas de las páginas, paso a paso) |
| `src/snippets/` | Código de los layouts (footers, navbars, sidebars, homes) |
| `src/ui/` | **Kit UI** para copiar a otros proyectos |
| `public/` | Logos, caricaturas, capturas de paletas y de layouts (`public/layouts`) |
| `.claude/skills/estilos-manual-identidad/` | Skill para que Claude replique el estilo de este manual en otro sistema |

## Sobre las imágenes

- Guardalas en la carpeta de `public/` que corresponda (`paletas/`, `layouts/`, `cardsHome/`).
- Usá **.webp** o **.avif** y achicalas antes de subirlas (con 1600px de ancho alcanza; [Squoosh](https://squoosh.app) lo hace en el navegador). Una captura en PNG puede pesar 10 veces más.
- Las caricaturas van en `public/caricaturas/`, también en `.webp`.
- Para componentes no hace falta captura: mostrá el componente renderizado en vivo, como en la página del Kit UI.

## Agregar un layout (footer, navbar, sidebar, home)

1. Guardá el código en `src/snippets/<tipo>/miComponente.tsx.txt`.
2. Importalo con `?raw` en la página que corresponde (`src/pages/FootersPage.tsx`, etc.) y agregá un bloque con `Subtitulo`, una descripción y `CodeBlockColapsable`. Copiá cualquiera de los que ya están.

## Kit UI

La carpeta `src/ui/` tiene componentes chicos listos para usar en cualquier proyecto nuevo o existente. Se pueden ver y descargar en la sección **Kit UI** del manual (`/ui`).

**Para usarlo en tu proyecto:** descargá el zip (o copiá la carpeta) a `src/ui`, instalá `lucide-react` (y tené Tailwind CSS v4), e importá:

```tsx
import { Boton, Input, Alerta } from "./ui";
```

**Para agregar un componente al kit:**

1. Creá `src/ui/MiComponente.tsx`. Reglas: solo React, Tailwind y lucide-react; colores fijos de Tailwind o hex (no los tokens de este manual como `bg-superficie`, porque en otro proyecto no existen); un comentario arriba con un ejemplo de uso.
2. Exportalo en `src/ui/index.ts`.
3. Sumá su vista previa en `src/pages/KitUIPage.tsx`. El código y el zip se arman solos a partir de los archivos.

## Caja de herramientas y paletas

La **Caja de herramientas** del sidebar es el punto de partida para darle identidad propia a un sitio público o personal. Las paletas están en `/paletas` y las páginas recomendadas en `/recursos`:

- **Paletas que funcionan**: paletas de tres colores (regla 60 · 30 · 10: fondo, texto y acento) sacadas de diseños de referencia, con una vista previa pintada y la captura original. La primera es la identidad oficial **Muni Catamarca Capital**.
  - Tocá un color para copiar su hex.
  - **Copiar concepto** copia colores, vibra, estilo y reglas en un texto listo para pegarle a la IA.
- **Páginas recomendadas**: colores (Coolors, UI Colors), tipografías (Google Fonts, Fontshare), íconos e ilustraciones (Lucide, unDraw, Storyset), fondos (Haikei, fffuel), componentes (Uiverse, shadcn/ui, Magic UI) e imágenes (Squoosh, Unsplash, LottieFiles).
- **Paso a paso** (repartido entre /paletas y /recursos): elegir una paleta, pasarle el concepto a la IA, buscar la tipografía en Google Fonts o Fontshare, y adaptar íconos, fondos, fotos y componentes a esos colores.

Los sistemas internos no cambian de paleta: usan los colores del manual.

**Para agregar una paleta:** sumá un objeto al array `paletas` en `src/content/paletas.ts` (nombre, sensación, ideal para, los tres colores, un título de ejemplo y la lista `estilo`). La captura va en `public/paletas/` en `.jpg` o `.webp`. Sumala también a la tabla de `.claude/skills/estilos-manual-identidad/referencias/paletas.md`.

## Colores de este manual

Los colores del sitio están definidos una sola vez en `src/index.css` (modo claro y oscuro). En los componentes se usan por nombre: `bg-fondo`, `bg-superficie`, `text-texto`, `border-borde`, `text-acento`, `bg-marca`. Para cambiar un color en todo el sitio, se cambia solo ahí.

Los colores **oficiales de la Muni** (sacados del isologotipo) están en la sección Fundamentos del Home: azul institucional `#0B2454`, celeste `#45B5DB` y naranja `#F0901B`.

## Skill para Claude

En `.claude/skills/estilos-manual-identidad/` hay una skill que describe el estilo de este manual (tokens, recetas de clases, plantillas de código y paletas de referencia) para replicarlo en otro sistema. Si cambiás algo visual importante del manual, actualizala también.
