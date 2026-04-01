import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import yokohamaRY617 from "@assets/RY617_1772088769764.webp";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "RY617",
    slug: "ry617",
    image: yokohamaRY617,
    description: "Commercial Truck/Bus. SmartWay Verified Medium-Duty Truck All-Position/Steer Radial tire Suitable for Long Haul and Regional Service. Features five-rib tread design, stone ejectors, and Stress Wear Control Groove (SCG) for confident handling and long even wear.",
  },
];

export default function YokohamaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Yokohama Truck Tires | Prime Line Tires"
        description="Buy Yokohama commercial truck tires at wholesale prices. All-position steer tires built for long-haul performance."
        canonical="/yokohama"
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
              Yokohama Commercial Truck Tires
            </h1>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-4">
              Yokohama Tire Corporation delivers high-performance commercial truck tires built with advanced technology and backed by comprehensive warranty coverage. Their SmartWay verified lineup helps fleets achieve better fuel economy.
            </p>
            <p className="text-muted-foreground max-w-4xl mx-auto">
              With a focus on low rolling resistance and long even wear, Yokohama commercial tires provide excellent value for long haul and regional applications. Backed by the Yokohama Limited Warranty and Special Casing Warranty.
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
                          alt={`Yokohama ${tire.name}`}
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

          <RelatedLinks pageType="brand" currentBrandSlug="yokohama" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
