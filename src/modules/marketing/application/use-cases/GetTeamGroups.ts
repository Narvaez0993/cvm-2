import type { TeamGroup } from '../../domain/entities/TeamGroup';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetTeamGroups {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<readonly TeamGroup[]> {
    return this.repository.getTeamGroups();
  }
}
