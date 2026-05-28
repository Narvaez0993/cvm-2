import type { TrustStat } from '../../domain/entities/TrustStat';

export const TRUST_STATS: readonly TrustStat[] = [
  { value: '12', label: 'Médicos en el equipo' },
  { value: '11', label: 'Servicios bajo un techo' },
  { value: '3', superscript: '+', label: 'Especialidades internas' },
  { value: '24', superscript: '/7', label: 'Urgencias & hospital' },
];
