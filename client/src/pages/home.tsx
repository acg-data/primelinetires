import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { TrustBadges } from "@/components/trust-badges";
import { BrandsSection } from "@/components/brands-section";
import { ServicesSection } from "@/components/services-section";
import { AboutSection } from "@/components/about-section";
import { HowItWorks } from "@/components/how-it-works";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FAQSection, faqs } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { SEO, buildHomeJsonLd } from "@/components/seo";

const homeJsonLd = buildHomeJsonLd(faqs);

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Wholesale Commercial Truck Tires | Prime Line Tires"
        description="Save up to 30% off retail on premium commercial truck tires in Southern California. FET included, free delivery within 20 miles, on-site installation."
        canonical="/"
        jsonLd={homeJsonLd}
      />
      <Header />
      <main>
        <HeroSection />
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
