import { JOBS } from "./jobs";

/**
 * Título y descripción de cada página del sitio. Los usan la pestaña del
 * navegador y vite-static-pages.ts, que genera un HTML por página para Google
 * y las vistas previas. Al sumar una ruta en App.tsx hay que agregarla acá.
 */
export interface PageInfo {
  path: string;
  title: { es: string; en: string };
  description: string;
  /** Solo si la página muestra lo mismo que otra: la dirección principal. */
  canonical?: string;
}

const HOME: PageInfo = {
  path: "/",
  title: {
    es: "UX Capital — El estándar para invertir comprando",
    en: "UX Capital — The standard for investing by spending",
  },
  description: "Una nueva forma de invertir, sin ahorros. Pagando.",
};

const page = (path: string, es: string, en: string, description: string): PageInfo => ({
  path,
  title: { es: `${es} — UX Capital`, en: `${en} — UX Capital` },
  description,
});

export const PAGES: PageInfo[] = [
  HOME,
  { ...HOME, path: "/registro", canonical: "/" },
  page("/consumer", "Tus compras diarias, ahora generando rendimientos", "Your everyday purchases, now generating returns",
    "Pagás el mismo precio de siempre y el monto de tu compra se invierte automáticamente con UX Dual."),
  page("/merchant", "Comprá y vendé con UX Dual", "Buy and sell with UX Dual",
    "Reducí tus costos de procesamiento, impulsá tus ventas y fidelizá a tus clientes cobrando con UX Dual."),
  page("/manufacturer", "Promové la inclusión financiera en tu cadena de valor", "Financial inclusion for your value chain",
    "Sumá UX Dual a tu cadena de valor: fácil integración y cobros con QR, sin costos iniciales."),
  page("/press", "Prensa", "Press", "UX Capital en los medios: noticias destacadas."),
  page("/simuladores", "Simuladores", "Simulators",
    "Elegí la herramienta que mejor se adapta a tu situación y descubrí cómo UX Capital puede ayudarte."),
  page("/simulador", "Simulador personal", "Personal simulator",
    "Compará cuánto podés ganar en un mes usando UX Dual."),
  page("/comercios", "Simulador para comercios", "Business simulator",
    "Calculá cuánto podrías ahorrar cobrando con UX Dual versus los procesadores de pago tradicionales."),
  page("/campus", "UX Campus: tu educación financiera empieza acá", "UX Campus: your financial education starts here",
    "Módulos breves, concretos y evaluados para que puedas tomar mejores decisiones con tus finanzas."),
  page("/campus/modulo-01", "Módulo 01: Fundamentos de las Finanzas Personales", "Module 01: Fundamentals of Personal Finance",
    "El punto de partida para cualquier persona que quiera entender cómo funciona el dinero."),
  page("/campus/modulo-02", "Módulo 02: Planificación Financiera Personal", "Module 02: Personal Financial Planning",
    "Herramientas para construir tu presupuesto, definir objetivos y diseñar tu sistema financiero personal."),
  page("/campus/modulo-03", "Módulo 03: Construcción de Patrimonio", "Module 03: Building Wealth",
    "Qué es el patrimonio, cómo se construye y por qué es el verdadero objetivo de las finanzas personales."),
  page("/campus/modulo-04", "Módulo 04: ¿Invertir realmente vale la pena?", "Module 04: Is Investing Really Worth It?",
    "Evidencia histórica de los mercados financieros: índices, riesgo, rendimiento y por qué el largo plazo cambia todo."),
  page("/campus/modulo-05", "Módulo 05: ¿Cómo funciona un bono?", "Module 05: How Does a Bond Work?",
    "El principal instrumento de renta fija del mercado de capitales: emisión, precio, rendimiento y lectura de fichas técnicas."),
  page("/campus/modulo-06", "Módulo 06: ¿Cómo funciona una acción?", "Module 06: How Does a Stock Work?",
    "El principal instrumento de renta variable del mercado de capitales: emisión, cotización, rentabilidad y riesgos."),
  page("/campus/privacidad", "Política de Privacidad de UX Campus", "UX Campus Privacy Policy",
    "Qué datos usamos en UX Campus y en el sitio, para qué, y cómo pedir que los corrijamos o eliminemos."),
  page("/careers", "Careers", "Careers",
    "Construí con nosotros el estándar para invertir comprando. Mirá los puestos abiertos o dejanos tu perfil."),
  ...JOBS.map((job) => page(`/careers/${job.slug}`, job.es.title, job.en.title, job.es.summary)),
];
