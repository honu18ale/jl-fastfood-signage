// JL Fast Food — Datos del menú digital signage
// Productos y precios REALES del local
// Categorías: Churrascos y Hamburguesas · Completos y As · Sándwiches ·
// Para Picar · Cafetería · Colaciones (con agregados)
// Paleta: naranja + violeta + negro (logo real JL Fast Food)

export type MenuItem = {
  name: string;
  description: string;
  price?: number; // CLP — opcional (algunos son "incluido" en colaciones)
  tag?: "TOP" | "NUEVO" | "PREMIUM" | "VEGGIE" | "INCLUIDO";
};

export type MenuBoard = {
  id: string;
  index: string; // "01", "02", ...
  title: string;
  subtitle: string;
  accent: "orange" | "violet";
  image: string;
  imageAlt: string;
  items: MenuItem[];
  note?: string; // extra note at bottom
  priceNote?: string; // big highlighted price row
};

export type FeaturedProduct = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  badge?: string;
};

export const restaurantInfo = {
  name: "JL Fast Food",
  slogan: "Rápido, Rico y Hecho Para Ti",
  address: "Manso de Velasco 704",
  hours: "Lun-Sáb: 08:00 - 20:00 hrs",
  instagram: "@fastfoodjl",
  instagramUrl: "https://instagram.com/fastfoodjl",
  whatsapp: "+569 79478552",
  logoPath: "/logo.png",
};

// ====== Imágenes verificadas que cargan correctamente (sin marca de agua) ======
const IMG = {
  churrascoIt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/8b98bbeb0784.jpg",
  churrascoAlt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/4215eda573c5.jpg",
  churrascoAlt2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a5d856a7416f.jpg",
  completoIt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/5cfc5215a67e.jpg",
  completoAlt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/822c8761f363.jpg",
  completoAlt2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/5525760ff99d.jpg",
  sandwichQueso:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/981a9f5cac3c.jpg",
  sandwichAlt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a337f7fc82a1.jpg",
  papasLoaded:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/4d91515e0d46.jpg",
  papasAlt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f703d20d1634.png",
  papasAlt2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b04bd06697c8.jpg",
  cappuccino:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/768d4906486f.jpg",
  cafeAlt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d515c26dece7.jpg",
  cafeAlt2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/768d4906486f.jpg",
  colacionCarne:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/46e538eb12e6.png",
  colacionPollo:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/067239fb6d82.jpg",
  colacionAlt:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/e72829bda6c0.png",
  pure:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b96e8506ef5d.webp",
  papasSolas:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/525794b0c665.jpg",
};

// ====== Productos destacados (Recommended) ======
export const featuredProducts: FeaturedProduct[] = [
  {
    id: "italiano-churrasco",
    name: "Italiano",
    tagline: "El rey de los sándwiches",
    description:
      "Carne a la parrilla con palta cremosa, tomate fresco y mayonesa casera, todo en pan amasado recién horneado.",
    price: 5600,
    image: IMG.churrascoIt,
    imageAlt: "Churrasco italiano con palta, tomate y mayo",
    badge: "RECOMENDADO",
  },
  {
    id: "hamburguesa-italiana",
    name: "Hamburguesa Italiana",
    tagline: "La favorita de la casa",
    description:
      "Hamburguesa de carne jugosa con palta, tomate y mayonesa, pan tostado y el toque secreto de la casa.",
    price: 5600,
    image: IMG.churrascoAlt2,
    imageAlt: "Hamburguesa italiana con palta, tomate y mayo",
    badge: "Favorita",
  },
  {
    id: "completo-italiano",
    name: "Completo Italiano",
    tagline: "El clásico chileno",
    description:
      "Salchicha, palta cremosa, tomate fresco y mayonesa. El completo que nunca falla, hecho a tu manera.",
    price: 1000,
    image: IMG.completoIt,
    imageAlt: "Completo italiano con palta, tomate y mayo",
    badge: "Imperdible",
  },
  {
    id: "papas-grande",
    name: "Papas Fritas Grande",
    tagline: "Para compartir en la mesa",
    description:
      "Porción abundante de papas crujientes doradas con salsa de la casa. El acompañamiento perfecto para cualquier pedido.",
    price: 4000,
    image: IMG.papasLoaded,
    imageAlt: "Papas fritas grandes con salsa",
    badge: "Para Compartir",
  },
  {
    id: "capuccino",
    name: "Capuccino",
    tagline: "Para acompañar tu día",
    description:
      "Capuccino preparado en nuestra máquina de café del local. Espresso intenso con leche cremosa al vapor y espuma sedosa.",
    price: 2800,
    image: IMG.cappuccino,
    imageAlt: "Capuccino con espuma de leche",
    badge: "Máquina de Café",
  },
  {
    id: "pulpa-jugo",
    name: "Pulpa al Jugo",
    tagline: "La colación de la casa",
    description:
      "Pulpa de carne al jugo con ensalada surtida y pan con pebre. $5.500. Plato abundante y casero, como en casa.",
    price: 5500,
    image: IMG.colacionCarne,
    imageAlt: "Carne al jugo con arroz y ensalada",
    badge: "Recomendado",
  },
];

