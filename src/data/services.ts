export type ServiceCategory =
  | "Todos"
  | "Construcción"
  | "Hogar inteligente"
  | "Instalaciones"
  | "Muebles"
  | "Terminaciones";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, "Todos">;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Todos",
  "Construcción",
  "Hogar inteligente",
  "Instalaciones",
  "Muebles",
  "Terminaciones",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "construccion-remodelacion",
    number: "01",
    title: "Construcción y remodelación",
    category: "Construcción",
    description:
      "Construcción de viviendas, ampliaciones y remodelaciones integrales con planificación clara y ejecución cuidada.",
    image: "/servicios/construccion-remodelacion.png",
    imageAlt: "Construcción y remodelación residencial",
    highlights: [
      "Construir o ampliar mi casa",
      "Renovar cocina o baño",
      "Reparar o remodelar un espacio",
    ],
  },
  {
    id: "domotica-residencial",
    number: "02",
    title: "Domótica residencial y seguridad",
    category: "Hogar inteligente",
    description:
      "Automatización accesible con iluminación inteligente, cerraduras digitales, cámaras y control de accesos.",
    image: "/servicios/domotica-residencial.png",
    imageAlt: "Domótica residencial y cerradura digital inteligente",
    highlights: [
      "Automatizar luces o portones",
      "Instalar una cerradura digital",
      "Mejorar la seguridad de mi hogar",
    ],
  },
  {
    id: "electricidad-gasfiteria",
    number: "03",
    title: "Electricidad y gasfitería",
    category: "Instalaciones",
    description:
      "Soluciones para iluminación, puntos eléctricos, filtraciones, redes de agua y artefactos.",
    image: "/servicios/electricidad-gasfiteria.png",
    imageAlt: "Trabajos de electricidad y gasfitería en obra",
    highlights: [
      "Instalar puntos de luz nuevos",
      "Reparar una filtración o falla",
      "Renovar artefactos o conexiones",
    ],
  },
  {
    id: "muebles-a-medida",
    number: "04",
    title: "Muebles a medida",
    category: "Muebles",
    description:
      "Diseño y fabricación de cocinas integrales, clósets y mobiliario personalizado para aprovechar cada espacio.",
    image: "/servicios/muebles-a-medida.png",
    imageAlt: "Muebles a medida y cocina integral moderna",
    highlights: [
      "Diseñar una cocina o clóset",
      "Aprovechar un espacio difícil",
      "Fabricar muebles para mi negocio",
    ],
  },
  {
    id: "pisos-terminaciones",
    number: "05",
    title: "Pisos y terminaciones",
    category: "Terminaciones",
    description:
      "Instalación de pisos, porcelanatos, cerámicas y nivelación para renovar tus espacios.",
    image: "/servicios/pisos-terminaciones.png",
    imageAlt: "Instalación de pisos y terminaciones interiores",
    highlights: [
      "Cambiar el piso de una habitación",
      "Instalar porcelanato o cerámica",
      "Nivelar una superficie",
    ],
  },
];