import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliR89CSDrive from "@assets/R89_CS_DRIVE_1770307377348.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Drive", size: "11 R 22.5", ply: "16 PR", price: "$460" },
  { position: "Drive", size: "295/75 R 22.5", ply: "16 PR", price: "$459" },
  { position: "Drive", size: "11 R 24.5", ply: "16 PR", price: "$490" },
  { position: "Drive", size: "285/75 R 24.5", ply: "16 PR", price: "$479" },
];

const features = [
  {
    title: "LONG TIRE LIFE AND RETREADABILITY",
    description: "The low rolling resistance tread compound, combined with the under-tread, extends tread life while reducing heat generation during operation, ensuring excellent retreadability."
  },
  {
    title: "PRECISION AND DRIVING COMFORT",
    description: "The combination of optimized tread pattern geometry and specialized tread compound ensures even wear and a comfortable handling experience."
  },
  {
    title: "EXCELLENT GRIP AND TRACTION",
    description: "The longitudinal and transversal groove geometry, along with casing dimensioning, ensures superior grip and traction during braking and acceleration throughout the tire's lifespan."
  },
  {
    title: "HIGH MILEAGE",
    description: "The deep lug tread design ensures long-lasting mileage and maximum value throughout the tire's lifespan."
  },
];

export default function R89CSDrivePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli R89 CS Drive Tire | Prime Line Tires"
        description="Pirelli R89 CS closed-shoulder drive tire wholesale. Enhanced traction for regional operations. FET included."
        canonical="/r89-cs-drive"
      jsonLd={[
          buildProductJsonLd({
            name: "R89 CS Drive",
            description: "Pirelli R89 CS closed-shoulder drive tire wholesale. Enhanced traction for regional operations. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "R89-CS-DRIVE",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/r89-cs-drive",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "R89 CS Drive", url: "/r89-cs-drive" },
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
            R89 CS Drive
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
                    src={pirelliR89CSDrive}
                    alt="Pirelli R89 CS Drive Tire"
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
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature.title} className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <div>
                        <span className="font-semibold text-foreground">{feature.title}</span>
                        <span className="text-muted-foreground"> - {feature.description}</span>
                      </div>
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

          <RelatedLinks pageType="product" currentProductSlug="r89-cs-drive" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
