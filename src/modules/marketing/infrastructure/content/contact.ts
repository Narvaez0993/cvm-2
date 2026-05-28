import { createClinicContact, type ClinicContact } from '../../domain/value-objects/ClinicContact';

export const CONTACT: ClinicContact = createClinicContact({
  pbx: '604 322 5188',
  direct: '604 408 4742',
  whatsapp: '322 513 3771',
  email: 'info@clinicaveterinariademedellin.com',
  instagramHandle: '@clinicaveterinariademedellin',
  address: {
    line1: 'Transversal 39B #79A-34',
    city: 'Laureles, Medellín',
  },
  hours: {
    weekdays: 'Lun a sáb · 7:00 – 20:00',
    weekends: 'Dom & festivos · 8:00 – 18:00',
  },
  copyrightYear: 2026,
});
