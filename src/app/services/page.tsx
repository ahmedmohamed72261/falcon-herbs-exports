import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ServicesGridView } from "@/features/services/components/ServicesGridView";
import { ContactSection } from "@/features/home/components/ContactSection";

export default function ServicesPage() {
  return (
    <>
      <PageBreadcrumb pageKey="services" />
      <ServicesGridView />
      <ContactSection />
    </>
  );
}
