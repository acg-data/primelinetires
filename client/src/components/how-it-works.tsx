import { Card, CardContent } from "@/components/ui/card";
import { Phone, FileText, Truck } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Phone,
    step: "1",
    title: "Get a Free Quote",
    description:
      "Call us or fill out our contact form. We'll assess your tire needs and provide a competitive wholesale quote.",
  },
  {
    icon: FileText,
    step: "2",
    title: "Choose Your Tires",
    description:
      "Select from our range of premium commercial truck tire brands. We'll recommend the best options for your application.",
  },
  {
    icon: Truck,
    step: "3",
    title: "Get Rolling",
    description:
      "Pick up at our warehouse, get free delivery, or schedule on-site installation. We'll get you back on the road fast.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple steps to getting the best wholesale tire prices in Southern California.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-border -translate-y-1/2 z-0" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="relative z-10"
            >
              <Card className="h-full text-center" data-testid={`card-step-${step.step}`}>
                <CardContent className="pt-8 pb-6 px-6">
                  <div className="relative inline-flex mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <step.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="font-bold text-xl mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
