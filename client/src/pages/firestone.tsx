import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import firestoneFS591 from "@assets/FS591_1772088769764.webp";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "FS591",
    slug: "fs591",
    image: firestoneFS591,
    description: "Commercial Truck/Bus. SmartWay Verified Medium-Duty Truck On-Highway Steer/All-Position Radial tire Recommended for Steering Applications in Long Haul and Regional Service. Features ULTI-Rib design, continuous shoulder, and EPA SmartWay verified and CARB compliant.",
  },
];

export default function FirestonePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Firestone Truck Tires | Prime Line Tires"
        description="Buy Firestone SmartWay verified commercial truck tires at wholesale. Fuel-efficient steer tires with free local delivery."
        canonical="/firestone"
      />
      <Header />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 italic" data-testid="text-brand-title">
              Firestone Commercial Truck Tires
            </h1>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-4">
              Firestone has been a trusted name in commercial tires for over a century. Known for durability, performance, and innovation, Firestone commercial truck tires deliver reliable service for long haul and regional applications.
            </p>
            <p className="text-muted-foreground max-w-4xl mx-auto">
              Firestone's lineup of SmartWay verified tires helps fleets reduce fuel costs while maintaining exceptional tread life and performance in demanding conditions.
            </p>
          </motion.div>

          <div className="max-w-xl mx-auto">
            {tireModels.map((tire, index) => (
              <motion.div
                key={tire.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="flex-shrink-0 flex items-center justify-center">
                        <img
                          loading="lazy"
                          src={tire.image}
                          alt={`Firestone ${tire.name}`}
                          className="w-40 h-auto object-contain"
                          data-testid={`img-tire-${tire.slug}`}
                        />
                      </div>
                      <div className="flex-1 space-y-4">
                        <h2 className="text-2xl font-bold">{tire.name}</h2>
                        <p className="text-muted-foreground text-sm">{tire.description}</p>
                        <Link href={`/${tire.slug}`}>
                          <Button variant="outline" className="border-primary text-primary" data-testid={`button-view-${tire.slug}`}>
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 max-w-md mx-auto"
          >
            <QuoteForm />
          </motion.div>

          <RelatedLinks pageType="brand" currentBrandSlug="firestone" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
