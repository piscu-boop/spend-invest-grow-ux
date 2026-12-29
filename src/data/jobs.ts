/**
 * Puestos abiertos de /careers.
 *
 * Para publicar un puesto, agregalo a JOBS. Para cerrarlo, borralo. El `slug`
 * es el link para compartir (/careers/<slug>): no lo cambies una vez difundido.
 */

export interface JobContent {
  title: string;
  /** Una o dos frases: se ven en la lista de puestos. */
  summary: string;
  /** Datos cortos: dedicación, modalidad, ciudad. */
  tags: string[];
  intro: string[];
  sections: { heading: string; items: string[] }[];
  process: string;
  /** Qué pedirle a la persona que cuente en el mensaje. */
  question: string;
}

export interface Job {
  slug: string;
  es: JobContent;
  en: JobContent;
}

export const JOBS: Job[] = [
  {
    slug: "lider-integracion-tarjetas-bancos",
    es: {
      title: "Líder de Integración de Tarjetas y Bancos",
      summary: "Liderá de punta a punta la integración de nuestra tecnología con bancos y redes de tarjetas.",
      tags: ["Full-time"],
      intro: [
        "En UX Capital desarrollamos la tecnología que transforma consumo en inversión. Nuestro próximo paso es integrarnos con bancos y redes de tarjetas para escalarla a nivel global. Buscamos a quien lidere ese camino.",
        "Vas a trabajar en conjunto con Tecnología y Producto, y a sumar lo que hoy queremos incorporar: experiencia en el mundo de las tarjetas y la integración con bancos.",
      ],
      sections: [
        {
          heading: "Qué desafíos vas a encontrar",
          items: [
            "Liderar la integración de punta a punta: autorización, clearing, liquidación y conciliación.",
            "Conducir las certificaciones y la salida a producción.",
            "Ser la voz técnica de UX Capital ante bancos, procesadores y redes.",
            "Trabajar con Producto para definir cómo funciona la tarjeta dentro de las reglas de bancos y redes.",
            "Trabajar con Tecnología para convertir esos requisitos en especificaciones y casos de prueba.",
            "Anticipar lo que puede fallar (rechazos, reversos, contracargos, caídas) y definir cómo respondemos.",
          ],
        },
        {
          heading: "Qué esperamos de vos",
          items: [
            "Más de 5 años en emisión, procesamiento o redes de tarjetas.",
            "Haber lanzado o migrado al menos un producto de tarjeta.",
            "Haber participado en certificaciones con redes y en integraciones entre procesadores y bancos.",
            "Manejo práctico de ISO 8583 y archivos de clearing.",
            "Criterio para decidir con información incompleta y claridad para explicarlo.",
          ],
        },
        {
          heading: "Qué suma",
          items: [
            "Conocer el ecosistema de pagos argentino.",
            "Inglés para trabajar con documentación técnica.",
            "PCI DSS o ISO 27001.",
            "Experiencia en startups o equipos chicos.",
          ],
        },
        {
          heading: "Por qué sumarte",
          items: [
            "Vas a construir algo poco común, sobre una base que ya existe.",
            "Vas a tener autonomía real y trato directo con quienes deciden.",
            "Tu trabajo se va a notar: somos un equipo chico y este rol es central.",
          ],
        },
      ],
      process:
        "El proceso es corto y confidencial: una charla de 30 minutos y una conversación técnica con el equipo. ¿No cumplís con todo, pero lideraste integraciones de tarjetas? Queremos conocerte igual.",
      question: "¿Qué integración de tarjetas lideraste y cuál fue tu parte?",
    },
    en: {
      title: "Card and Bank Integration Lead",
      summary: "Lead the end-to-end integration of our technology with banks and card networks.",
      tags: ["Full-time"],
      intro: [
        "At UX Capital we build the technology that turns spending into investment. Our next step is integrating with banks and card networks to scale it globally. We're looking for the person to lead the way.",
        "You'll work alongside Technology and Product, bringing what we want to add today: experience in cards and bank integrations.",
      ],
      sections: [
        {
          heading: "What you'll take on",
          items: [
            "Lead the integration end to end: authorization, clearing, settlement and reconciliation.",
            "Drive certifications and the launch to production.",
            "Be UX Capital's technical voice with banks, processors and networks.",
            "Work with Product to define how the card operates within bank and network rules.",
            "Work with Technology to turn those requirements into specifications and test cases.",
            "Anticipate what can fail (declines, reversals, chargebacks, outages) and define how we respond.",
          ],
        },
        {
          heading: "What we expect from you",
          items: [
            "5+ years in card issuing, processing or networks.",
            "At least one card product launched or migrated.",
            "Hands-on participation in network certifications and processor-to-bank integrations.",
            "Working knowledge of ISO 8583 and clearing files.",
            "Sound judgment with incomplete information, and the clarity to explain it.",
          ],
        },
        {
          heading: "Nice to have",
          items: [
            "Knowledge of Argentina's payments ecosystem.",
            "English for working with technical documentation.",
            "PCI DSS or ISO 27001.",
            "Experience in startups or small teams.",
          ],
        },
        {
          heading: "Why join",
          items: [
            "You'll build something uncommon, on a foundation that already exists.",
            "You'll have real autonomy and work directly with decision makers.",
            "Your work will show: we're a small team and this role is central.",
          ],
        },
      ],
      process:
        "The process is short and confidential: a 30-minute call and a technical conversation with the team. Don't tick every box, but have led card integrations? We still want to meet you.",
      question: "Which card integration did you lead, and what was your part in it?",
    },
  },
];
