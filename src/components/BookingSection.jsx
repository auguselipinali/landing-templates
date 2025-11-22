import React from "react";

const BookingSection = () => {
  return (
    <section id="reservar-turno" className="booking-section">
      <div className="booking-container">
        <h2 className="booking-title">Reservá tu turno online</h2>
        <p className="booking-subtitle">
          Completá el formulario y tu turno se carga automáticamente en la agenda
          del salón. Vas a recibir un correo de confirmación con todos los datos.
        </p>

        <div className="booking-form-wrapper">
          <iframe
            title="Formulario de reserva de turnos"
            src="https://docs.google.com/forms/d/e/1FAIpQLSeDjRAYhM5TiIdSnm7cMAkv3rb_uSgoGC2SKN_y6bSDsQ_iqA/viewform?embedded=true"
            width="100%"
            height="900"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
          >
            Cargando…
          </iframe>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
