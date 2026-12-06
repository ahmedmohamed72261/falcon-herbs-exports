import { HeroWaveBanner } from "./HeroWaveBanner";
import { OverlappingWaveServices } from "./OverlappingWaveServices";
import { ProcessDivisionsGrid } from "./ProcessDivisionsGrid";
import { ProductBoxGrid } from "./ProductBoxGrid";
import { ExpertsAndCertificatesSection } from "./ExpertsAndCertificatesSection";
import { ContactSection } from "./ContactSection";
import { BlogPreviewSection } from "./BlogPreviewSection";

export function HomeView() {
  return (
    <>
      <HeroWaveBanner />
      <OverlappingWaveServices />
      <ProcessDivisionsGrid />
      <ProductBoxGrid />
      <ExpertsAndCertificatesSection />
      <ContactSection />
      <BlogPreviewSection />
    </>
  );
}
