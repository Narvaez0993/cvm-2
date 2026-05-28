import type { ClinicContact } from '../../domain/value-objects/ClinicContact';

export function Footer({ contact }: { contact: ClinicContact }) {
  return (
    <footer className="foot">
      <div className="mark">
        Clínica Veterinaria <em>de Medellín</em>
      </div>
      <div>© {contact.copyrightYear} CVM · Laureles, Medellín · Hecho con cuidado</div>
    </footer>
  );
}
