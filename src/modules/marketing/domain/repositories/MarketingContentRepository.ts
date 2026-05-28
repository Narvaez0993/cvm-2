import type { Hero } from '../entities/Hero';
import type { TrustStat } from '../entities/TrustStat';
import type { Pillar } from '../entities/Pillar';
import type { Service } from '../entities/Service';
import type { TeamGroup } from '../entities/TeamGroup';
import type { Testimonial } from '../entities/Testimonial';
import type { CvMovilSection } from '../entities/CvMovilSection';
import type { UrgenciasCard } from '../entities/UrgenciasCard';
import type { NavLink } from '../entities/NavLink';
import type { ClinicContact } from '../value-objects/ClinicContact';

export interface MarketingContentRepository {
  getHero(): Promise<Hero>;
  getTrustStats(): Promise<readonly TrustStat[]>;
  getPillars(): Promise<readonly Pillar[]>;
  getServices(): Promise<readonly Service[]>;
  getTeamGroups(): Promise<readonly TeamGroup[]>;
  getTestimonial(): Promise<Testimonial>;
  getCvMovilSection(): Promise<CvMovilSection>;
  getUrgenciasCard(): Promise<UrgenciasCard>;
  getContact(): Promise<ClinicContact>;
  getNavLinks(): Promise<readonly NavLink[]>;
}
