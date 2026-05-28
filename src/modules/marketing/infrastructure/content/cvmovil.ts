import type { CvMovilSection } from '../../domain/entities/CvMovilSection';

export const CVMOVIL_SECTION: CvMovilSection = {
  eyebrow: 'Nuevo servicio · CVMóvil',
  titleStart: 'Vamos por ',
  titleItalic: 'tu mascota',
  titlePunctuation: '.',
  body: 'Si está recién operada, tiene miedo al carro o no tienes cómo traerla, nosotros vamos. CVMóvil es nuestro vehículo clínico propio, manejado por personal de la clínica.',
  features: [
    { label: 'Cobertura', value: 'Medellín & Valle de Aburrá' },
    { label: 'Reserva', value: 'WhatsApp · 4 h antes' },
    { label: 'Acompañamiento', value: 'Personal CVM en cada viaje' },
    { label: 'Tarifa', value: 'Según distancia' },
  ],
  primaryCta: {
    label: 'Reservar por WhatsApp →',
    href: 'https://wa.me/573225133771',
    external: true,
  },
  ghostCta: { label: 'Llamar a recepción', href: 'tel:+576044084742' },
  photoSrc: '/servicios/cvmovil-transporte.jpg',
  photoAlt: 'CVMóvil',
};
