import type { TeamGroup } from '../../domain/entities/TeamGroup';

export const TEAM_GROUPS: readonly TeamGroup[] = [
  {
    id: 'founders',
    layout: 'founders',
    label: 'Fundadores · Dirección médica',
    members: [
      {
        name: 'Dra. Tatiana Aguirre',
        role: 'Cofundadora · Imagenología',
        photoSrc: '/equipo-veterinarios/dra-tatiana-aguirre-fundadora.jpg',
        photoAlt: 'Dra. Tatiana Aguirre',
      },
      {
        name: 'Dr. Juan Esteban Jaramillo',
        role: 'Cofundador · Medicina interna',
        photoSrc: '/equipo-veterinarios/dr-juan-esteban-jaramillo-fundador.jpg',
        photoAlt: 'Dr. Juan Esteban Jaramillo',
      },
    ],
  },
  {
    id: 'specialists',
    layout: 'specialists',
    label: 'Especialistas internos',
    members: [
      {
        name: 'Dr. Juan Gonzalo Ochoa',
        role: 'Oncólogo veterinario',
        photoSrc: '/equipo-especialistas/juan-gonzalo-ochoa-oncologia.jpg',
        photoAlt: 'Dr. Juan Gonzalo Ochoa',
        specialtyTag: 'Oncología',
      },
      {
        name: 'Dra. Daniela Penagos',
        role: 'Anestesióloga',
        photoSrc: '/equipo-especialistas/daniela-penagos-anestesiologa.jpg',
        photoAlt: 'Dra. Daniela Penagos',
        specialtyTag: 'Anestesia',
      },
      {
        name: 'Dr. Nicolay Rojas',
        role: 'Cardiólogo',
        photoSrc: '/equipo-especialistas/nicolay-rojas-cardiologo.jpg',
        photoAlt: 'Dr. Nicolay Rojas',
        specialtyTag: 'Cardiología',
      },
    ],
  },
  {
    id: 'staff',
    layout: 'staff',
    label: 'Médicos veterinarios',
    members: [
      {
        name: 'Dr. Cristián Pulgarín',
        role: 'Médico veterinario',
        photoSrc: '/equipo-veterinarios/dr-cristian-pulgarin.jpg',
        photoAlt: 'Dr. Cristián Pulgarín',
      },
      {
        name: 'Dr. David S. Rueda',
        role: 'Médico veterinario',
        photoSrc: '/equipo-veterinarios/dr-david-steven-rueda.jpg',
        photoAlt: 'Dr. David Steven Rueda',
      },
      {
        name: 'Dr. Gustavo Moreno',
        role: 'Médico veterinario',
        photoSrc: '/equipo-veterinarios/dr-gustavo-moreno.jpg',
        photoAlt: 'Dr. Gustavo Moreno',
      },
      {
        name: 'Dra. Danna Caicedo',
        role: 'Médica veterinaria',
        photoSrc: '/equipo-veterinarios/dra-danna-caicedo.jpg',
        photoAlt: 'Dra. Danna Caicedo',
      },
      {
        name: 'Dra. Manuela Franco',
        role: 'Médica veterinaria',
        photoSrc: '/equipo-veterinarios/dra-manuela-franco.jpg',
        photoAlt: 'Dra. Manuela Franco',
      },
      {
        name: 'Dra. Melissa Arboleda',
        role: 'Médica veterinaria',
        photoSrc: '/equipo-veterinarios/dra-melissa-arboleda.jpg',
        photoAlt: 'Dra. Melissa Arboleda',
      },
      {
        name: 'Dra. Valeria Zúñiga',
        role: 'Médica veterinaria',
        photoSrc: '/equipo-veterinarios/dra-valeria-zuniga.jpg',
        photoAlt: 'Dra. Valeria Zúñiga',
      },
    ],
  },
];
