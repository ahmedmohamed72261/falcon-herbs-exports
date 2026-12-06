import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ExportTraceabilityView } from "@/features/export/components/ExportTraceabilityView";

export default function ExportPage() {
  return (
    <>
      <PageBreadcrumb pageKey="export" />
      <ExportTraceabilityView />
    </>
  );
}
