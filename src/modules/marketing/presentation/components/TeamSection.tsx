import type { TeamGroup } from '../../domain/entities/TeamGroup';
import type { TeamMember } from '../../domain/entities/TeamMember';

function FounderCard({ member }: { member: TeamMember }) {
  return (
    <article className="founder">
      <div className="ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={member.photoSrc} alt={member.photoAlt} />
      </div>
      <div className="name">{member.name}</div>
      <div className="role">{member.role}</div>
    </article>
  );
}

function MedicPill({ member }: { member: TeamMember }) {
  return (
    <article className="medic-pill">
      <div className="ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={member.photoSrc} alt={member.photoAlt} />
        {member.specialtyTag ? <span className="specialty-tag">{member.specialtyTag}</span> : null}
      </div>
      <div className="info">
        <div className="name">{member.name}</div>
        <div className="role">{member.role}</div>
      </div>
    </article>
  );
}

export function TeamSection({ groups }: { groups: readonly TeamGroup[] }) {
  return (
    <section className="section equipo" id="equipo">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Nuestro equipo</span>
          <h2>
            Doce médicos que <span className="ital">aman lo que hacen</span>.
          </h2>
          <p>
            Cada uno con su historia, su especialidad y su forma de tratar a tu mascota. Pero todos
            con un mismo criterio clínico.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.id} className="equipo-group">
            <div className="equipo-group-label">{group.label}</div>
            <div className={`equipo-${group.layout}`}>
              {group.members.map((member) =>
                group.layout === 'founders' ? (
                  <FounderCard key={member.name} member={member} />
                ) : (
                  <MedicPill key={member.name} member={member} />
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
