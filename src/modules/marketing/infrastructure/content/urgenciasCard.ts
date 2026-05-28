import type { UrgenciasCard } from '../../domain/entities/UrgenciasCard';

export const URGENCIAS_CARD: UrgenciasCard = {
  label: 'Urgencias',
  headlineStart: '¿Una emergencia ',
  headlineItalic: 'ahora mismo',
  headlinePunctuation: '?',
  phones: [
    { key: 'Directo', value: '604 408 4742', href: 'tel:+576044084742' },
    {
      key: 'WhatsApp',
      value: '+57 322 513 3771',
      href: 'https://wa.me/573225133771',
      external: true,
    },
    { key: 'PBX', value: '604 322 5188', href: 'tel:+576043225188' },
  ],
};
