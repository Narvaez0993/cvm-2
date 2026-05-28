import type { MarketingContentRepository } from '../../domain/repositories/MarketingContentRepository';
import { HERO } from '../content/hero';
import { TRUST_STATS } from '../content/trustStats';
import { PILLARS } from '../content/pillars';
import { SERVICES } from '../content/services';
import { TEAM_GROUPS } from '../content/team';
import { TESTIMONIAL } from '../content/testimonial';
import { CVMOVIL_SECTION } from '../content/cvmovil';
import { URGENCIAS_CARD } from '../content/urgenciasCard';
import { CONTACT } from '../content/contact';
import { NAV_LINKS } from '../content/navLinks';

export class StaticMarketingContentRepository implements MarketingContentRepository {
  public async getHero() {
    return HERO;
  }
  public async getTrustStats() {
    return TRUST_STATS;
  }
  public async getPillars() {
    return PILLARS;
  }
  public async getServices() {
    return SERVICES;
  }
  public async getTeamGroups() {
    return TEAM_GROUPS;
  }
  public async getTestimonial() {
    return TESTIMONIAL;
  }
  public async getCvMovilSection() {
    return CVMOVIL_SECTION;
  }
  public async getUrgenciasCard() {
    return URGENCIAS_CARD;
  }
  public async getContact() {
    return CONTACT;
  }
  public async getNavLinks() {
    return NAV_LINKS;
  }
}
