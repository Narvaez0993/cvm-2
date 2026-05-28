import { StaticMarketingContentRepository } from '@/modules/marketing/infrastructure/repositories/StaticMarketingContentRepository';
import { GetHero } from '@/modules/marketing/application/use-cases/GetHero';
import { GetTrustStats } from '@/modules/marketing/application/use-cases/GetTrustStats';
import { GetPillars } from '@/modules/marketing/application/use-cases/GetPillars';
import { GetServices } from '@/modules/marketing/application/use-cases/GetServices';
import { GetTeamGroups } from '@/modules/marketing/application/use-cases/GetTeamGroups';
import { GetTestimonial } from '@/modules/marketing/application/use-cases/GetTestimonial';
import { GetCvMovilSection } from '@/modules/marketing/application/use-cases/GetCvMovilSection';
import { GetUrgenciasCard } from '@/modules/marketing/application/use-cases/GetUrgenciasCard';
import { GetContact } from '@/modules/marketing/application/use-cases/GetContact';
import { GetNavLinks } from '@/modules/marketing/application/use-cases/GetNavLinks';

import { Nav } from '@/modules/marketing/presentation/components/Nav';
import { Hero } from '@/modules/marketing/presentation/components/Hero';
import { TrustStrip } from '@/modules/marketing/presentation/components/TrustStrip';
import { PillarsSection } from '@/modules/marketing/presentation/components/PillarsSection';
import { ServicesSection } from '@/modules/marketing/presentation/components/ServicesSection';
import { TeamSection } from '@/modules/marketing/presentation/components/TeamSection';
import { Testimonial } from '@/modules/marketing/presentation/components/Testimonial';
import { CvMovilSection } from '@/modules/marketing/presentation/components/CvMovilSection';
import { UrgenciasStrip } from '@/modules/marketing/presentation/components/UrgenciasStrip';
import { ContactSection } from '@/modules/marketing/presentation/components/ContactSection';
import { Footer } from '@/modules/marketing/presentation/components/Footer';

export default async function Home() {
  const repo = new StaticMarketingContentRepository();
  const [
    hero,
    trustStats,
    pillars,
    services,
    teamGroups,
    testimonial,
    cvmovil,
    urgencias,
    contact,
    navLinks,
  ] = await Promise.all([
    new GetHero(repo).execute(),
    new GetTrustStats(repo).execute(),
    new GetPillars(repo).execute(),
    new GetServices(repo).execute(),
    new GetTeamGroups(repo).execute(),
    new GetTestimonial(repo).execute(),
    new GetCvMovilSection(repo).execute(),
    new GetUrgenciasCard(repo).execute(),
    new GetContact(repo).execute(),
    new GetNavLinks(repo).execute(),
  ]);

  return (
    <>
      <Nav navLinks={navLinks} contact={contact} />
      <a id="top" />
      <Hero hero={hero} />
      <TrustStrip stats={trustStats} />
      <PillarsSection pillars={pillars} />
      <ServicesSection services={services} />
      <TeamSection groups={teamGroups} />
      <Testimonial testimonial={testimonial} />
      <CvMovilSection section={cvmovil} />
      <UrgenciasStrip card={urgencias} />
      <ContactSection contact={contact} />
      <Footer contact={contact} />
    </>
  );
}
