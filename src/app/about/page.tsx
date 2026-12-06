import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { AboutStyleTwo } from "@/features/home/components/AboutStyleTwo";
import { OrderProcessTabs } from "@/features/home/components/OrderProcessTabs";
import { ExpertsAndCertificatesSection } from "@/features/home/components/ExpertsAndCertificatesSection";

export default function AboutPage() {
  return (
    <>
      <PageBreadcrumb pageKey="about" />
      <AboutStyleTwo />
      <OrderProcessTabs />
      <ExpertsAndCertificatesSection />
    </>
  );
}
