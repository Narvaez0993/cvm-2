import type { Pillar } from '../../domain/entities/Pillar';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetPillars {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<readonly Pillar[]> {
    return this.repository.getPillars();
  }
}
