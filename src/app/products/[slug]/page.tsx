import { notFound } from "next/navigation";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ProductDetailView } from "@/features/catalog/components/ProductDetailView";
import { getProductBySlug, PRODUCTS } from "@/features/catalog/data/catalog.data";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <PageBreadcrumb productSlug={product.slug} />
      <ProductDetailView product={product} />
    </>
  );
}
