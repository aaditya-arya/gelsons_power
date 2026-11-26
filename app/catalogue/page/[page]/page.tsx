import { notFound } from "next/navigation";
import { CataloguePage, catalogueMetadata } from "@/components/catalogue-page";
import { catalogueProducts } from "@/lib/catalogue";
import { CATALOGUE_PAGE_SIZE, cataloguePage } from "@/lib/catalogue-pagination";

export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from(
    { length: Math.ceil(catalogueProducts.length / CATALOGUE_PAGE_SIZE) - 1 },
    (_, n) => ({ page: String(n + 2) }),
  );
}
type Props = { params: Promise<{ page: string }> };
async function pageNumber(params: Props["params"]) {
  const page = cataloguePage((await params).page, catalogueProducts.length);
  if (!page || page === 1) notFound();
  return page;
}
export async function generateMetadata({ params }: Props) {
  return catalogueMetadata(await pageNumber(params));
}
export default async function PaginatedCatalogue({ params }: Props) {
  return <CataloguePage page={await pageNumber(params)} />;
}
