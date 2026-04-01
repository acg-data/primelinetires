import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import aplusSL101 from "@assets/image_1769199728123.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer / AP", size: "295/75 R22.5", ply: "16PR", price: "$265" },
];

const features = [
  "Reducing rolling resistance under long-haul situation.",
  "Prevent irregular wear and improve mileage life.",
  "Excellent handling and brake performance on wet roads.",
];

export default function SL101Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="APLUS SL101 Steer Tire | Prime Line Tires"
        description="APLUS SL101 long-haul steer tire at wholesale. Low rolling resistance for improved fuel economy. FET included."
        canonical="/sl101"
      jsonLd={[
          buildProductJsonLd({
            name: "SL101",
            description: "APLUS SL101 long-haul steer tire at wholesale. Low rolling resistance for improved fuel economy. FET included.",
            image: "",
            brand: "APLUS",
            sku: "SL101",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/sl101",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "APLUS", url: "/aplus" },
            { name: "SL101", url: "/sl101" },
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
            SL101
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
                    src={aplusSL101}
                    alt="APLUS SL101 Steer Tire"
                    className="w-auto max-w-xs h-auto object-contain"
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
                    <li key={feature} className="flex items-start gap-2 text-lg text-muted-foreground">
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

          <RelatedLinks pageType="product" currentProductSlug="sl101" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
