import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import arisunAT570 from "@assets/image_1769200255918.webp";
import arisunAT552 from "@assets/image_1769200287138.webp";
import arisunAT563 from "@assets/image_1769200326936.webp";
import arisunAS673 from "@assets/image_1769200380674.webp";
import arisunAS600 from "@assets/image_1769200439406.webp";
const arisunAS600Standard = "/assets/arisun-as600.png";
import arisunAD737 from "@assets/image_1769200500872.webp";
import arisunAD759 from "@assets/image_1769200543602.webp";
import arisunAD755 from "@assets/image_1769200589467.webp";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "AT570",
    slug: "at570",
    image: arisunAT570,
    description: "Wide base super single tire applicable for both steer and trailer service. Computer designed tread structure provide even wear with less pressure on the road. Long life tread compound with less heating enhance the original tread life. Strong steel belt improves casing durability.",
  },
  {
    name: "AT563",
    slug: "at563",
    image: arisunAT563,
    description: "Designed for regional trailer on paved road. Computer aided tread pattern design and high performance tread compound provide better durability and long tread life. Wave-shaped groove platform provides perfect stone ejection and self cleaning ability.",
  },
  {
    name: "AT552",
    slug: "at552",
    image: arisunAT552,
    description: "This tire has exceptional handling ability due to the undirectional tread design. Advanced 5-rib tread design enhances even wear, wet traction & reduced rolling resistance. The advanced 4-belt casing design gives higher durability and retreadability.",
  },
  {
    name: "AS673",
    slug: "as673",
    image: arisunAS673,
    description: "Four straight grooves design provides remarkable steer and efficient water evacuation with lower rolling resistance. The application of new compound and carcass-structure material improve tread wear and fuel efficiency.",
  },
  {
    name: "AS600+",
    slug: "as600",
    image: arisunAS600,
    description: "Wider tread profile provides stability and uniformity, delivering outstanding handling performance and longer tread life. Four straight grooves ensure super fuel efficiency and excellent drainage ability.",
  },
  {
    name: "AS 600",
    slug: "arisun-as600",
    image: arisunAS600Standard,
    description: "Steer / all position tire with computer aided FEA wide footprint design, advanced 5-rib tread for even wear and wet traction, and a durable, retreadable 4-belt casing.",
  },
  {
    name: "AD759",
    slug: "ad759",
    image: arisunAD759,
    description: "Ultra deep tread depth (30/32nd) applicable for drive axle in long haul application. Solid close shoulder ribs help to improve even wear. Four deep grooves evacuate water efficiently for traction.",
  },
  {
    name: "AD755",
    slug: "ad755",
    image: arisunAD755,
    description: "Premium wide base drive tire suitable for long haul application. Robust tread blocks offer outstanding traction on both wet and dry road condition. Enhanced tire carcass guarantees lateral stability.",
  },
  {
    name: "AD737",
    slug: "ad737",
    image: arisunAD737,
    description: "Closed shoulder design provides an outstanding stability in long haul application, and helps to prevent irregular wear. Computer designed tire structure offers less rolling resistance with better fuel economy.",
  },
];

export default function ArisunPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="ARISUN Commercial Truck Tires | Prime Line Tires"
        description="Full line of ARISUN truck tires at wholesale pricing. Steer, drive, and trailer tires for highway and regional use."
        canonical="/arisun"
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
              ARISUN by ZC Rubber
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              ARISUN, a brand specially designed for the North and South American market, focuses on TBR only with high quality and excellent service. Most ARISUN tires achieved SMARTWAY verification from EPA and meet specific truck requirements by improving fuel economy and increasing energy efficiency.
            </p>
            <p className="text-primary font-semibold mt-4">
              Key words for ARISUN tire: High mileage; Fuel efficiency
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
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
                          alt={`ARISUN ${tire.name}`}
                          className="w-32 h-auto object-contain"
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
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16 max-w-md mx-auto"
          >
            <QuoteForm />
          </motion.div>

          <RelatedLinks pageType="brand" currentBrandSlug="arisun" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
