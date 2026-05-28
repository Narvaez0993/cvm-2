export interface UrgenciasPhone {
  readonly key: string;
  readonly value: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface UrgenciasCard {
  readonly label: string;
  readonly headlineStart: string;
  readonly headlineItalic: string;
  readonly headlinePunctuation: string;
  readonly phones: readonly UrgenciasPhone[];
}
