// src/data/products.js
import iphone from "../assets/iphone.jpg";
import audifonos from "../assets/audifonos.jpg";
import teclado from "../assets/teclado.jpg";
import monitor from "../assets/monitor.jpg";

export const PRODUCTS = [
  {
    id: "1",
    title: "iPhone 13",
    price: 2500000,
    image: iphone,
    description: "iPhone 13 128GB. Excelente estado.",
  },
  {
    id: "2",
    title: "Audífonos Bluetooth",
    price: 120000,
    image: audifonos,
    description: "Audífonos inalámbricos con cancelación de ruido.",
  },
  {
    id: "3",
    title: "Teclado Mecánico",
    price: 180000,
    image: teclado,
    description: "Switches mecánicos, ideal para gaming y programación.",
  },
  {
    id: "4",
    title: "Monitor 24''",
    price: 650000,
    image: monitor,
    description: "Monitor Full HD 24 pulgadas, 75Hz.",
  },
];
