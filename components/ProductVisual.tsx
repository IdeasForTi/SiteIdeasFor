"use client";
import NfseVisual from "./visuals/NfseVisual";
import IflowVisual from "./visuals/IflowVisual";
import InvestVisual from "./visuals/InvestVisual";

export default function ProductVisual({ slug, compact }: { slug: "nfse" | "iflow" | "invest"; compact?: boolean }) {
  if (slug === "nfse") return <NfseVisual compact={compact} />;
  if (slug === "iflow") return <IflowVisual compact={compact} />;
  return <InvestVisual compact={compact} />;
}
