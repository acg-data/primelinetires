import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import arisunAS673 from "@assets/image_1769200380674.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer", size: "11 R22.5", ply: "18PR", price: "$282" },
  { position: "Steer", size: "11 R24.5", ply: "16PR", price: "$281" },
  { position: "Steer", size: "225/70 R19.5", ply: "14PR", price: "$179" },
  { position: "Steer", size: "245/70 R19.5", ply: "16PR", price: "$199" },
  { position: "Steer", size: "255/70 R22.5", ply: "16PR", price: "$227" },
  { position: "Steer", size: "275/70 R22.5", ply: "16PR", price: "$246" },
  { position: "Steer", size: "295/75 R22.5", ply: "16PR", price: "$269" },
];

const features = [
  "Designed for regional trailer on paved road",
  "Computer aided tread pattern design and high performance tread compound provide better durability and long tread life",
  "Wave-shaped groove platform provides perfect stone ejection and self cleaning ability, helping to prevent tire damage from stone and to improve tire life",
  "Computer designed tread provides outstanding tire footprint and provide better performance",
];

export default function AS673Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="ARISUN AS673 Steer Tire | Prime Line Tires"
        description="ARISUN AS673 premium steer tire at wholesale pricing. Designed for long-haul highway comfort. FET included."
        canonical="/as673"
      jsonLd={[
          buildProductJsonLd({
            name: "AS673",
            description: "ARISUN AS673 premium steer tire at wholesale pricing. Designed for long-haul highway comfort. FET included.",
            image: "",
            brand: "Arisun",
            sku: "AS673",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/as673",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Arisun", url: "/arisun" },
            { name: "AS673", url: "/as673" },
          ]),
        ]}
      />
      <Header />
      
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12 italic"
            data-testid="text-product-title"
          >
            AS673
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="overflow-hidden bg-white">
                <CardContent className="p-6 flex items-center justify-center">
                  <img
                    loading="lazy"
                    src={arisunAS673}
                    alt="ARISUN AS673 Steer Tire"
                    className="w-auto max-w-[200px] h-auto object-contain"
                    data-testid="img-product"
                  />
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <ul className="space-y-3">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-0.5">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a href="tel:3233425080" data-testid="button-call-availability">
                <Button size="lg" variant="outline" className="border-primary text-primary px-8">
                  <Phone className="h-4 w-4 mr-2" />
                  Call For Availability
                </Button>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16"
          >
            <div className="overflow-hidden rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="font-bold text-primary-foreground">Position</TableHead>
                    <TableHead className="font-bold text-primary-foreground">Size</TableHead>
                    <TableHead className="font-bold text-primary-foreground">Ply</TableHead>
                    <TableHead className="font-bold text-primary-foreground">Price (FET Included)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {specifications.map((spec, index) => (
                    <TableRow key={index} data-testid={`row-spec-${index}`}>
                      <TableCell>{spec.position}</TableCell>
                      <TableCell>{spec.size}</TableCell>
                      <TableCell>{spec.ply}</TableCell>
                      <TableCell className="font-semibold">{spec.price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16 max-w-md mx-auto"
          >
            <QuoteForm />
          </motion.div>

          <RelatedLinks pageType="product" currentProductSlug="as673" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
