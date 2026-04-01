import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Truck, Building, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function AboutSection() {
  const benefits = [
    "30+ years of hands-on experience in trucking industry",
    "Family-owned and locally operated in Southern California",
    "Premium tires we trust for our own fleet",
    "Competitive wholesale pricing with FET included",
    "No pushy sales—straightforward service",
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Trusted Tire Solutions in{" "}
              <span className="text-primary">Southern California</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Prime Line Tires, Inc. is a Southern California based semi-truck tire 
              wholesaler, offering a complete range of quality tires and services. 
              We are a sister company of a logistics company with over 30 years of 
              experience in Southern California's trucking industry.
            </p>
            <p className="text-muted-foreground mb-8">
              We understand the importance of quality tires and provide the same 
              reliable, premium tires we trust for our own trucks to our customers. 
              Our goal is to deliver superior tire solutions at affordable prices, 
              ensuring long-lasting performance and reliability for your business.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden">
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=2071&auto=format&fit=crop"
                alt="Commercial truck tires in warehouse"
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>

            <Card className="absolute -bottom-6 -left-6 md:-left-12 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Truck className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary">30+</div>
                    <div className="text-sm text-muted-foreground">Years of Service</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
