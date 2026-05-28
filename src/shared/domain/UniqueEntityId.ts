import { ValueObject } from './ValueObject';

export interface UniqueEntityIdProps {
  value: string;
}

export class UniqueEntityId extends ValueObject<UniqueEntityIdProps> {
  protected constructor(props: UniqueEntityIdProps) {
    super(props);
  }

  public get value(): string {
    return this.props.value;
  }

  public toString(): string {
    return this.props.value;
  }

  public static create(): UniqueEntityId {
    return new UniqueEntityId({ value: crypto.randomUUID() });
  }

  public static fromString(value: string): UniqueEntityId {
    if (!value || value.trim().length === 0) {
      throw new Error('UniqueEntityId requires a non-empty string');
    }
    return new UniqueEntityId({ value });
  }
}
