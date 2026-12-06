import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { TeamShowcase } from "@/features/team/components/TeamShowcase";
import { ContactSection } from "@/features/home/components/ContactSection";

export default function TeamPage() {
  return (
    <>
      <PageBreadcrumb pageKey="team" />
      <TeamShowcase />
      <ContactSection />
    </>
  );
}
