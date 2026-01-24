import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface CTASectionProps {
  city?: string;
}

export function CTASection({ city }: CTASectionProps = {}) {
  const locationText = city ? `in ${city}` : "";
  
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Save on <span className="text-primary">Premium Tires</span> {locationText}?
          </h2>
          <p className="text-lg md:text-xl text-background/80 mb-8">
            Join hundreds of satisfied trucking companies and owner-operators who trust 
            Prime Line Tires {locationText} for their wholesale tire needs. Get your free quote today 
            and start saving up to 30% off retail.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:3233425080" data-testid="cta-call-button">
              <Button size="lg" className="text-lg px-8 py-6">
                <Phone className="h-5 w-5 mr-2" />
                Call (323) 342-5080
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-background/30 text-background"
              onClick={scrollToContact}
              data-testid="cta-quote-button"
            >
              Get Free Quote
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
