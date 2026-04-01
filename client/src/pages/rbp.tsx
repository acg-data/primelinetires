import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import rbpExpressorT from "@assets/image_1769200127435.webp";
import rbpDeliverorD from "@assets/image_1769200090711.webp";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "EXPRESSOR T",
    slug: "expressor-t",
    image: rbpExpressorT,
    subtitle: "Regional, All-position",
    description: "Spread-Axle, High Scrub Trailer",
  },
  {
    name: "DELIVEROR D",
    slug: "deliveror-d",
    image: rbpDeliverorD,
    subtitle: "Long-Haul, Drive",
    description: "Closed Shoulder",
  },
];

export default function RBPPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="RBP Rolling Big Power Tires | Prime Line Tires"
        description="Shop RBP commercial truck tires at wholesale prices. Performance tires for regional and all-position applications."
        canonical="/rbp"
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-brand-title">
              <span className="italic">RBP</span> Rolling Big Power by Double Coin
            </h1>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Rolling Big Power Commercial Truck Tires deliver on mileage and fuel economy without compromising durability. Backed with a 3x* Retread Guarantee, our end users and dealer partners can have confidence in our product performance. With coverage and applications like severe weather and high scrub spread axles, our portfolio has a complete offering for all vocations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {tireModels.map((tire, index) => (
              <motion.div
                key={tire.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <img
                      loading="lazy"
                      src={tire.image}
                      alt={`RBP ${tire.name}`}
                      className="w-48 h-auto object-contain mb-6"
                      data-testid={`img-tire-${tire.slug}`}
                    />
                    <h2 className="text-2xl font-bold mb-2">{tire.name}</h2>
                    <p className="text-muted-foreground mb-1">{tire.subtitle}</p>
                    <p className="text-muted-foreground mb-4">{tire.description}</p>
                    <Link href={`/${tire.slug}`}>
                      <Button variant="outline" className="border-primary text-primary" data-testid={`button-view-${tire.slug}`}>
                        View Details
                      </Button>
                    </Link>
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

          <RelatedLinks pageType="brand" currentBrandSlug="rbp" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
