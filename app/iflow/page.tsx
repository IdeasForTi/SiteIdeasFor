import type { Metadata } from "next";
import ProductPage from "@/components/product/ProductPage";
import { getProduct } from "@/lib/products";

const p = getProduct("iflow");

export const metadata: Metadata = {
  title: p.seoTitle,
  description: p.seoDescription,
  alternates: { canonical: "/iflow/" },
  openGraph: { title: p.seoTitle, description: p.seoDescription, url: "/iflow/" },
};

export default function Page() {
  return <ProductPage p={p} />;
}
