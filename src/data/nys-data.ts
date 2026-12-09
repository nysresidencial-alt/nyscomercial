export interface NavItem {
  label: string;
  href: string;
}

export interface BusinessArea {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  externalUrl?: string;
  ctaLabel: string;
}

export interface FeaturedAsset {
  id: string;
  index: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
  inquiryTopic: string;
}

export interface ClientItem {
  id: string;
  name: string;
  operation: string;
  location: string;
  logo: string;
}

export const SITE_CONFIG = {
  brandName: "NYS",
  fullName: "NYS — Negocios y Soluciones Inmobiliarias",
  tagline: "Buscar la mejor opción es nuestro compromiso.",
  foundedYear: 1999,
  url: "https://www.nys.cl",
  oficinaVirtualUrl: "https://www.nysresidencial.cl/oficina-virtual/login",
  residencialUrl: "https://www.nysresidencial.cl",
  contact: {
    address: "1 Sur 885, 3er piso",
    city: "Talca, Región del Maule, Chile",
    email: "contacto@nys.cl",
    phone: "+56 9 829 55 020",
    phoneHref: "tel:+56982955020",
    mapsUrl:
      "https://www.google.com/maps/place/C.+1+Sur+885,+3460000+Talca,+Maule/",
  },
  oficinaVirtualDescription:
    "Aplicación exclusiva para nuestros clientes. Desde aquí podrá acceder a los antecedentes legales y técnicos de negocios realizados con NYS: escrituras, contratos de arrendamiento, certificados y planos.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Quiénes somos", href: "#trayectoria" },
  { label: "Áreas de negocio", href: "#areas" },
  { label: "Activos y proyectos", href: "#activos" },
  { label: "Clientes", href: "#clientes" },
  { label: "Contacto", href: "#contacto" },
];

