import {
  CatalogueCategoryPage,
  categoryMetadata,
} from "@/components/catalogue-category-page";
import { catalogueCategories } from "@/lib/catalogue";
export const dynamicParams = false;
export function generateStaticParams() {
  return catalogueCategories.map((c) => ({ slug: c.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return categoryMetadata((await params).slug);
}
export default async function Category({ params }: Props) {
  return <CatalogueCategoryPage slug={(await params).slug} />;
}
