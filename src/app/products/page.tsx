import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { CatalogBrowser } from "@/features/catalog/components/CatalogBrowser";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;

  return (
    <>
      <PageBreadcrumb pageKey="products" />
      <CatalogBrowser initialCategory={category ?? "all"} />
    </>
  );
}
