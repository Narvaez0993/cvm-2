import type { TrustStat } from '../../domain/entities/TrustStat';

export function TrustStrip({ stats }: { stats: readonly TrustStat[] }) {
  return (
    <div className="trust">
      <div className="trust-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="trust-item">
            <span className="n">
              {stat.value}
              {stat.superscript ? <sup>{stat.superscript}</sup> : null}
            </span>
            <span className="l">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
