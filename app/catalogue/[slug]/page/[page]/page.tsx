import { notFound } from "next/navigation";
import {
  CatalogueCategoryPage,
  categoryMetadata,
} from "@/components/catalogue-category-page";
import { catalogueCategories, getCategoryProducts } from "@/lib/catalogue";
import { CATALOGUE_PAGE_SIZE, cataloguePage } from "@/lib/catalogue-pagination";

export const dynamicParams = false;
export function generateStaticParams() {
  return catalogueCategories.flatMap((c) =>
    Array.from(
      { length: Math.ceil(c.productIds.length / CATALOGUE_PAGE_SIZE) - 1 },
      (_, n) => ({ slug: c.slug, page: String(n + 2) }),
    ),
  );
}
type Props = { params: Promise<{ slug: string; page: string }> };
async function pageParams(params: Props["params"]) {
  const { slug, page: value } = await params;
  const page = cataloguePage(value, getCategoryProducts(slug).length);
  if (!page || page === 1) notFound();
  return { slug, page };
}
export async function generateMetadata({ params }: Props) {
  const { slug, page } = await pageParams(params);
  return categoryMetadata(slug, page);
}
export default async function PaginatedCategory({ params }: Props) {
  return <CatalogueCategoryPage {...await pageParams(params)} />;
}
