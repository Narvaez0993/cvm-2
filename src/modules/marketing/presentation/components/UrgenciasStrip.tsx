import type { UrgenciasCard } from '../../domain/entities/UrgenciasCard';

export function UrgenciasStrip({ card }: { card: UrgenciasCard }) {
  return (
    <section>
      <div className="urgencias-card">
        <span className="urg-pulse" />
        <div className="urg-text">
          <span className="lbl">{card.label}</span>
          <span className="h">
            {card.headlineStart}
            <span className="ital">{card.headlineItalic}</span>
            {card.headlinePunctuation}
          </span>
        </div>
        <div className="urg-phones">
          {card.phones.map((phone) => (
            <a
              key={phone.key}
              href={phone.href}
              {...(phone.external ? { target: '_blank', rel: 'noopener' } : {})}
            >
              <span className="k">{phone.key}</span>
              <span className="v">{phone.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
