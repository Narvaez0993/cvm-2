import type { Hero } from '../../domain/entities/Hero';

export const HERO: Hero = {
  eyebrowText: 'Hoy abrimos a las 7:00 a.m. — atención sin cita en urgencias',
  titleStart: 'Aquí los recibimos ',
  titleItalic: 'con nombre',
  titlePunctuation: '.',
  subtitle:
    'No somos una tienda con consultorio. Somos doce médicos que conocen a tu mascota, su historia y la tuya. Con especialistas propios, urgencias 24/7 y un vehículo que llega hasta tu casa cuando ella no puede venir.',
  primaryCta: { label: 'Agendar consulta →', href: '#contacto' },
  ghostCta: { label: 'Conoce los servicios', href: '#servicios' },
  badge: 'Cofundadores',
  coFounders: [
    {
      name: 'Dra. Tatiana Aguirre',
      role: 'Cofundadora · Imagenología',
      photoSrc: '/equipo-veterinarios/dra-tatiana-aguirre-fundadora.jpg',
      photoAlt: 'Dra. Tatiana Aguirre',
      side: 'left',
    },
    {
      name: 'Dr. Juan Esteban Jaramillo',
      role: 'Cofundador · Medicina interna',
      photoSrc: '/equipo-veterinarios/dr-juan-esteban-jaramillo-fundador.jpg',
      photoAlt: 'Dr. Juan Esteban Jaramillo',
      side: 'main',
    },
  ],
};
