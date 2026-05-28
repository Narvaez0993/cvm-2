import type { UrgenciasCard } from '../../domain/entities/UrgenciasCard';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetUrgenciasCard {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<UrgenciasCard> {
    return this.repository.getUrgenciasCard();
  }
}
