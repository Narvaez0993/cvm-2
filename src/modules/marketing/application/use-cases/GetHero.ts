import type { Hero } from '../../domain/entities/Hero';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetHero {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<Hero> {
    return this.repository.getHero();
  }
}
