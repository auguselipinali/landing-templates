function buildWhatsappLink(number, defaultMessage) {
  const cleanNumber = number.replace(/\D/g, '');
  const message = defaultMessage || 'Hola, me gustaría hacer una consulta.';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export default function LandingPage({ config }) {
  const {
    businessName,
    primaryColor,
    secondaryColor,
    accentColor,
    whatsappNumber,
    hero,
    benefits,
    services,
    testimonials,
    faqs,
    finalCta,
    footerText,
  } = config;

  const whatsappLink = buildWhatsappLink(
    whatsappNumber,
    `Hola, me gustaría recibir más información sobre tus servicios de ${businessName}.`,
  );

  return (
    <div
      className="page"
      style={
        {
          '--color-primary': primaryColor,
          '--color-secondary': secondaryColor,
          '--color-accent': accentColor,
        }
      }
    >
      {/* HERO */}
      <header className="hero">
        <div className="hero-content">
          <p className="hero-badge">{businessName}</p>
          <h1>{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>
          <div className="hero-actions">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary">
              {hero.buttonText}
            </a>
          </div>
        </div>
        {hero.imageSrc && (
          <div className="hero-image">
            <img src={hero.imageSrc} alt={hero.imageAlt || businessName} />
          </div>
        )}
      </header>

      {/* BENEFICIOS */}
      {benefits && benefits.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>¿Por qué elegirnos?</h2>
            <p>Beneficios concretos que vas a obtener al trabajar con {businessName}.</p>
          </div>
          <div className="grid-3">
            {benefits.map((b, idx) => (
              <article key={idx} className="card">
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SERVICIOS */}
      {services && services.length > 0 && (
        <section className="section section-alt">
          <div className="section-header">
            <h2>Servicios</h2>
            <p>Elegí la modalidad que mejor se adapta a tu negocio.</p>
          </div>
          <div className="grid-3">
            {services.map((s, idx) => (
              <article key={idx} className="card card-outline">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TESTIMONIOS */}
      {testimonials && testimonials.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>Lo que dicen nuestros clientes</h2>
          </div>
          <div className="testimonials">
            {testimonials.map((t, idx) => (
              <figure key={idx} className="testimonio">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>{t.author}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="section section-alt">
          <div className="section-header">
            <h2>Preguntas frecuentes</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f, idx) => (
              <details key={idx} className="faq-item">
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* CTA FINAL */}
      <section className="section cta-final">
        <h2>{finalCta.title}</h2>
        <p>{finalCta.description}</p>
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary">
          {finalCta.buttonText}
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>{footerText}</p>
      </footer>
    </div>
  );
}
