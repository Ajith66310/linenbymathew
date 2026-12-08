import Banner from "@/components/Banner";
import FabricShowcase from "@/components/FabricShowcase";
import FabricCardsSection from "@/components/FabricCardsSection";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <Banner />
      <FabricShowcase />
      <FabricCardsSection />
      <WhyChooseUs />
    </main>
  );
}
