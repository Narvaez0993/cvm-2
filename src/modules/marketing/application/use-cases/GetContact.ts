import type { ClinicContact } from '../../domain/value-objects/ClinicContact';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetContact {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<ClinicContact> {
    return this.repository.getContact();
  }
}
