import { User, Product } from './definitions';

export const USERS: User[] = [
  {
    "username": "admin",
    "password": "admin123",
    "rol": "admin"
  },
  {
    "username": "demo",
    "password": "demo123",
    "rol": "user"
  }
];

export let PRODUCTS: Product[] = [
  {
    "id": 1,
    "nombre": "Laptop Dell XPS",
    "descripcion": "Laptop de alto rendimiento con procesador i7",
    "precio": 1299.99,
    "stock": 10,
    "categoria": "Electrónica"
  },
  {
    "id": 2,
    "nombre": "Mouse Logitech",
    "descripcion": "Mouse inalámbrico ergonómico",
    "precio": 29.99,
    "stock": 50,
    "categoria": "Accesorios"
  },
  {
    "id": 3,
    "nombre": "Teclado Mecánico Keychron",
    "descripcion": "Teclado QMK/VIA con switches Gateron",
    "precio": 89.99,
    "stock": 25,
    "categoria": "Accesorios"
  },
  {
    "id": 4,
    "nombre": "Monitor LG UltraWide",
    "descripcion": "Monitor 34 pulgadas curvo para productividad",
    "precio": 450.00,
    "stock": 15,
    "categoria": "Monitores"
  },
  {
    "id": 5,
    "nombre": "SSD Samsung 1TB",
    "descripcion": "Disco de estado sólido NVMe M.2",
    "precio": 99.50,
    "stock": 100,
    "categoria": "Almacenamiento"
  },
  {
    "id": 6,
    "nombre": "Silla Ergonómica Herman Miller",
    "descripcion": "Silla de oficina de alta gama",
    "precio": 1500.00,
    "stock": 5,
    "categoria": "Mobiliario"
  },
  {
    "id": 7,
    "nombre": "Webcam Logitech C920",
    "descripcion": "Cámara web Full HD 1080p",
    "precio": 79.99,
    "stock": 40,
    "categoria": "Accesorios"
  },
  {
    "id": 8,
    "nombre": "Auriculares Sony WH-1000XM5",
    "descripcion": "Auriculares con cancelación de ruido",
    "precio": 399.00,
    "stock": 30,
    "categoria": "Audio"
  },
  {
    "id": 9,
    "nombre": "Router WiFi 6 TP-Link",
    "descripcion": "Router de alta velocidad para gaming",
    "precio": 120.00,
    "stock": 22,
    "categoria": "Redes"
  },
  {
    "id": 10,
    "nombre": "Mochila para Laptop SwissGear",
    "descripcion": "Mochila resistente al agua hasta 15.6 pulgadas",
    "precio": 55.80,
    "stock": 60,
    "categoria": "Accesorios"
  }
];
