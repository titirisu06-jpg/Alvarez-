export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  km: number;
  price: number;
  currency: string;
  image: string;
  gallery: string[];
  category: string;
  transmission: string;
  fuel: string;
  engine: string;
  description: string;
}

export const vehicles: Vehicle[] = [
  {
    id: "1",
    make: "BMW",
    model: "Serie 3 330i M Sport",
    year: 2023,
    km: 15000,
    price: 85000,
    currency: "USD",
    image: "https://images.unsplash.com/photo-1555353540-64fd8b028b17?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1555353540-64fd8b028b17?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Premium",
    transmission: "Automática 8v",
    fuel: "Nafta",
    engine: "2.0T 258cv",
    description: "Estado inmaculado. Único dueño. Service oficial al día. Paquete M Sport completo interior y exterior. Llantas 19\", techo solar, tapizado de cuero Vernasca, sistema de sonido Harman Kardon."
  },
  {
    id: "2",
    make: "Audi",
    model: "A3 Sportback 40 TFSI",
    year: 2022,
    km: 28000,
    price: 48000,
    currency: "USD",
    image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Autos",
    transmission: "S tronic 7v",
    fuel: "Nafta",
    engine: "2.0T 190cv",
    description: "Excelente estado general. Versión tope de gama con Virtual Cockpit, techo panorámico, faros Matrix LED, y paquete S line interior."
  },
  {
    id: "3",
    make: "Mercedes-Benz",
    model: "GLC 300 4MATIC",
    year: 2024,
    km: 5000,
    price: 115000,
    currency: "USD",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "SUV",
    transmission: "9G-TRONIC",
    fuel: "Nafta Mild-Hybrid",
    engine: "2.0T 258cv",
    description: "Unidad casi 0KM. Tracción integral 4MATIC. Pantalla central de 11.9\", iluminación ambiental de 64 colores, paquete AMG Line."
  },
  {
    id: "4",
    make: "Volkswagen",
    model: "Amarok V6 Extreme",
    year: 2023,
    km: 45000,
    price: 52000,
    currency: "USD",
    image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Pick-ups",
    transmission: "Automática 8v",
    fuel: "Diesel",
    engine: "3.0 V6 258cv",
    description: "La pick-up más potente del segmento. Asientos ErgoComfort, llantas Talca de 20\", barra deportiva, lona marítima original."
  },
  {
    id: "5",
    make: "Toyota",
    model: "Hilux SRX 4x4",
    year: 2024,
    km: 12000,
    price: 55000,
    currency: "USD",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Pick-ups",
    transmission: "Automática 6v",
    fuel: "Diesel",
    engine: "2.8 204cv",
    description: "Confiabilidad absoluta. Toyota Safety Sense, audio JBL, asientos ventilados, cámara 360. En garantía oficial."
  },
  {
    id: "6",
    make: "Porsche",
    model: "Macan S",
    year: 2021,
    km: 35000,
    price: 135000,
    currency: "USD",
    image: "https://images.unsplash.com/photo-1503376713259-87858d895861?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1503376713259-87858d895861?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Premium",
    transmission: "PDK 7v",
    fuel: "Nafta",
    engine: "3.0 V6 354cv",
    description: "Deportividad y lujo en formato SUV. Suspensión neumática PASM, escape deportivo, Sport Chrono Package, llantas RS Spyder 20\"."
  }
];
