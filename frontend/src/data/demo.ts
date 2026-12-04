import strawberry from "../assets/strawberry-yogurt.jpg";
import natural from "../assets/natural-yogurt.jpg";
import mango from "../assets/mango-yogurt.jpg";

// Fixtures only. Replace this module with a REST adapter when the real backend is connected.
export interface Product {
  id: string;
  name: string;
  flavor: string;
  size: string;
  price: number;
  wholesale: number;
  stock: number;
  image: string;
  tag: string;
}
export const DEMO_RATE = 48.5;
export const demoProducts: Product[] = [
  {
    id: "fresa-250",
    name: "Yogur de fresa",
    flavor: "Fresa",
    size: "250 ml",
    price: 2.5,
    wholesale: 2.1,
    stock: 48,
    image: strawberry,
    tag: "Más vendido",
  },
  {
    id: "natural-250",
    name: "Yogur natural",
    flavor: "Natural",
    size: "250 ml",
    price: 2.2,
    wholesale: 1.85,
    stock: 64,
    image: natural,
    tag: "Sin azúcar añadida",
  },
  {
    id: "mango-250",
    name: "Yogur de mango",
    flavor: "Mango",
    size: "250 ml",
    price: 2.75,
    wholesale: 2.3,
    stock: 32,
    image: mango,
    tag: "Favorito de temporada",
  },
  {
    id: "fresa-1000",
    name: "Yogur de fresa familiar",
    flavor: "Fresa",
    size: "1 litro",
    price: 7.5,
    wholesale: 6.4,
    stock: 18,
    image: strawberry,
    tag: "Para compartir",
  },
  {
    id: "natural-1000",
    name: "Yogur natural familiar",
    flavor: "Natural",
    size: "1 litro",
    price: 6.8,
    wholesale: 5.8,
    stock: 24,
    image: natural,
    tag: "Formato familiar",
  },
  {
    id: "mango-1000",
    name: "Yogur de mango familiar",
    flavor: "Mango",
    size: "1 litro",
    price: 8,
    wholesale: 6.8,
    stock: 0,
    image: mango,
    tag: "Agotado",
  },
];
export const orderStates = [
  "Pendiente de pago",
  "Pago enviado",
  "Pago confirmado",
  "En preparación",
  "Listo para entrega",
  "En camino",
  "Entregado",
  "Cancelado",
] as const;
export const demoOrders = [
  {
    id: "YM-1048",
    client: "María González",
    items: 12,
    total: 28.2,
    state: "Pago enviado",
    address: "Av. Francisco de Miranda, Los Palos Grandes",
    phone: "+58 412 000 0001",
  },
  {
    id: "YM-1047",
    client: "Carlos Pérez",
    items: 8,
    total: 22,
    state: "En preparación",
    address: "Av. Principal de La Castellana, Caracas",
    phone: "+58 412 000 0002",
  },
  {
    id: "YM-1046",
    client: "Ana Rodríguez",
    items: 6,
    total: 17,
    state: "En camino",
    address: "Av. Luis Roche, Altamira, Caracas",
    phone: "+58 412 000 0003",
  },
];
export const demoAnnouncements = [
  {
    title: "Más yogur, mejor precio",
    category: "Al mayor",
    text: "Lleva 12 unidades o más de un mismo producto y disfruta nuestro precio al mayor.",
    date: "30 noviembre 2026",
  },
  {
    title: "¡Hola, Caracas!",
    category: "Novedades",
    text: "Ya llegamos a Chacao, Altamira, Los Palos Grandes y La Castellana. Frescura hasta tu puerta.",
    date: "28 noviembre 2026",
  },
  {
    title: "Un nuevo favorito: mango",
    category: "Temporada",
    text: "Cremoso, frutal y hecho con mango. Descubre nuestro sabor de temporada.",
    date: "25 noviembre 2026",
  },
];
