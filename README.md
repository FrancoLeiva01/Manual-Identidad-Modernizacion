# Manual de Identidad · Secretaría de Modernización

Todos los proyectos de la oficina en un solo lugar: qué estilos usamos, qué componentes se pueden reutilizar, qué tecnologías conviene usar y quién tiene la culpa de cada decisión de diseño.

**Este manual es de todo el equipo.** Si trabajaste en un proyecto, podés (y deberías) agregarlo, completar su ficha o sumar componentes. No hace falta pedir permiso: hacé tu rama, cargá lo tuyo y abrí un PR.

## Cómo levantarlo

```bash
pnpm install
pnpm dev
```

Antes de subir cambios, corré `pnpm build` para asegurarte de que compila (y `pnpm lint` si querés revisar el código).

Stack: React 19 + TypeScript + Vite, Tailwind CSS v4, `react-router-dom`, `lucide-react` y `motion`.

## Qué tiene el manual

| Sección | Ruta | Qué hay |
| --- | --- | --- |
| **Home** | `/` | Presentación, **Fundamentos** de la marca (colores oficiales, tipografía, reglas del logo) y el carrusel del equipo |
| **Proyectos** | `/expediente/:id` | La ficha de cada proyecto: descripción, stack, componentes, capturas, links y el equipo con sus caricaturas |
| **Crear +** | `/crear` | Armás tu página como un carrito (un combo listo o parte por parte: paleta, personalidad, Home, navbar, sidebar, footer, rutas extra, efectos y stack) y copiás un solo prompt para la IA. Lo elegido queda guardado en el navegador |
| **Caja de herramientas** | `/paletas`, `/recursos`, `/layouts`, `/efectos`, `/navbars`, `/sidebars`, `/footers` | Paletas, páginas de fuentes/íconos/fondos, esqueletos de páginas, textos animados y efectos de mouse, y código de layouts para copiar. Todo se puede sumar a Crear + |
| **Kit UI** | `/ui` | Botones, formularios, tablas, alertas, modal, etc., con vista previa en vivo y descarga en zip |
| **Tecnologías** | `/tecnologias` | Guías con cuándo usar cada cosa, paso a paso, código y prompts para la IA |
| **Testing** | `/testing/:id` | Teoría de testing y QA |

Todo se encuentra con el **buscador** de arriba (`Ctrl + K`). El sidebar se puede colapsar y el sitio tiene modo claro y oscuro.

## Qué hay adentro del repo

| Carpeta / archivo | Qué tiene |
| --- | --- |
| `src/content/proyectos.ts` | La ficha de cada proyecto y su equipo |
| `src/content/tecnologias.ts` | Las guías de la sección Tecnologías (y sus categorías) |
| `src/content/paletas.ts` | Las paletas de la Caja de herramientas |
| `src/content/recursos.ts` | Las páginas recomendadas y los pasos de /recursos y /paletas |
| `src/content/esqueletos.ts` | Los esqueletos (homes, navbars, sidebars, footers, menús de celular, páginas y pantallas mobile) con el texto que va al prompt |
| `src/content/efectos.ts` | Los efectos (textos animados y de mouse) con el texto que va al prompt. Las demos están en `src/components/efectos/` |
| `src/content/personalidades.ts` | Las personalidades (tipografía, formas y tono) que van al prompt. Las fuentes de muestra están en `public/fuentes/` |
| `src/content/combos.ts` | Los combos listos y las reglas de "Sorprendeme" |
| `src/content/taste.ts` | La taste skill que se instala con el prompt: versión, comando y reglas de diseño |
| `src/content/pedido.ts` | Opciones de stack de Crear + y el armado del prompt final |
| `src/components/esqueletos/` | Las miniaturas de los esqueletos y el marco que las compone |
| `src/content/testing.ts` | Los cursos de la sección Testing |
| `src/components/home/` | Hero, Fundamentos, carrusel del equipo y foto de fondo del Home |
| `src/components/tecnologias/` | Los bloques interactivos de las guías (demo de Motion, conversor JSON, paletas, ejemplos, paso a paso) |
| `src/snippets/` | Código de los layouts (footers, navbars, sidebars, homes) |
| `src/ui/` | **Kit UI** para copiar a otros proyectos |
| `public/` | Logos, caricaturas, capturas de proyectos, de paletas y de layouts (`public/layouts`) |
| `.claude/skills/estilos-manual-identidad/` | Skill para que Claude replique el estilo de este manual en otro sistema |

## Agregar un proyecto

1. Abrí `src/content/proyectos.ts`.
2. Si el equipo no existe, creá su lista arriba (copiá una de las que ya hay):

   ```ts
   const equipoMiProyecto: Miembro[] = [
     { nombre: "Franco", rol: "Front", imagen: "/caricaturas/franco.webp", color: "#DBEAFE" },
   ];
   ```

