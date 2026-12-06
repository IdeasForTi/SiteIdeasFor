import type { Metadata } from "next";
import ProductPage from "@/components/product/ProductPage";
import { getProduct } from "@/lib/products";

const p = getProduct("invest");

export const metadata: Metadata = {
  title: p.seoTitle,
  description: p.seoDescription,
  alternates: { canonical: "/invest/" },
  openGraph: { title: p.seoTitle, description: p.seoDescription, url: "/invest/" },
};

export default function Page() {
  return <ProductPage p={p} />;
}
