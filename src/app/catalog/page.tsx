import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ExportCatalogView } from "@/features/catalog/components/ExportCatalogView";

export default function CatalogPage() {
  return (
    <>
      <PageBreadcrumb pageKey="catalog" />
      <ExportCatalogView />
    </>
  );
}
