import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { TrustBadges } from "@/components/trust-badges";
import { BrandsSection } from "@/components/brands-section";
import { ServicesSection } from "@/components/services-section";
import { AboutSection } from "@/components/about-section";
import { HowItWorks } from "@/components/how-it-works";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FAQSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { Helmet } from "react-helmet-async";

export default function LosAngelesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Los Angeles's #1 Commercial Truck Tire Company | Prime Line Tires</title>
        <meta name="description" content="Looking for truck tires in Los Angeles? Prime Line Tires is the #1 commercial truck tire company in LA, offering wholesale prices, free delivery, and expert service." />
        <link rel="canonical" href="https://primelinetires.com/truck-tires/los-angeles" />
      </Helmet>
      <Header />
      <main>
        <HeroSection 
          title={
            <>
              Los Angeles's #1{" "}
              <span className="text-primary">Commercial Truck Tire Company</span>
            </>
          }
        />
        <TrustBadges />
        <AboutSection />
        <BrandsSection />
        <ServicesSection />
        <HowItWorks />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
