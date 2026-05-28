export interface HeroCoFounder {
  readonly name: string;
  readonly role: string;
  readonly photoSrc: string;
  readonly photoAlt: string;
  readonly side: 'left' | 'main';
}

export interface Hero {
  readonly eyebrowText: string;
  readonly titleStart: string;
  readonly titleItalic: string;
  readonly titlePunctuation: string;
  readonly subtitle: string;
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly ghostCta: { readonly label: string; readonly href: string };
  readonly badge: string;
  readonly coFounders: readonly [HeroCoFounder, HeroCoFounder];
}
