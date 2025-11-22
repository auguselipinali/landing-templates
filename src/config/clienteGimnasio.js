// src/config/clienteGimnasio.js
export const landingConfigGimnasio = {
  businessName: 'Gimnasio Fuerza & Energía',
  primaryColor: '#22C55E',       // Verde
  secondaryColor: '#020617',     // Fondo oscuro
  accentColor: '#F97316',        // Naranja detalle
  whatsappNumber: '5491122334455', // Cambiá por el número real

  hero: {
    title: 'Entrená mejor, no más tiempo',
    subtitle:
      'Planes personalizados, profesores atentos y un ambiente pensado para que no abandones a la primera semana.',
    buttonText: 'Quiero info por WhatsApp',
    imageAlt: 'Personas entrenando en un gimnasio moderno',
    imageSrc: null, // Ej: '/gym-hero.jpg' si después agregás una imagen en /public
  },

  benefits: [
    {
      title: 'Más consultas sin responder menos',
      description:
        'Tus futuros socios ven planes, horarios y precios antes de escribirte. Cuando llegan al WhatsApp, ya vienen decididos.',
    },
    {
      title: 'Un solo link para todo',
      description:
        'Ponés la landing en Instagram, WhatsApp, Google y en carteles del gym con QR.',
    },
    {
      title: 'Imagen profesional',
      description:
        'Mostrás fotos reales de tu gimnasio, testimonios y resultados para diferenciarte de la competencia.',
    },
  ],

  services: [
    {
      title: 'Musculación y fuerza',
      description:
        'Sala equipada con máquinas y pesos libres para todos los niveles.',
    },
    {
      title: 'Clases grupales',
      description:
        'Funcional, HIIT, localizada, stretching y más, con profesores que te corrigen y acompañan.',
    },
    {
      title: 'Planes personalizados',
      description:
        'Rutinas adaptadas a tu objetivo: bajar de peso, ganar masa muscular o mejorar rendimiento.',
    },
  ],

  testimonials: [
    {
      quote:
        'Antes recibíamos muchas preguntas por Instagram. Con la página, la gente ya llega sabiendo horarios y precios.',
      author: 'Diego – Dueño del gimnasio',
    },
    {
      quote:
        'Vi la página, me gustó el lugar y empecé. Hoy entreno 4 veces por semana y me siento muchísimo mejor.',
      author: 'Carolina – Socia desde 2024',
    },
  ],

  faqs: [
    {
      question: '¿Cómo se anotan los interesados?',
      answer:
        'En la landing ven planes y horarios, tocan el botón de WhatsApp y coordinan directamente con el gimnasio.',
    },
    {
      question: '¿La página se ve bien en el celular?',
      answer:
        'Sí, está pensada para que se vea perfecta en celular, que es desde donde más la van a abrir.',
    },
    {
      question: '¿Se pueden mostrar promociones y planes?',
      answer:
        'Claro, secciones específicas para mostrar promos por tiempo limitado, planes mensuales y packs.',
    },
  ],

  finalCta: {
    title: '¿Querés más gente entrenando en tu gimnasio?',
    description:
      'Una landing profesional convierte curiosos de Instagram en socios que piden precio y empiezan a entrenar.',
    buttonText: 'Quiero mi landing para el gimnasio',
  },

  footerText: '© 2025 Gimnasio Fuerza & Energía. Todos los derechos reservados.',
};
