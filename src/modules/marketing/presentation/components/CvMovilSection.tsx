import type { CvMovilSection as CvMovilSectionEntity } from '../../domain/entities/CvMovilSection';

export function CvMovilSection({ section }: { section: CvMovilSectionEntity }) {
  return (
    <section className="cvmovil" id="cvmovil">
      <div className="cvmovil-inner">
        <div className="cvm-text">
          <span className="eyebrow">{section.eyebrow}</span>
          <h2>
            {section.titleStart}
            <span className="ital">{section.titleItalic}</span>
            {section.titlePunctuation}
          </h2>
          <p>{section.body}</p>
          <div className="cvm-feats">
            {section.features.map((feat) => (
              <div key={feat.label} className="f">
                <span className="l">{feat.label}</span>
                <span className="v">{feat.value}</span>
              </div>
            ))}
          </div>
          <div className="actions">
            <a
              className="btn btn-primary"
              href={section.primaryCta.href}
              {...(section.primaryCta.external ? { target: '_blank', rel: 'noopener' } : {})}
            >
              {section.primaryCta.label}
            </a>
            <a className="btn btn-ghost" href={section.ghostCta.href}>
              {section.ghostCta.label}
            </a>
          </div>
        </div>
        <div className="cvm-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={section.photoSrc} alt={section.photoAlt} />
        </div>
      </div>
    </section>
  );
}
