import { CinematicHero } from "../components/experience/CinematicHero";
import { DriveSimulator } from "../components/experience/DriveSimulator";
import { CarRevealStage } from "../components/experience/CarRevealStage";
import { SpecMatrix } from "../components/experience/SpecMatrix";
import { ModelComparison } from "../components/experience/ModelComparison";
import { ConfiguratorPreview } from "../components/experience/ConfiguratorPreview";
import { GallerySequence } from "../components/experience/GallerySequence";

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <CinematicHero />
      <DriveSimulator />
      <CarRevealStage />
      <SpecMatrix />
      <ModelComparison />
      <ConfiguratorPreview />
      <GallerySequence />
    </main>
  );
}
