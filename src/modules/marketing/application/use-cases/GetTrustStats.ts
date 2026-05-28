import type { TrustStat } from '../../domain/entities/TrustStat';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetTrustStats {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<readonly TrustStat[]> {
    return this.repository.getTrustStats();
  }
}
