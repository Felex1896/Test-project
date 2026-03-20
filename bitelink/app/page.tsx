import Header from "@/components/sections/Header";
import HeroSection from "@/components/sections/HeroSection";
import ClientsSection from "@/components/sections/ClientsSection";
import CasesSection from "@/components/sections/CasesSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main
      style={{
        minWidth: 1440,
        backgroundColor: "#110a2e",
        overflowX: "hidden",
      }}
    >
      <Header />
      <HeroSection />
      <ClientsSection />
      <CasesSection />
      <BenefitsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
