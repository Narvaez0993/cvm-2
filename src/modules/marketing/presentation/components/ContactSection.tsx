import {
  type ClinicContact,
  telLink,
  whatsappLink,
} from '../../domain/value-objects/ClinicContact';

export function ContactSection({ contact }: { contact: ClinicContact }) {
  return (
    <section className="section contacto" id="contacto">
      <div className="contact-card">
        <div>
          <span className="eyebrow">Visítanos</span>
          <h2>
            Tu primera visita <span className="ital">empieza aquí</span>.
          </h2>
          <p className="lede">
            Atendemos consulta agendada y urgencias 24/7. Si es la primera vez, te pedimos llegar 10
            minutos antes para abrir la historia clínica de tu mascota.
          </p>
          <div className="actions">
            <a className="btn btn-accent" href={whatsappLink(contact)}>
              Escríbenos por WhatsApp →
            </a>
            <a className="btn btn-light" href={telLink(contact.pbx)}>
              Llamar
            </a>
          </div>
        </div>

        <div className="contact-info">
          <div className="ci-block">
            <span className="k">Dirección</span>
            <span className="v">
              {contact.address.line1}
              <br />
              {contact.address.city}
            </span>
          </div>
          <div className="ci-block">
            <span className="k">Horario</span>
            <span className="v small">
              {contact.hours.weekdays}
              <br />
              {contact.hours.weekends}
            </span>
          </div>
          <div className="ci-block">
            <span className="k">WhatsApp</span>
            <span className="v mono">{contact.whatsapp}</span>
          </div>
          <div className="ci-block">
            <span className="k">Email</span>
            <span className="v small">
              info@clinicaveterinaria
              <br />
              demedellin.com
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
