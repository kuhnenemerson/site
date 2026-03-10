import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ApartamentosSection from "@/components/ApartamentosSection";
import DiferenciaisSection from "@/components/DiferenciaisSection";
import TeamSection from "@/components/TeamSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ApartamentosSection />
        <DiferenciaisSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
