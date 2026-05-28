import type { CvMovilSection } from '../../domain/entities/CvMovilSection';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetCvMovilSection {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<CvMovilSection> {
    return this.repository.getCvMovilSection();
  }
}
