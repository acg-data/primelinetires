import { locationData, getLocationBySlug } from "@shared/locations";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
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
import { Helmet } from "react-helmet-async";
import { useParams } from "wouter";

interface LocationPageProps {
  params: { slug: string };
}

export default function LocationPage({ params }: LocationPageProps) {
  const location = getLocationBySlug(params.slug);
  
  if (!location) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Location Not Found</h1>
          <p className="text-gray-600 mb-6">The location you're looking for doesn't exist.</p>
          <a href="/" className="text-blue-600 hover:underline">Return Home</a>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{location.metaTitle}</title>
        <meta name="description" content={location.metaDescription} />
        <link rel="canonical" href={`https://primelinetires.com/truck-tires/${location.slug}`} />
        <meta property="og:title" content={location.metaTitle} />
        <meta property="og:description" content={location.metaDescription} />
        <meta property="og:url" content={`https://primelinetires.com/truck-tires/${location.slug}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoPartsStore",
            "name": "Prime Line Tires",
            "description": `Commercial truck tires and tire services in ${location.city}, ${location.state}`,
            "areaServed": {
              "@type": "Place",
              "name": `${location.city}, ${location.state} Metropolitan Area`
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": location.city,
              "addressRegion": location.state,
              "addressCountry": "US"
            },
            "url": `https://primelinetires.com/truck-tires/${location.slug}`,
            "telephone": "+1-818-000-0000"
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <LocationHero location={location} />
          <TrustBadges />
          <LocationAbout location={location} />
          <BrandsSection />
          <ServicesSection />
          <HowItWorks />
          <TestimonialsSection />
          <LocationFAQ location={location} />
          <ContactSection city={location.city} state={location.state} />
          <CTASection city={location.city} />
        </main>
        <Footer />
      </div>
    </>
  );
}

function LocationHero({ location }: { location: locationData }) {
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
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white">Serving {location.city} & Surrounding Areas</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {location.heroTitle}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            {location.heroSubtitle}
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
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="text-3xl font-bold text-white">{location.population.toLocaleString()}+</div>
              <div className="text-sm text-gray-300">Population Served</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-sm text-gray-300">Truck Tire Brands</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-sm text-gray-300">Emergency Service</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <div className="text-3xl font-bold text-white">Free</div>
              <div className="text-sm text-gray-300">Local Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationAbout({ location }: { location: locationData }) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Serving {location.city}, {location.state} & Surrounding Areas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Trusted {location.city} Commercial Truck Tire Dealer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Prime Line Tires is proud to serve commercial fleets throughout {location.city} and {location.county}. 
              With years of experience in the truck tire industry, we understand the unique needs of local businesses 
              and transportation companies.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Serving {location.city} Since Day One
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                As a leading commercial truck tire dealer in {location.city}, {location.state}, we specialize in providing 
                high-quality tires and exceptional service to fleet operators, trucking companies, and commercial vehicle owners.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our team understands the challenges that {location.city} businesses face, from port operations to 
                warehouse distribution. We offer competitive wholesale pricing, fast delivery, and professional 
                installation services tailored to your fleet's needs.
              </p>
              <div className="flex flex-wrap gap-2">
                {location.serviceAreas.slice(0, 6).map((area, index) => (
                  <span 
                    key={index}
                    className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    {area}
                  </span>
                ))}
                {location.serviceAreas.length > 6 && (
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                    +{location.serviceAreas.length - 6} more
                  </span>
                )}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
              <h4 className="text-xl font-bold mb-6">Service Areas in {location.city}</h4>
              <ul className="space-y-3">
                {location.serviceAreas.map((area, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>{area}, {location.state}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationFAQ({ location }: { location: locationData }) {
  const faqItems = location.faqQuestions.map((question, index) => ({
    question,
    answer: location.faqAnswers[index]
  }));

  return (
    <section className="py-20 bg-gray-50" id="faq">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Common Questions About {location.city} Truck Tires
            </h2>
          </div>
          
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <details 
                key={index}
                className="group bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer p-6 font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
                  <span>{item.question}</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 text-gray-500 group-open:rotate-180 transition-transform"
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
