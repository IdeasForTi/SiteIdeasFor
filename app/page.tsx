import HomeHero from "@/components/home/HomeHero";
import ProductsSection from "@/components/home/ProductsSection";
import CustomSoftware from "@/components/home/CustomSoftware";
import Process from "@/components/home/Process";
import Contact from "@/components/home/Contact";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Marquee
        items={[
          "Reforma Tributária IBS/CBS",
          "API REST Padrão Nacional",
          "Kanban & Dashboards",
          "Valuation Bazin · Graham · Lynch",
          "Sistemas Web",
          "Apps Mobile",
          "Integrações & APIs",
          "Automação Comercial",
        ]}
      />
      <ProductsSection />
      <CustomSoftware />
      <Process />
      <Contact />
    </>
  );
}
