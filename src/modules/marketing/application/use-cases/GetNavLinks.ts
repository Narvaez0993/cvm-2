import type { NavLink } from '../../domain/entities/NavLink';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetNavLinks {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<readonly NavLink[]> {
    return this.repository.getNavLinks();
  }
}
