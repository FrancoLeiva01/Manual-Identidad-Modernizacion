import type { ComponentType } from "react";
import * as H from "./homes";
import * as L from "./marco";
import * as P from "./paginas";

// Qué dibujo le toca a cada id de src/content/esqueletos.ts en el editor.
// Los textos de cada uno están en src/content/contenidoEditor.ts.

export const vistasLayout: Record<string, ComponentType> = {
  "navbar.simple": L.NavSimple,
  "navbar.centrada": L.NavCentrada,
  "navbar.institucional": L.NavInstitucional,
  "navbar.flotante": L.NavFlotante,
  "navbar.app": L.NavApp,
  "sidebar.fijo": L.SbFijo,
  "sidebar.flotante": L.SbFlotante,
  "sidebar.iconos": L.SbIconos,
  "sidebar.grupos": L.SbGrupos,
  "sidebar.vidrio": L.SbVidrio,
  "footer.simple": L.FtSimple,
  "footer.columnas": L.FtColumnas,
  "footer.institucional": L.FtInstitucional,
  "footer.cta": L.FtCta,
};

export const vistasHome: Record<string, ComponentType> = {
  "hero-centrado": H.HeroCentrado,
  "hero-dividido": H.HeroDividido,
  portal: H.Portal,
  "full-bleed": H.FullBleed,
  "editorial-asimetrico": H.Asimetrico,
  masonry: H.Masonry,
  editorial: H.Diario,
  bento: H.Bento,
  dashboard: H.Dashboard,
  accesos: H.Accesos,
};

export const vistasPagina: Record<string, ComponentType> = {
  listado: P.Listado,
  detalle: P.Detalle,
  formulario: P.Formulario,
  contacto: P.Contacto,
  nosotros: P.Nosotros,
  noticias: P.Noticias,
  galeria: P.Galeria,
  faq: P.Faq,
  login: P.Login,
  panel: H.Dashboard,
  "m-accesos": P.MAccesos,
  "m-billetera": P.MBilletera,
  "m-formulario": P.MFormulario,
  "m-tarjeta": P.MTarjeta,
  "m-chat": P.MChat,
  "m-fotos": P.MFotos,
  "m-mapa": P.MMapa,
  "m-reproductor": P.MReproductor,
  "m-onboarding": P.MOnboarding,
};