export const BUSINESS_AREAS: BusinessArea[] = [
  {
    id: "bienes-raices-inversiones",
    number: "01",
    title: "Bienes Raíces e Inversiones",
    subtitle: "Intermediación de activos comerciales e institucionales",
    description:
      "Intermediación de propiedades comerciales e industriales, venta de edificios, locales comerciales y terrenos estratégicos para desarrollos inmobiliarios y supermercados. Evaluamos inversión, precios, ubicación y superficie antes de cada búsqueda.",
    highlights: [
      "Terrenos para desarrollos inmobiliarios (Strip Centers, edificios, CFT)",
      "Terrenos estratégicos para supermercados y gran comercio",
      "Venta de edificios corporativos y locales comerciales",
      "Compraventa de bienes raíces comerciales e industriales",
    ],
    image: "/images/editorial/area-inversiones.jpg",
    imageAlt:
      "Torre corporativa contemporánea de cristal y hormigón al atardecer representando Bienes Raíces e Inversiones de NYS",
    ctaLabel: "Consultar por inversiones",
  },
  {
    id: "locaciones-retail",
    number: "02",
    title: "Locaciones para Retail",
    subtitle: "Presencia en las principales calles comerciales del país",
    description:
      "Búsqueda especializada de locaciones comerciales de alto flujo en todo Chile, orientada a superficies desde 50 m² hasta 2.000 m². Operamos junto a nuestra Red de Aliados nacional con preevaluación de cánones de mercado.",
    highlights: [
      "Levantamiento y búsqueda en ejes comerciales de todo el país",
      "Superficies comerciales entre 50 m² y 2.000 m²",
      "Negociación comercial y asesoría legal en arrendamientos",
      "Soluciones de subarriendo en contratos de largo plazo",
    ],
    image: "/images/editorial/area-retail.jpg",
    imageAlt:
      "Fachada arquitectónica contemporánea de retail comercial en travertino y acero negro al anochecer",
    ctaLabel: "Solicitar búsqueda retail",
  },
  {
    id: "arriendos-publicos-privados",
    number: "03",
    title: "Arriendos Públicos y Privados",
    subtitle: "Oficinas, bodegas y espacios institucionales",
    description:
      "Optimizamos la búsqueda de oficinas, bodegas y viviendas de uso comercial tanto para entidades públicas como privadas, asegurando cumplimiento normativo y solidez contractual en operaciones de mediana y alta complejidad.",
    highlights: [
      "Evaluación de alternativas según normativa interna institucional",
      "Estructuración de arriendos a largo plazo",
      "Asesoría en contratos de alta complejidad",
      "Búsqueda integral de oficinas, bodegas y sedes corporativas",
    ],
    image: "/images/editorial/area-arriendos.jpg",
    imageAlt:
      "Planta de oficina corporativa minimalista con ventanales de piso a techo y estructura de hormigón arquitectónico",
    ctaLabel: "Evaluar requerimiento",
  },
  {
    id: "terrenos-constructoras",
    number: "04",
    title: "Terrenos para Constructoras",
    subtitle: "Gestión técnica y normativa para desarrollo inmobiliario",
    description:
      "Identificamos terrenos para proyectos de viviendas y edificios, apoyando a Gerentes de Desarrollo Inmobiliario con tramitación de antecedentes técnicos, normativos y legales desde la etapa temprana.",
    highlights: [
      "Terrenos Fondo Solidario sin Deuda, DS1 e Inmobiliario Base/General",
      "Certificado de Informaciones Previas (CIP) y análisis normativo",
      "Factibilidad de agua potable, alcantarillado y electricidad",
      "Levantamiento topográfico y estudio de mecánica de suelos",
    ],
    image: "/images/editorial/area-terrenos.jpg",
    imageAlt:
      "Vista aérea arquitectónica de terrenos urbanos estratégicos junto a un corredor metropolitano moderno",
    ctaLabel: "Explorar terrenos",
  },
  {
    id: "consultoria-integral",
    number: "05",
    title: "Consultoría Integral",
    subtitle: "En asociatividad con IC Ingeniería y Consultoría",
    description:
      "Junto a nuestra empresa relacionada IC Ingeniería y Consultoría —integrada por arquitectos, ingenieros y constructores— desarrollamos estudios técnicos, financieros, constructivos y legales que respaldan cada decisión.",
    highlights: [
      "Arquitectura y Diseño: estudios de cabida, CIP, tasaciones y planos",
      "Financiera: prefactibilidad, evaluación y estructuración financiera",
      "Construcción: presupuestos, estudios de costos y administración",
      "Legal: contratos de largo plazo, leaseback financiero y estudio de títulos",
    ],
    image: "/images/editorial/area-consultoria.jpg",
    imageAlt:
      "Mesa de estudio arquitectónico en piedra oscura con planos técnicos y maqueta volumétrica minimalista",
    ctaLabel: "Conocer consultoría IC",
  },
  {
    id: "area-residencial",
    number: "06",
    title: "Área Residencial",
    subtitle: "División dedicada en nysresidencial.cl",
    description:
      "A través de nuestro portal especializado NYS Residencial acompañamos a personas e inversionistas en la compra, venta y arriendo de propiedades residenciales, parcelas y predios en Talca, Santiago y la Región del Maule.",
    highlights: [
      "Catálogo activo de propiedades residenciales y parcelas",
      "Acompañamiento cercano y transparencia notarial",
      "Tasaciones comerciales y publicación de propiedades",
      "Acceso directo al portal especializado nysresidencial.cl",
    ],
    image: "/images/editorial/area-residencial.jpg",
    imageAlt:
      "Fachada de edificio residencial contemporáneo de hormigón visto, celosías de madera y terrazas de cristal",
    externalUrl: "https://www.nysresidencial.cl",
    ctaLabel: "Visitar nysresidencial.cl",
  },
];

