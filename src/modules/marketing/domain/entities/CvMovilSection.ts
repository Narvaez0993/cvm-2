import type { CvMovilFeature } from './CvMovilFeature';

export interface CvMovilSection {
  readonly eyebrow: string;
  readonly titleStart: string;
  readonly titleItalic: string;
  readonly titlePunctuation: string;
  readonly body: string;
  readonly features: readonly CvMovilFeature[];
  readonly primaryCta: {
    readonly label: string;
    readonly href: string;
    readonly external?: boolean;
  };
  readonly ghostCta: { readonly label: string; readonly href: string };
  readonly photoSrc: string;
  readonly photoAlt: string;
}
