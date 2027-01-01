import type { ServiceItem } from "@/data/services";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: ServiceItem["category"];
  image: string;
  imageAlt: string;
  summary: string;
}

/**
 * 5 espacios iniciales para tus fotografías reales en public/proyectos/.
 * Reemplaza títulos, categorías, resúmenes y extensiones (.jpg/.png/.webp)
 * según cada obra real. Para sumar o quitar proyectos, solo edita este arreglo.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "proyecto-01",
    number: "01",
    title: "Proyecto destacado 01",
    category: "Construcción",
    image: "/proyectos/proyecto-01.jpeg",
    imageAlt: "Obra de construcción y remodelación de Construcciones JMNC",
    summary: "Agrega aquí una descripción breve de esta obra realizada.",
  },
  {
    id: "proyecto-02",
    number: "02",
    title: "Proyecto destacado 02",
    category: "Muebles",
    image: "/proyectos/proyecto-02.jpeg",
    imageAlt: "Proyecto de muebles a medida de Construcciones JMNC",
    summary: "Agrega aquí una descripción breve de esta obra realizada.",
  },
  {
    id: "proyecto-03",
    number: "03",
    title: "Proyecto destacado 03",
    category: "Terminaciones",
    image: "/proyectos/proyecto-03.jpeg",
    imageAlt: "Proyecto de pisos y terminaciones de Construcciones JMNC",
    summary: "Agrega aquí una descripción breve de esta obra realizada.",
  },
  {
    id: "proyecto-04",
    number: "04",
    title: "Proyecto destacado 04",
    category: "Instalaciones",
    image: "/proyectos/proyecto-04.jpeg",
    imageAlt: "Proyecto de instalaciones de Construcciones JMNC",
    summary: "Agrega aquí una descripción breve de esta obra realizada.",
  },
  {
    id: "proyecto-05",
    number: "05",
    title: "Proyecto destacado 05",
    category: "Hogar inteligente",
    image: "/proyectos/proyecto-05.jpeg",
    imageAlt: "Proyecto de domótica residencial de Construcciones JMNC",
    summary: "Agrega aquí una descripción breve de esta obra realizada.",
  },
];