export const FEATURED_ASSETS: FeaturedAsset[] = [
  {
    id: "hotel-boutique",
    index: "01",
    title: "Hotel Boutique",
    category: "Activo Inmobiliario",
    location: "V Región",
    summary:
      "Intermediación y evaluación estratégica de activo hotelero boutique en la Quinta Región, orientado a inversión patrimonial y operación turística de alto estándar.",
    details: [
      "Activo comercial y hospitalidad",
      "Análisis de inversión y emplazamiento",
      "Gestión confidencial de compraventa",
    ],
    image: "/images/editorial/asset-hotel-boutique.jpg",
    imageAlt: "Fachada de Hotel Boutique en la V Región gestionado por NYS",
    inquiryTopic: "Activo Hotel Boutique — V Región",
  },
  {
    id: "strip-center-talca",
    index: "02",
    title: "Strip Center Las Rastras & La Florida",
    category: "Desarrollo Retail & Comercial",
    location: "Talca, Región del Maule",
    summary:
      "Gestión de locaciones y comercialización para strip centers estratégicos en Talca, articulando contratos con marcas líderes de banca, salud, retail y gastronomía.",
    details: [
      "Banco de Chile, Caja Los Andes, Oriencoop",
      "Cruz Verde, Intervial, Papa John's",
      "Arrendamientos comerciales de largo plazo",
    ],
    image: "/images/editorial/asset-strip-center.jpg",
    imageAlt: "Fachada de Strip Center en Talca asesorado por NYS",
    inquiryTopic: "Strip Center y Locaciones Comerciales — Talca",
  },
  {
    id: "terreno-concepcion",
    index: "03",
    title: "Terreno Inmobiliario",
    category: "Desarrollo Inmobiliario",
    location: "Concepción, Región del Biobío",
    summary:
      "Gestión y evaluación técnico-normativa de terreno de gran escala para desarrollo inmobiliario en sector consolidado de Concepción.",
    details: [
      "Evaluación normativa y de cabida",
      "Orientado a desarrollo inmobiliario y constructoras",
      "Respaldo técnico multidisciplinario IC",
    ],
    image: "/images/editorial/asset-terreno-concepcion.jpg",
    imageAlt: "Terreno Inmobiliario en Concepción asesorado por NYS",
    inquiryTopic: "Terreno Inmobiliario — Concepción",
  },
  {
    id: "asesoria-colegio-apoquindo",
    index: "04",
    title: "Asesoría Colegio Apoquindo",
    category: "Asesoría Integral",
    location: "Región Metropolitana",
    summary:
      "Asesoría integral inmobiliaria y financiera de alta complejidad en la Región Metropolitana, ejecutada en conjunto con nuestro equipo consultor.",
    details: [
      "Asesoría institucional e inmobiliaria integral",
      "Evaluación estratégica, legal y financiera",
      "Ejecución en asociatividad con IC Consultoría",
    ],
    image: "/images/editorial/asset-colegio-apoquindo.jpg",
    imageAlt: "Asesoría Colegio Apoquindo en la Región Metropolitana por NYS",
    inquiryTopic: "Asesoría Integral Institucional",
  },
  {
    id: "terrenos-jumbo-inacap",
    index: "05",
    title: "Terrenos Estratégicos Jumbo e INACAP",
    category: "Intermediación de Terrenos",
    location: "Talca, Región del Maule",
    summary:
      "Asesoría en compraventa de paños urbanos estratégicos de gran formato para supermercados e infraestructura educacional superior.",
    details: [
      "Asesoría venta terreno Jumbo — Talca",
      "Asesoría venta terreno INACAP — Talca",
      "Análisis urbano, normativo y comercial",
    ],
    image: "/images/editorial/area-terrenos.jpg",
    imageAlt:
      "Vista aérea editorial representando intermediación de terrenos estratégicos en Chile",
    inquiryTopic: "Terrenos Comerciales e Institucionales",
  },
  {
    id: "red-retail-nacional",
    index: "06",
    title: "Red de Locaciones Retail",
    category: "Expansión Comercial Nacional",
    location: "Coquimbo a Osorno",
    summary:
      "Búsqueda, negociación y cierre de locales en calles comerciales principales para bancos, telecomunicaciones, salud y cadenas retail a lo largo de Chile.",
    details: [
      "Santander, Claro, Cruz Blanca, Uno Salud",
      "Maicao, Knop, Family Shop, Solventa, Caffarena",
      "Superficies entre 50 m² y 2.000 m²",
    ],
    image: "/images/editorial/area-retail.jpg",
    imageAlt:
      "Arquitectura contemporánea de retail representando la red nacional de locaciones NYS",
    inquiryTopic: "Expansión y Locaciones Retail",
  },
];

