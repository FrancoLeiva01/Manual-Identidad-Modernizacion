import type { ComponentType } from "react";
import { Folder } from "lucide-react";

export interface Miembro {
  nombre: string;
  rol: string;
  color: string;
  imagen?: string;
}

export type EstadoTipo = "OK" | "PELIGRO" | "CAOS";

export interface Link {
  label: string;
  url: string;
}

export interface Proyecto {
  id: string;
  expediente: string;
  nombre: string;
  color: string;
  descripcionGeneral: string;
  stack: string[];
  componentes: string[];
  equipo: Miembro[];
  lenguaje: string | string[];
  icono: ComponentType<{ size?: number; className?: string }>;
  estado: string;
  imagenes?: string[];
  links?: Link[];
}

// Datos de ejemplo: reemplazalos por los del sistema nuevo (archivo o API)
export const proyectos: Proyecto[] = [
  {
    id: "proyecto-ejemplo",
    expediente: "EXP-0001/26",
    nombre: "Proyecto de ejemplo",
    color: "#DBEAFE",
    descripcionGeneral: "Descripción general del proyecto.",
    stack: ["React", "TypeScript"],
    componentes: ["Sidebar"],
    equipo: [{ nombre: "Integrante", rol: "Front", color: "#DBEAFE" }],
    lenguaje: "TypeScript",
    icono: Folder,
    estado: "En proceso",
  },
];
