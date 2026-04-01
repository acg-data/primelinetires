import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import aplusSL101 from "@assets/image_1769199728123.webp";
import aplusDL301 from "@assets/image_1769199870087.webp";
import aplusTL001 from "@assets/image_1769199934393.webp";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "SL101",
    slug: "sl101",
    image: aplusSL101,
    features: [
      "Reducing rolling resistance under long-haul situation.",
      "Prevent irregular wear and improve milage life.",
      "Excellent handling and brake performance on wet roads.",
    ],
  },
  {
    name: "DL301",
    slug: "dl301",
    image: aplusDL301,
    features: [
      "Excellent grip and traction for driving handling operation.",
      "Low rolling resistance for fuel saving.",
      "Increase carcass toughness to improve retread ability.",
    ],
  },
  {
    name: "TL001",
    slug: "tl001",
    image: aplusTL001,
    features: [
      "Low rolling resistance for fuel saving.",
      "Excellent stability on handling.",
      "Superior wear resistance for milage.",
    ],
  },
];

export default function AplusPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="APLUS Commercial Truck Tires | Prime Line Tires"
        description="Buy APLUS truck tires wholesale — steer, drive, and trailer options. Quality tires at competitive prices with FET included."
        canonical="/aplus"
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
              APLUS Tires by Haohua
            </h1>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Aplus tyres are produced by Shandong Haohua Tire Co., LTD, located in Houzen Industrial Park, Weifang City in China. After more than 20 years of development, the factory covers an area of more than 1,000,000 square meters. Shandong Haohua Tire has 4 production plants, more than 6,000 employees and 20 warehouses. This facility can produce 24 million PCR tyres and 5.5 million TBR tyres per year.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                      alt={`APLUS ${tire.name}`}
                      className="w-32 h-auto object-contain mb-6"
                      data-testid={`img-tire-${tire.slug}`}
                    />
                    <h2 className="text-2xl font-bold mb-4">{tire.name}</h2>
                    <ul className="text-muted-foreground text-sm text-left space-y-2 mb-4">
                      {tire.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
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
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 max-w-md mx-auto"
          >
            <QuoteForm />
          </motion.div>

          <RelatedLinks pageType="brand" currentBrandSlug="aplus" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
