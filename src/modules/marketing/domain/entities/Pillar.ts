export type PillarIconVariant = 'teal' | 'lime' | 'rose' | 'cream';

export interface Pillar {
  readonly icon: string;
  readonly iconVariant: PillarIconVariant;
  readonly title: string;
  readonly body: string;
}
