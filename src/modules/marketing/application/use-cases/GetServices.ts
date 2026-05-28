import type { Service } from '../../domain/entities/Service';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetServices {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<readonly Service[]> {
    return this.repository.getServices();
  }
}
