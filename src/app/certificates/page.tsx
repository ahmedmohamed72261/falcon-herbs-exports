import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { CertificatesShowcase } from "@/features/certificates/components/CertificatesShowcase";

export default function CertificatesPage() {
  return (
    <>
      <PageBreadcrumb pageKey="certificates" />
      <CertificatesShowcase />
    </>
  );
}
