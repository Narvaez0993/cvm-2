import type { Pillar } from '../../domain/entities/Pillar';

export function PillarsSection({ pillars }: { pillars: readonly Pillar[] }) {
  return (
    <section className="section">
      <div className="promises" id="promesas">
        <div className="section-head">
          <span className="eyebrow">Por qué CVM</span>
          <h2>
            Esto es lo que <span className="ital">nos hace distintos</span>.
          </h2>
          <p>
            Cuatro cosas que no vas a encontrar en cualquier veterinaria. Y que cambian todo cuando
            tu mascota más nos necesita.
          </p>
        </div>
        <div className="promise-grid">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="promise">
              <div className="ico">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
