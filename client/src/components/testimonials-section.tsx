import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Robert M.",
    company: "R&M Trucking",
    rating: 5,
    text: "Best prices I've found for commercial truck tires in LA. The team at Prime Line is honest and straightforward - no hidden fees, no surprises. They delivered right to our yard and the tires have been great on our fleet.",
  },
  {
    name: "David K.",
    company: "DK Logistics",
    rating: 5,
    text: "We've been using Prime Line for over a year now and couldn't be happier. Their wholesale prices save us thousands, and the quality is just as good as what we were paying retail for. Highly recommend!",
  },
  {
    name: "Maria S.",
    company: "Suncoast Transport",
    rating: 5,
    text: "Found Prime Line when I was looking for affordable tires for my growing fleet. Not only did they beat everyone else's prices, but their on-site installation service is a lifesaver. True professionals.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our <span className="text-primary">Customers Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by fleet operators and trucking companies throughout Southern California.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
            >
              <Card className="h-full" data-testid={`card-testimonial-${index}`}>
                <CardContent className="pt-6 pb-6 px-6 flex flex-col h-full">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <div className="relative flex-grow mb-6">
                    <Quote className="absolute -top-1 -left-1 h-8 w-8 text-primary/20" />
                    <p className="text-muted-foreground pl-6 relative z-10">
                      "{testimonial.text}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-semibold text-primary">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
