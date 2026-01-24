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
    <>
      <Helmet>
        <title>Los Angeles Commercial Truck Tires | Prime Line Tires</title>
        <meta name="description" content="Los Angeles's #1 commercial truck tire dealer. Wholesale pricing, free delivery, and 24/7 service. Premium tires for LA fleets." />
        <link rel="canonical" href="https://primelinetires.com/truck-tires/los-angeles" />
        <meta property="og:title" content="Los Angeles Commercial Truck Tires | Prime Line Tires" />
        <meta property="og:description" content="Premium truck tires for Los Angeles commercial fleets. Wholesale pricing available." />
        <meta property="og:url" content="https://primelinetires.com/truck-tires/los-angeles" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <LosAngelesHero />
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
    </>
  );
}

function LosAngelesHero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("/images/hero-truck-tires.jpg")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Los Angeles's #1 Commercial Truck Tire Company
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Premium wholesale truck tires at unbeatable prices. Free local delivery throughout Los Angeles County. 
            24/7 emergency service available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="tel:+18180000000"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (818) 000-0000
            </a>
            <a 
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent text-white border-2 border-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-slate-900 transition-all duration-300"
            >
              Get A Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
