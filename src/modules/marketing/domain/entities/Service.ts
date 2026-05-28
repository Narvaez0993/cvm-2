export type ServiceSpan = 3 | 4 | 8;

export interface Service {
  readonly title: string;
  readonly body: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageObjectPosition?: string;
  readonly tag?: string;
  readonly span: ServiceSpan;
  readonly featured?: boolean;
}
