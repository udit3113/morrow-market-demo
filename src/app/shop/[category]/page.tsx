import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryShop } from "@/components/category-shop";
import { categories, getCategory } from "@/data/products";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Selection not found | Morrow Market" };
  return {
    title: `${category.label} | Morrow Market`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  return <CategoryShop category={category} />;
}
