import { Card, CardContent } from "@/components/ui/card";
import { Truck, Warehouse, Wrench, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Truck,
    title: "Free Delivery",
    subtitle: "Within 20 Miles",
    description:
      "We deliver directly to your location at no extra charge within our 20-mile service area. Get your tires when and where you need them.",
    features: ["Same-day delivery available", "No minimum order", "Fleet service"],
  },
  {
    icon: Warehouse,
    title: "Will Call Available",
    subtitle: "Pick Up Ready",
    description:
      "Prefer to pick up your order? Our will call warehouse is ready when you are. Quick in-and-out service to minimize your downtime.",
    features: ["Quick pickup process", "Pre-staged orders", "Flexible hours"],
  },
  {
    icon: Wrench,
    title: "On-Site Installation",
    subtitle: "Professional Service",
    description:
      "Our experienced technicians can install your new tires on-site. Professional mounting and balancing to get you back on the road quickly.",
    features: ["Expert technicians", "Mobile service", "All tire sizes"],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="text-primary">Prime Line Tires</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer flexible tire solutions to fit your schedule and needs. 
            From delivery to installation, we've got you covered.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
            >
              <Card className="h-full hover-elevate overflow-visible" data-testid={`card-service-${index}`}>
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl mb-1">{service.title}</h3>
                    <p className="text-sm text-primary font-medium">{service.subtitle}</p>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