// ====== Categorías del menú (reorganizadas para mejor visualización) ======
// La categoría 01 (Churrascos y Hamburguesas) se divide en 2 pantallas:
//   01a: Churrascos (5 productos)
//   01b: Hamburguesas y Aves (4 productos)
// Las colaciones ahora son: 5 platos a $5.500 (incluye ensalada + pan y pebre)
// más agregados SIN precio (incluidos hasta 2)
export const menuBoards: MenuBoard[] = [
  {
    id: "churrascos",
    index: "01",
    title: "Churrascos",
    subtitle: "Carnes a la parrilla con pan amasado",
    accent: "orange",
    image: IMG.churrascoAlt,
    imageAlt: "Churrascos a la parrilla",
    items: [
      { name: "Solo", description: "Carne a la parrilla en pan amasado", price: 3300 },
      { name: "Barros Luco", description: "Carne y queso derretido", price: 4800 },
      { name: "Italiano", description: "Palta, tomate y mayonesa", price: 5600 },
      { name: "Chacarero", description: "Poroto verde, ají y tomate", price: 5600 },
    ],
  },
  {
    id: "hamburguesas-aves",
    index: "01",
    title: "Hamburguesas y Aves",
    subtitle: "Carnes a la parrilla con pan artesanal",
    accent: "violet",
    image: IMG.churrascoAlt2,
    imageAlt: "Hamburguesas y aves a la parrilla",
    items: [
      { name: "Hamburguesa Sola", description: "Hamburguesa de carne 120g", price: 3300 },
      { name: "Hamburguesa Italiana", description: "Carne, palta, tomate y mayo", price: 5600 },
      { name: "Ave Mayo", description: "Pollo con mayonesa", price: 2300 },
      { name: "Ave Palta", description: "Pollo con palta", price: 2700 },
      { name: "Ave Luco", description: "Pollo con queso derretido", price: 2700 },
    ],
  },
  {
    id: "completos-as",
    index: "02",
    title: "Completos y As",
    subtitle: "Tradicionales completos chilenos",
    accent: "orange",
    image: IMG.completoAlt2,
    imageAlt: "Completos tradicionales chilenos",
    items: [
      { name: "Completo Italiano", description: "Salchicha, palta, tomate y mayo", price: 1000 },
      { name: "ASS Italiano", description: "Doble salchicha con palta, tomate y mayo", price: 3000 },
      { name: "Dinámico", description: "Completo con salsa americana", price: 1700 },
      { name: "Hot Dog", description: "Salchicha con mayo y ketchup", price: 1000 },
    ],
  },
  {
    id: "sandwiches",
    index: "03",
    title: "Sándwiches",
    subtitle: "Sándwiches calientes y abundantes",
    accent: "violet",
    image: IMG.sandwichAlt,
    imageAlt: "Sándwiches calientes a la plancha",
    items: [
      { name: "Queso Caliente", description: "Pan con queso derretido", price: 1700 },
      { name: "Barros Jarpa", description: "Jamón y queso a la parrilla", price: 2000 },
      { name: "Pan Palta", description: "Pan amasado con palta", price: 1700 },
      { name: "Aliado Completo", description: "Palta, queso y jamón", price: 2700 },
    ],
  },
  {
    id: "para-picar",
    index: "04",
    title: "Para Picar",
    subtitle: "Papas y snacks para compartir",
    accent: "orange",
    image: IMG.papasAlt2,
    imageAlt: "Papas fritas y snacks para compartir",
    items: [
      { name: "Papas Fritas Grande", description: "Porción abundante con salsa", price: 4000 },
      { name: "Papas Fritas Chica", description: "Porción individual", price: 2500 },
      { name: "Salchipapa", description: "Papas fritas con salchicha", price: 2600 },
    ],
  },
  {
    id: "cafeteria",
    index: "05",
    title: "Cafetería",
    subtitle: "Café, té y bebidas calientes",
    accent: "violet",
    image: IMG.cafeAlt2,
    imageAlt: "Café, té y bebidas calientes",
    items: [
      { name: "Café Mediano", description: "Café americano recién hecho", price: 2200 },
      { name: "Café Express", description: "Espresso intenso", price: 1800 },
      { name: "Té", description: "Selección de tés calientes", price: 1000 },
      { name: "Capuccino", description: "Preparado en máquina de café del local", price: 2800 },
    ],
  },
  {
    id: "colaciones",
    index: "06",
    title: "Colaciones",
    subtitle: "Platos caseros del día",
    accent: "orange",
    image: IMG.colacionPollo,
    imageAlt: "Colaciones caseras con ensalada",
    note: "Cada colación incluye ensalada surtida, pan y pebre · Hasta 2 agregados a elección",
    items: [
      { name: "Pulpa al Jugo", description: "Carne al jugo casera", price: 5500 },
      { name: "Pollo Arvejado", description: "Pollo con salsa y arvejas", price: 5500 },
      { name: "Pollo Asado", description: "Pollo asado al horno", price: 5500 },
      { name: "Chuleta", description: "Chuleta de cerdo a la plancha", price: 5500 },
      { name: "Pechuga a la Plancha", description: "Pechuga de pollo grillada", price: 5500 },
    ],
  },
  {
    id: "agregados-colaciones",
    index: "06",
    title: "Agregados para Colaciones",
    subtitle: "Incluidos gratis · hasta 2 por colación",
    accent: "violet",
    image: IMG.pure,
    imageAlt: "Agregados: puré, arroz, papas fritas y papas mayo",
    note: "Cada colación incluye hasta 2 agregados gratis · Va con ensalada surtida y pan con pebre",
    items: [
      { name: "Puré", description: "Puré de papas casero", tag: "INCLUIDO" },
      { name: "Arroz", description: "Arroz blanco graneado", tag: "INCLUIDO" },
      { name: "Papas Fritas", description: "Crocantes y doradas", tag: "INCLUIDO" },
      { name: "Papas Mayo", description: "Papas con mayonesa", tag: "INCLUIDO" },
    ],
  },
];
