import { Card, CardContent } from "@/components/ui/card";
import { Truck, Warehouse, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Truck,
    title: "Free Delivery",
    subtitle: "Within 20 Miles",
    description:
      "We deliver directly to your location at no extra charge within our 20-mile service area. Get your tires when and where you need them.",
    image: "https://images.unsplash.com/photo-1586191582066-a7bbdc7c2f8b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    icon: Warehouse,
    title: "Will Call Available",
    subtitle: "Pick Up Ready",
    description:
      "Prefer to pick up your order? Our will call warehouse is ready when you are. Quick in-and-out service to minimize your downtime.",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop",
  },
  {
    icon: Wrench,
    title: "On-Site Installation",
    subtitle: "Professional Service",
    description:
      "Our experienced technicians can install your new tires on-site. Professional mounting and balancing to get you back on the road quickly.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2070&auto=format&fit=crop",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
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
              <Card className="h-full overflow-hidden group hover-elevate" data-testid={`card-service-${index}`}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">{service.title}</h3>
                      <p className="text-white/80 text-sm">{service.subtitle}</p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
