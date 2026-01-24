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
import { locations } from "@shared/locations";
import { useRoute } from "wouter";
import NotFound from "@/pages/not-found";

export default function DynamicLocationPage() {
  const [match, params] = useRoute("/truck-tires/:slug");
  const slug = params?.slug;
  const location = locations.find(l => l.slug === slug);
  
  if (!location) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{location.metaTitle}</title>
        <meta name="description" content={location.metaDescription} />
        <link rel="canonical" href={`https://primelinetires.com/truck-tires/${location.slug}`} />
        <meta property="og:title" content={location.metaTitle} />
        <meta property="og:description" content={location.metaDescription} />
        <meta property="og:url" content={`https://primelinetires.com/truck-tires/${location.slug}`} />
      </Helmet>
      <Header />
      <main>
        <HeroSection 
          title={
            <>
              {location.city}'s #1{" "}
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
