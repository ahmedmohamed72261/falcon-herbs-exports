import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ContactSection } from "@/features/home/components/ContactSection";

export default function ContactPage() {
  return (
    <>
      <PageBreadcrumb pageKey="contact" />
      <ContactSection />
    </>
  );
}
