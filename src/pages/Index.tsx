import { useState } from "react";
import LiveTicker from "@/components/LiveTicker";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/home/HeroSection";
import ITRBenefits from "@/components/home/ITRBenefits";
import TaxCalculator from "@/components/home/TaxCalculator";
import ServicesGrid from "@/components/home/ServicesGrid";
import CTASection from "@/components/home/CTASection";
import NRIHero from "@/components/nri/NRIHero";
import CountryTaxCalculator from "@/components/nri/CountryTaxCalculator";
import EOIForm from "@/components/nri/EOIForm";
import NRIServices from "@/components/nri/NRIServices";
import NRIContact from "@/components/nri/NRIContact";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'nri'>('home');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LiveTicker />
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main>
        {activeTab === 'home' ? (
          <>
            <HeroSection />
            <ITRBenefits />
            <TaxCalculator />
            <ServicesGrid onNRIClick={() => setActiveTab('nri')} />
            <CTASection />
          </>
        ) : (
          <>
            <NRIHero />
            <CountryTaxCalculator />
            <EOIForm />
            <NRIServices />
            <NRIContact />
          </>
        )}
      </main>
      
      <SiteFooter />
    </div>
  );
};

export default Index;