3. Agregá un objeto al array `proyectos`:

   ```ts
   {
     id: "mi-proyecto",               // va en la URL: /expediente/mi-proyecto
     expediente: "EXP-0012/26",       // el siguiente número libre
     nombre: "Mi Proyecto",
     color: "#93C5FD",
     descripcionGeneral: `Qué hace, para quién es y cómo está armado.`,
     stack: ["React", "TypeScript", "Tailwind CSS"],
     componentes: ["Login", "Listado"],
     equipo: equipoMiProyecto,
     lenguaje: ["tsx"],
     icono: Folder,                   // cualquier ícono de lucide-react (importalo arriba)
     estado: "En proceso",
     imagenes: ["/mi-proyecto/captura1.webp"], // opcional
     links: [{ label: "Producción", url: "https://..." }], // opcional
   },
   ```

Listo: aparece solo en el sidebar y en el buscador.

### Sobre las imágenes

- Guardalas en `public/<nombre-del-proyecto>/`.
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

## Tecnologías

Guías cortas y prácticas, agrupadas en cuatro categorías:

| Categoría | Guías |
| --- | --- |
| Diseño y estilo | Motion (con demo en vivo y el loader real de la Hemeroteca), Canva, **Caja de herramientas** |
| Frameworks | Angular, NestJS |
| Datos | PostgreSQL + pgAdmin, PocketBase, JSON y conversiones (con conversor en vivo) |
| Despliegues | Netlify |

Cada guía tiene: resumen, nivel, cuándo usarla y cuándo no, un paso a paso con código y, en algunos pasos, un **prompt** listo para copiarle a la IA.

**Para agregar una guía:** sumá un objeto al array `tecnologias` en `src/content/tecnologias.ts` (copiá una existente). Aparece sola en el sidebar, en `/tecnologias` y en el buscador. Si necesita un bloque interactivo, crealo en `src/components/tecnologias/`, agregá su clave al campo `demo` y registralo en `src/pages/TecnologiaPage.tsx`.

En los textos de los pasos: línea en blanco = párrafo nuevo, líneas que empiezan con `•` = lista, y `` `backticks` `` = código.

### Caja de herramientas y paletas

La **Caja de herramientas** del sidebar es el punto de partida para darle identidad propia a un sitio público o personal. Las paletas están en `/paletas` y las páginas recomendadas en `/recursos`:

- **Paletas que funcionan**: paletas de tres colores (regla 60 · 30 · 10: fondo, texto y acento) sacadas de diseños de referencia, con una vista previa pintada y la captura original. La primera es la identidad oficial **Muni Catamarca Capital**.
  - Tocá un color para copiar su hex.
  - **Copiar concepto** copia colores, vibra, estilo y reglas en un texto listo para pegarle a la IA.
- **Páginas recomendadas**: colores (Coolors, UI Colors), tipografías (Google Fonts, Fontshare), íconos e ilustraciones (Lucide, unDraw, Storyset), fondos (Haikei, fffuel), componentes (Uiverse, shadcn/ui, Magic UI) e imágenes (Squoosh, Unsplash, LottieFiles).
- **Paso a paso** (repartido entre /paletas y /recursos): elegir una paleta, pasarle el concepto a la IA, buscar la tipografía en Google Fonts o Fontshare, y adaptar íconos, fondos, fotos y componentes a esos colores.

Los sistemas internos no cambian de paleta: usan los colores del manual.

**Para agregar una paleta:** sumá un objeto al array `paletas` en `src/content/paletas.ts` (nombre, sensación, ideal para, los tres colores, un título de ejemplo y la lista `estilo`). La captura va en `public/paletas/` en `.jpg` o `.webp`. Sumala también a la tabla de `.claude/skills/estilos-manual-identidad/referencias/paletas.md`.

## Testing

Los cursos están en `src/content/testing.ts`. Cada curso tiene temas, y cada tema se arma con bloques (`texto`, `lista`, `tarjetas`, `comparacion`, `mitos`, `pasos`). Para sumar contenido, agregá temas al array `temas` del curso.

## Colores de este manual

Los colores del sitio están definidos una sola vez en `src/index.css` (modo claro y oscuro). En los componentes se usan por nombre: `bg-fondo`, `bg-superficie`, `text-texto`, `border-borde`, `text-acento`, `bg-marca`. Para cambiar un color en todo el sitio, se cambia solo ahí.

Los colores **oficiales de la Muni** (sacados del isologotipo) están en la sección Fundamentos del Home: azul institucional `#0B2454`, celeste `#45B5DB` y naranja `#F0901B`.

## Skill para Claude

En `.claude/skills/estilos-manual-identidad/` hay una skill que describe el estilo de este manual (tokens, recetas de clases, plantillas de código y paletas de referencia) para replicarlo en otro sistema. Si cambiás algo visual importante del manual, actualizala también.
