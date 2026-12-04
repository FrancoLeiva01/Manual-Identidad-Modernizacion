import type { ComponentType } from "react";
import * as H from "./VistasHerramientas";

// Mini vista de cada página recomendada en /recursos, por nombre exacto.
export const vistasHerramientas: Record<string, ComponentType> = {
  Coolors: H.Coolors,
  "UI Colors": H.UIColors,
  "Google Fonts": H.GoogleFonts,
  Fontshare: H.Fontshare,
  Lucide: H.Lucide,
  unDraw: H.UnDraw,
  Storyset: H.Storyset,
  Haikei: H.Haikei,
  fffuel: H.Fffuel,
  Uiverse: H.Uiverse,
  "shadcn/ui": H.Shadcn,
  "Magic UI": H.MagicUI,
  Squoosh: H.Squoosh,
  Unsplash: H.Unsplash,
  LottieFiles: H.LottieFiles,
};
