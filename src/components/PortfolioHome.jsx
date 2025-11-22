import { Link } from 'react-router-dom';

const WHATSAPP_NUMBER = '2644170265'; // TODO: cambiá por tu número real
const GITHUB_BASE = 'https://github.com/auguselipinali'; // TODO: cambiá por tu usuario real de GitHub

function buildWhatsappLink(message) {
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export default function PortfolioHome() {
  const whatsappLink = buildWhatsappLink(
    'Hola Augusto, vi tu portfolio y me gustaría hablar sobre un proyecto.'
  );

  return (
    <div className="page">
      {/* HERO */}
      <header className="hero">
        <div className="hero-content">
          <p className="hero-badge">Portfolio · Augusto Elipinali</p>
          <h1>Desarrollo soluciones para negocios reales</h1>
          <p className="hero-subtitle">
            Soy desarrollador de software. Construyo landing pages, planillas inteligentes y pequeños
            sistemas a medida para pymes que quieren vender más y organizarse mejor.
          </p>
          <div className="hero-actions">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Escribirme por WhatsApp
            </a>
            <a
              href={GITHUB_BASE}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Ver GitHub
            </a>
          </div>
        </div>
      </header>

      {/* SERVICIOS */}
      <section className="section">
        <div className="section-header">
          <h2>Qué puedo hacer por tu negocio</h2>
          <p>
            No vendo “páginas por vender”. El foco está en objetivos claros: más consultas, más turnos,
            mejor organización.
          </p>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>Landing pages enfocadas en conversión</h3>
            <p>
              Landings simples y profesionales para que tus clientes te entiendan rápido y te puedan
              escribir en un clic (WhatsApp, formulario, etc.).
            </p>
          </article>
          <article className="card">
            <h3>Planillas inteligentes</h3>
            <p>
              Planillas en Excel/Sheets con automatizaciones, resúmenes y paneles para que tengas
              control sobre ventas, stock y finanzas.
            </p>
          </article>
          <article className="card">
            <h3>Mini sistemas a medida</h3>
            <p>
              Proyectos con React, Node y bases de datos para reservas, dashboards y paneles de gestión
              adaptados a tu negocio.
            </p>
          </article>
        </div>
      </section>

      {/* PROYECTOS DESTACADOS */}
      <section className="section section-alt">
        <div className="section-header">
          <h2>Proyectos destacados</h2>
          <p className="section-subtitle">
            Algunos ejemplos concretos que ya tengo listos para mostrar y adaptar a cada cliente.
          </p>
        </div>

        <div className="project-grid">
          {/* Landings por rubro */}
          <article className="card">
            <h3>Landings para servicios de belleza y bienestar</h3>
            <p>
              Landings diseñadas para convertir seguidores de redes en turnos concretos, con foco en
              WhatsApp y uso desde el celular.
            </p>
            <div className="chips">
              <span className="chip">Peluquería</span>
              <span className="chip">Estética</span>
            </div>
            <div className="project-card-actions">
              <Link to="/peluqueria" className="btn btn-light">
                Ver demo peluquería
              </Link>
              <Link to="/estetica" className="btn btn-light">
                Ver demo estética
              </Link>
            </div>
          </article>

          <article className="card">
            <h3>Landings para negocios deportivos</h3>
            <p>
              Página única donde el gimnasio explica planes, horarios y beneficios, y el usuario
              termina hablando por WhatsApp ya decidido.
            </p>
            <div className="chips">
              <span className="chip">Gimnasio</span>
              <span className="chip">Planes</span>
            </div>
            <div className="project-card-actions">
              <Link to="/gimnasio" className="btn btn-light">
                Ver demo gimnasio
              </Link>
            </div>
          </article>

          {/* Distribuidora Molinero */}
          <article className="card">
            <h3>Landing mayorista para Distribuidora Molinero</h3>
            <p>
              Propuesta pensada para mayoristas de peluquería y cosmética que necesitan presentar
              catálogo, condiciones de compra y lista mayorista.
            </p>
            <div className="chips">
              <span className="chip">Mayorista</span>
              <span className="chip">Peluquería</span>
              <span className="chip">Cosmética</span>
            </div>
            <div className="project-card-actions">
              <Link to="/molinero" className="btn btn-light">
                Ver demo Molinero
              </Link>
            </div>
          </article>

          {/* Proyecto técnico */}
          <article className="card">
            <h3>Proyecto full stack con usuarios y panel</h3>
            <p>
              Sistema con backend en Node/MongoDB y frontend en React, con roles de usuario/admin y
              manejo de datos en tiempo real (proyecto académico aprovechable para negocios).
            </p>
            <div className="chips">
              <span className="chip">React</span>
              <span className="chip">Node</span>
              <span className="chip">MongoDB</span>
            </div>
            <div className="project-card-actions">
              <a
                href={`${GITHUB_BASE}/trabajo-final-backend`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-light"
              >
                Ver código backend
              </a>
              <a
                href={`${GITHUB_BASE}/trabajo-final-frontend`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-light"
              >
                Ver código frontend
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* SOBRE MÍ */}
      <section className="section">
        <div className="section-header">
          <h2>Sobre mí</h2>
        </div>
        <p style={{ fontSize: '14px', color: '#d1d5db', maxWidth: 720 }}>
          Soy Augusto Elipinali, estudiante de desarrollo de software y con mentalidad emprendedora.
          Trabajo con tecnologías como React, Node.js, MongoDB, Java y C, y me enfoco en transformar eso
          en soluciones concretas para negocios: landings que venden, planillas que ordenan y sistemas que
          ahorran tiempo.
        </p>
      </section>

      {/* CONTACTO */}
      <section className="section section-alt">
        <div className="section-header">
          <h2>Hablemos de tu proyecto</h2>
          <p className="section-subtitle">
            Si tenés una idea, un negocio que ya funciona o simplemente querés ordenar mejor tus
            números, podemos ver qué solución encaja mejor.
          </p>
        </div>
        <div className="contact-list">
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary">
            Escribirme por WhatsApp
          </a>
          <a href="mailto:augustoelipinali10@gmail.com" className="btn btn-light">
            Enviar email
          </a>
          <a href={GITHUB_BASE} target="_blank" rel="noreferrer" className="btn btn-light">
            Ver GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
