import type { Testimonial } from '../../domain/entities/Testimonial';
import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';

export class GetTestimonial {
  public constructor(private readonly repository: MarketingContentRepository) {}

  public async execute(): Promise<Testimonial> {
    return this.repository.getTestimonial();
  }
}
