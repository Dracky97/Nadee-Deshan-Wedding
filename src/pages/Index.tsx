import HeroSection from "@/components/wedding/HeroSection";
import DetailsSection from "@/components/wedding/DetailsSection";
import AgendaSection from "@/components/wedding/AgendaSection";
import GallerySection from "@/components/wedding/GallerySection";
import RSVPSection from "@/components/wedding/RSVPSection";
import FooterSection from "@/components/wedding/FooterSection";
import MusicToggle from "@/components/wedding/MusicToggle";

const Index = () => {
  return (
    <main className="bg-background">
      <MusicToggle />
      <HeroSection />
      <DetailsSection />
      <AgendaSection />
      <GallerySection />
      <RSVPSection />
      <FooterSection />
    </main>
  );
};

export default Index;