export const CLIENTS: ClientItem[] = [
  {
    id: "strip-las-rastras",
    name: "Strip Center Las Rastras",
    operation: "Caja Los Andes · Cruz Verde · Intervial",
    location: "Talca",
    logo: "/images/clients/strip-las-rastras.png",
  },
  {
    id: "strip-la-florida",
    name: "Strip Center La Florida",
    operation: "Banco de Chile · Oriencoop",
    location: "Talca",
    logo: "/images/clients/strip-la-florida.png",
  },
  {
    id: "colegio-apoquindo",
    name: "Colegio Apoquindo",
    operation: "Asesoría Integral",
    location: "Región Metropolitana",
    logo: "/images/clients/colegio-apoquindo.png",
  },
  {
    id: "jumbo",
    name: "Jumbo",
    operation: "Asesoría Venta de Terreno",
    location: "Talca",
    logo: "/images/clients/jumbo.png",
  },
  {
    id: "inacap",
    name: "INACAP",
    operation: "Asesoría Venta de Terreno",
    location: "Talca",
    logo: "/images/clients/inacap.png",
  },
  {
    id: "santander",
    name: "Banco Santander",
    operation: "Arriendo Local Comercial",
    location: "Talca",
    logo: "/images/clients/santander.png",
  },
  {
    id: "claro",
    name: "Claro",
    operation: "Arriendo Local Comercial",
    location: "Talca",
    logo: "/images/clients/claro.png",
  },
  {
    id: "cruz-blanca",
    name: "Cruz Blanca",
    operation: "Arriendo Local Comercial",
    location: "Talca",
    logo: "/images/clients/cruz-blanca.png",
  },
  {
    id: "uno-salud",
    name: "Uno Salud",
    operation: "Arriendo Local Comercial",
    location: "Talca",
    logo: "/images/clients/uno-salud.png",
  },
  {
    id: "family-shop",
    name: "Family Shop",
    operation: "Arriendo Local Comercial",
    location: "Coquimbo",
    logo: "/images/clients/family-shop.png",
  },
  {
    id: "maicao",
    name: "Maicao",
    operation: "Arriendo Local Comercial",
    location: "San Javier",
    logo: "/images/clients/maicao.png",
  },
  {
    id: "knop",
    name: "Knop",
    operation: "Arriendo Local Comercial",
    location: "Curicó",
    logo: "/images/clients/knop.png",
  },
  {
    id: "solventa",
    name: "Solventa",
    operation: "Arriendo Local Comercial",
    location: "Osorno",
    logo: "/images/clients/solventa.png",
  },
  {
    id: "caffarena",
    name: "Caffarena",
    operation: "Arriendo Local Comercial",
    location: "Talca",
    logo: "/images/clients/caffarena.png",
  },
];

export const ADVISORY_HIGHLIGHTS: string[] = [
  "Johnson’s — Venta de Activos",
  "Colegio Apoquindo — Asesoría Integral",
  "Colegio Mayflower — Asesoría",
  "AFI Estrella Americana — Fondo Capital de Riesgo",
  "Viña Casa Donoso — Estudio de Preinversión",
  "Embotelladora del Maule — Asesoría Integral",
  "Alejandro Parot y Cía. — Desarrollo Inmobiliario",
  "Forestal Junquillar — Asesoría Integral",
];
