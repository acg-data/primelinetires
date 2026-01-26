import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Truck, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { QuoteForm } from "@/components/quote-form";

interface HeroSectionProps {
  title?: React.ReactNode;
  subtitle?: string;
}

export function HeroSection({ 
  title = (
    <>
      Premium Wholesale{" "}
      <span className="text-primary">Commercial Truck Tires</span>
    </>
  ),
  subtitle = "Save up to 30% off retail — Pricing includes FET"
}: HeroSectionProps = {}) {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
      
      <div className="container mx-auto px-4 relative z-10 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge variant="secondary" className="bg-white/10 backdrop-blur text-white border-white/20 px-3 py-1.5">
                  <CheckCircle className="h-3.5 w-3.5 mr-1.5 text-green-400" />
                  30+ Years Experience
                </Badge>
                <Badge variant="secondary" className="bg-white/10 backdrop-blur text-white border-white/20 px-3 py-1.5">
                  <Truck className="h-3.5 w-3.5 mr-1.5 text-primary" />
                  Open to Public
                </Badge>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl text-white/90 mb-4 font-medium"
            >
              {subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-white/70 mb-8 max-w-2xl"
            >
              Stop paying retail prices, buy wholesale! Southern California's trusted 
              semi-truck tire wholesaler with free delivery within a 20 mile radius.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <a href="tel:3233425080" data-testid="hero-call-button">
                <Button size="lg" className="text-lg px-8 py-6">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: (323) 342-5080
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {[
                { value: "30%", label: "Savings", id: "savings" },
                { value: "30+", label: "Years Experience", id: "experience" },
                { value: "20mi", label: "Free Delivery", id: "delivery" },
                { value: "FET", label: "Included", id: "fet" },
              ].map((stat) => (
                <div 
                  key={stat.label} 
                  className="text-center p-4 rounded-lg bg-white/10 backdrop-blur border border-white/20"
                  data-testid={`stat-${stat.id}`}
                >
                  <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden lg:block"
          >
            <QuoteForm variant="hero" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="lg:hidden mt-10"
        >
          <QuoteForm variant="hero" />
        </motion.div>
      </div>
    </section>
  );
}
