import type { Pillar } from '../../domain/entities/Pillar';

export const PILLARS: readonly Pillar[] = [
  {
    icon: '✦',
    iconVariant: 'teal',
    title: 'Todo bajo un mismo techo',
    body: 'Diagnóstico, laboratorio, cirugía, hospitalización y farmacia. Sin que tengas que ir a otro lado.',
  },
  {
    icon: '⚘',
    iconVariant: 'lime',
    title: 'Especialistas propios',
    body: 'Oncología, cardiología y anestesia con médicos especializados que atienden en nuestra clínica.',
  },
  {
    icon: '◔',
    iconVariant: 'rose',
    title: 'Cirugía mínimamente invasiva',
    body: 'Laparoscopia para que tu mascota se recupere en horas, no en semanas. Menos dolor, menos hospitalización.',
  },
  {
    icon: '→',
    iconVariant: 'cream',
    title: 'Llegamos hasta donde estés',
    body: 'CVMóvil es nuestro vehículo propio. Recogemos a tu mascota y la traemos a la clínica cuando no puede venir.',
  },
];
