import Banner from "@/components/Banner";
// import EditorialQuote from "@/components/EditorialQuote";
import FabricShowcase from "@/components/FabricShowcase";
import FabricCardsSection from "@/components/FabricCardsSection";
// import LinenCottonStory from "@/components/LinenCottonStory";
import OfferBanner from "@/components/OfferBanner";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <Banner />
      {/* <LinenCottonStory /> */}
      <FabricShowcase />
      <FabricCardsSection />
      {/* <EditorialQuote /> */}
      <WhyChooseUs />
      <OfferBanner />
    </main>
  );
}
