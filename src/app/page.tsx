import { HeroConnectivity } from "@/components/sections/HeroConnectivity";
import { SectorMarquee } from "@/components/sections/SectorMarquee";
import { CarRentalSpotlight } from "@/components/sections/CarRentalSpotlight";
import { Timeline } from "@/components/ui/Timeline";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { LeadershipBand } from "@/components/sections/LeadershipBand";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { TIMELINE_MILESTONES } from "@/data/timeline";

export default function HomePage() {
  return (
    <>
      <HeroConnectivity />
      <SectorMarquee />
      <CarRentalSpotlight />
      <Timeline data={TIMELINE_MILESTONES} />
      <ServicesBento />
      <LeadershipBand />
      <ProjectsShowcase limit={4} showViewAll />
      <CtaBanner />
    </>
  );
}
