import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import dynamoMTR02 from "@assets/image_1769199546959.webp";
import dynamoMAR02 from "@assets/image_1776267092869.png";
import dynamoMAM08 from "@assets/image_1776268197284.png";
import dynamoMDL05 from "@assets/image_1776268500128.png";
import dynamoMDR06 from "@assets/image_1776268720397.png";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "MTR02",
    slug: "mtr02",
    image: dynamoMTR02,
    description: "The Dynamo MTR02 Regional Trailer tire is best suited for on highway trailer positions.",
  },
  {
    name: "MAR02",
    slug: "mar02",
    image: dynamoMAR02,
    description: "The Dynamo MAR02 Regional All Position tire is best suited for on highway steer and trailer positions.",
  },
  {
    name: "MAM08",
    slug: "mam08",
    image: dynamoMAM08,
    description: "The Dynamo MAM08 is an all-position rib suitable for both on and off-road mixed service applications.",
  },
  {
    name: "MDL05",
    slug: "mdl05",
    image: dynamoMDL05,
    description: "The Dynamo MDL05 closed shoulder drive tire features deep tread and aggressive design for line haul and regional highway.",
  },
  {
    name: "MDR06",
    slug: "mdr06",
    image: dynamoMDR06,
    description: "The Dynamo MDR06 regional drive tire features aggressive open shoulder tread for exceptional traction in mud and snow.",
  },
];

export default function DynamoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Dynamo Truck Tires | Prime Line Tires"
        description="Shop Dynamo commercial truck tires at wholesale prices. Durable tires built for demanding highway and regional conditions."
        canonical="/dynamo"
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
              Dynamo Tires by Sailun
            </h1>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-4">
              Produced in Vietnam under the supervision of the well-established Sailun-Factory, Dynamo offers an interesting variety of quality truck tyres in key sizes and patterns at very competitive prices.
            </p>
            <p className="text-muted-foreground max-w-4xl mx-auto">
              Available in 17.5, 19.5 and 22.5 inch tyres with varying widths from 215-445 for Long Haul, Regional, On & Off Road and Urban applications.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {tireModels.map((tire, index) => (
              <motion.div
                key={tire.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center gap-4">
                      <div className="flex items-center justify-center">
                        <img
                          loading="lazy"
                          src={tire.image}
                          alt={`Dynamo ${tire.name}`}
                          className="w-40 h-auto object-contain"
                          data-testid={`img-tire-${tire.slug}`}
                        />
                      </div>
                      <div className="space-y-3">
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

          <RelatedLinks pageType="brand" currentBrandSlug="dynamo" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
