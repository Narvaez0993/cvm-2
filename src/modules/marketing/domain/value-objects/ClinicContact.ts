export interface ClinicContact {
  readonly pbx: string;
  readonly direct: string;
  readonly whatsapp: string;
  readonly email: string;
  readonly instagramHandle: string;
  readonly address: {
    readonly line1: string;
    readonly city: string;
  };
  readonly hours: {
    readonly weekdays: string;
    readonly weekends: string;
  };
  readonly copyrightYear: number;
}

export function createClinicContact(props: ClinicContact): ClinicContact {
  if (!/^[\d\s]+$/.test(props.pbx)) {
    throw new Error(`ClinicContact: invalid PBX phone "${props.pbx}"`);
  }
  if (!/^[\d\s]+$/.test(props.direct)) {
    throw new Error(`ClinicContact: invalid direct phone "${props.direct}"`);
  }
  if (!/^[\d\s]+$/.test(props.whatsapp)) {
    throw new Error(`ClinicContact: invalid WhatsApp "${props.whatsapp}"`);
  }
  if (!props.email.includes('@')) {
    throw new Error(`ClinicContact: invalid email "${props.email}"`);
  }
  return Object.freeze({
    ...props,
    address: Object.freeze({ ...props.address }),
    hours: Object.freeze({ ...props.hours }),
  });
}

export function whatsappLink(contact: ClinicContact): string {
  return `https://wa.me/57${contact.whatsapp.replace(/\D/g, '')}`;
}

export function telLink(phone: string): string {
  return `tel:+57${phone.replace(/\D/g, '')}`;
}
