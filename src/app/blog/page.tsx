import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { BlogGridView } from "@/features/blog/components/BlogGridView";

export default function BlogPage() {
  return (
    <>
      <PageBreadcrumb pageKey="blog" />
      <BlogGridView />
    </>
  );
}
