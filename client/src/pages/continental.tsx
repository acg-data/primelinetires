import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import continentalHS3 from "@assets/ECOPLUS-HS3+_1772088769763.webp";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "CONTI ECOPLUS HS3+",
    slug: "ecoplus-hs3",
    image: continentalHS3,
    description: "Commercial Truck/Bus. SmartWay Verified Medium-Duty Truck Radial Long Haul Steer tire. Features technologically advanced cap compounds, improved footprint shape, and innovative Conti 3G casing. Select sizes available with Intelligent Tire (iT) with embedded TPMS.",
  },
];

export default function ContinentalPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Continental Truck Tires | Prime Line Tires"
        description="Shop Continental commercial truck tires wholesale. Advanced long-haul steer tires with exceptional fuel efficiency."
        canonical="/continental"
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
              Continental Commercial Truck Tires
            </h1>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-4">
              Continental is a global leader in tire technology, offering premium commercial truck tires engineered for maximum performance, fuel efficiency, and safety. Their ECOPLUS line represents the pinnacle of long haul tire innovation.
            </p>
            <p className="text-muted-foreground max-w-4xl mx-auto">
              With features like Intelligent Tire (iT) technology with embedded TPMS sensors and advanced 3G casing construction, Continental tires deliver superior retreadability, lower rolling resistance, and exceptional total cost of ownership.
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
                          alt={`Continental ${tire.name}`}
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

          <RelatedLinks pageType="brand" currentBrandSlug="continental" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
