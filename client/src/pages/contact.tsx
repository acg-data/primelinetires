import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Mail, MapPin, Phone } from "lucide-react";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Contact Us | Prime Line Tires, Inc."
        description="Get a free quote on wholesale commercial truck tires. Call (323) 342-5080 or visit us at 2104 E 57th Street, Vernon, CA 90058."
        canonical="/contact"
      />
      <Header />
      
      <main className="flex-1 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/70" />
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white italic mb-12" data-testid="text-contact-title">
                Get In<br />Touch
              </h1>
              
              <div className="space-y-8">
                <div>
                  <p className="text-white/60 text-sm underline mb-2">By email</p>
                  <a 
                    href="mailto:sales@primelinetiresinc.com" 
                    className="text-white text-lg hover-elevate px-1 rounded-md"
                    data-testid="link-email"
                  >
                    sales@primelinetiresinc.com
                  </a>
                </div>
                
                <div>
                  <p className="text-white/60 text-sm underline mb-2">In person</p>
                  <a 
                    href="https://www.google.com/maps/place/Prime+Line+Tires,+Inc."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-xl font-medium hover-elevate px-1 rounded-md flex items-start gap-2"
                    data-testid="link-address"
                  >
                    <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    2104 E 57th Street, Vernon, CA 90058
                  </a>
                </div>
                
                <div>
                  <p className="text-white/60 text-sm underline mb-2">Drop us a line</p>
                  <a 
                    href="tel:3233425080" 
                    className="text-primary text-2xl font-bold hover-elevate px-1 rounded-md flex items-center gap-2"
                    data-testid="link-phone"
                  >
                    <Phone className="h-6 w-6" />
                    (323) 342-5080
                  </a>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <QuoteForm />
            </motion.div>
          </div>
        </div>
      </main>

      <section className="bg-background">
        <div className="container mx-auto px-4 pb-16">
          <RelatedLinks pageType="static" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
