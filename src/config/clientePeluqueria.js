// src/config/clientePeluqueria.js
export const landingConfigPeluqueria = {
  businessName: 'Peluquería Brillo & Estilo',
  primaryColor: '#EC4899',      // Rosa fuerte
  secondaryColor: '#0F172A',    // Fondo oscuro
  accentColor: '#FACC15',       // Amarillo
  whatsappNumber: '5491122334455', // Cambiá por el número real

  hero: {
    title: 'Dale a tu pelo el cuidado que se merece',
    subtitle:
      'Turnos rápidos, estilos modernos y un servicio pensado para que salgas mejor de lo que entraste.',
    buttonText: 'Reservar turno por WhatsApp',
    imageAlt: 'Cliente en peluquería recibiendo un corte de pelo profesional',
    imageSrc: null, // Ej: '/peluqueria-hero.jpg' si después agregás una imagen en /public
  },

  benefits: [
    {
      title: 'Más turnos todos los días',
      description:
        'Una página simple para que tus clientes reserven en segundos desde el celular.',
    },
    {
      title: 'Imagen profesional',
      description:
        'Mostrá tus mejores trabajos, reseñas y servicios en un solo lugar.',
    },
    {
      title: 'Todo concentrado',
      description:
        'Un solo link para Instagram, WhatsApp, Facebook y Google. Fácil de compartir.',
    },
  ],

  services: [
    {
      title: 'Cortes y peinados',
      description:
        'Cortes clásicos, modernos y peinados para eventos especiales.',
    },
    {
      title: 'Color y mechas',
      description:
        'Técnicas de color, reflejos, balayage y correcciones de color.',
    },
    {
      title: 'Tratamientos capilares',
      description:
        'Nutrición, hidratación, keratina y tratamientos anti-frizz.',
    },
  ],

  testimonials: [
    {
      quote:
        'Saqué turno desde el celu en un minuto. Llegué, me atendieron en horario y salí encantada con el corte.',
      author: 'Luciana R. – Cliente habitual',
    },
    {
      quote:
        'Desde que compartimos la página en Instagram, nos escriben muchos clientes nuevos para reservar.',
      author: 'María – Dueña de la peluquería',
    },
  ],

  faqs: [
    {
      question: '¿Cómo reservan los clientes?',
      answer:
        'Tocan el botón de WhatsApp, eligen día y horario, y coordinan directamente con vos. Simple y rápido.',
    },
    {
      question: '¿La página se ve bien en el celular?',
      answer:
        'Sí, está pensada primero para celular y también se adapta a tablets y computadoras.',
    },
    {
      question: '¿Puedo cambiar precios y servicios después?',
      answer:
        'Sí, podés pedirme actualizaciones de textos, servicios o promos cuando lo necesites.',
    },
  ],

  finalCta: {
    title: '¿Querés más turnos reservados y menos mensajes perdidos?',
    description:
      'Tener una landing profesional para tu peluquería es como tener una vidriera abierta 24/7. Empezamos hoy mismo.',
    buttonText: 'Quiero mi página para la peluquería',
  },

  footerText: '© 2025 Peluquería Brillo & Estilo. Todos los derechos reservados.',
};
