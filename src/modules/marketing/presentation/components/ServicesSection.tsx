import type { Service } from '../../domain/entities/Service';

export function ServicesSection({ services }: { services: readonly Service[] }) {
  return (
    <section className="section servicios" id="servicios">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Nuestros servicios</span>
          <h2>
            Once cosas que sabemos hacer <span className="ital">muy bien</span>.
          </h2>
          <p>
            Cada servicio se presta dentro de la clínica, con personal y equipos propios. Sin
            remitir a tu mascota a ningún otro lugar.
          </p>
        </div>

        <div className="serv-grid">
          {services.map((service) => (
            <article
              key={service.title}
              className={['serv-card', `span-${service.span}`, service.featured && 'feat']
                .filter(Boolean)
                .join(' ')}
            >
              {service.tag ? <span className="tag">{service.tag}</span> : null}
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  style={
                    service.imageObjectPosition
                      ? { objectPosition: service.imageObjectPosition }
                      : undefined
                  }
                />
              </div>
              <div className="body">
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
