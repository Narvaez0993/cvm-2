export abstract class ValueObject<TProps> {
  protected readonly props: TProps;

  protected constructor(props: TProps) {
    this.props = Object.freeze({ ...(props as object) }) as TProps;
  }

  public equals(other: ValueObject<TProps> | null | undefined): boolean {
    if (!other) return false;
    if (this === other) return true;
    return shallowEqual(this.props, other.props);
  }
}

function shallowEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) {
    return false;
  }
  const aKeys = Object.keys(a as object);
  const bKeys = Object.keys(b as object);
  if (aKeys.length !== bKeys.length) return false;
  for (const key of aKeys) {
    const aVal = (a as Record<string, unknown>)[key];
    const bVal = (b as Record<string, unknown>)[key];
    if (aVal instanceof Date && bVal instanceof Date) {
      if (aVal.getTime() !== bVal.getTime()) return false;
      continue;
    }
    if (!Object.is(aVal, bVal)) return false;
  }
  return true;
}
