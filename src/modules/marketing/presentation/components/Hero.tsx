import type { Hero as HeroEntity } from '../../domain/entities/Hero';

export function Hero({ hero }: { hero: HeroEntity }) {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-greeting">
          <span className="eyebrow">
            <span className="pulse" /> {hero.eyebrowText}
          </span>
        </div>

        <h1 className="hero-title">
          {hero.titleStart}
          <span className="ital">{hero.titleItalic}</span>
          {hero.titlePunctuation}
        </h1>

        <p className="hero-sub">{hero.subtitle}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </a>
          <a className="btn btn-ghost" href={hero.ghostCta.href}>
            {hero.ghostCta.label}
          </a>
        </div>

        <div className="hero-photo">
          <span className="badge">{hero.badge}</span>
          {hero.coFounders.map((coFounder) => (
            <div
              key={coFounder.name}
              className={coFounder.side === 'left' ? 'h-card h-side left' : 'h-card h-main'}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coFounder.photoSrc} alt={coFounder.photoAlt} />
              <span className="h-cap">
                <em>{coFounder.name}</em>
                <span>{coFounder.role}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
