import type { Metadata } from "next";
import ProductPage from "@/components/product/ProductPage";
import { getProduct } from "@/lib/products";

const p = getProduct("nfse");

export const metadata: Metadata = {
  title: p.seoTitle,
  description: p.seoDescription,
  alternates: { canonical: "/nfse/" },
  openGraph: { title: p.seoTitle, description: p.seoDescription, url: "/nfse/" },
};

export default function Page() {
  return <ProductPage p={p} />;
}
