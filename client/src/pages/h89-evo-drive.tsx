import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliH89EVODrive from "@assets/H89_EVO_DRIVE_1770306904848.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Drive", size: "11 R 22.5", ply: "14 PR", price: "$465" },
  { position: "Drive", size: "295/75 R 22.5", ply: "14 PR", price: "$443" },
];

const features = [
  {
    title: "EXCELLENT PERFORMANCE IN ALL WEATHER CONDITIONS",
    description: "Longitudinal and transversal groove geometry as well as casing dimensioning provide excellent grip and traction in braking and acceleration throughout the life of the tire."
  },
  {
    title: "FUEL EFFICIENCY AND DURABILITY",
    description: "New tread and base compounds deliver low rolling resistance and low heat generation, ensuring excellent retreadability and compliance with EPA SmartWay® requirements."
  },
  {
    title: "OUTSTANDING PRECISION AND DRIVING COMFORT",
    description: "The optimized tread pattern geometry together with tread compound properties ensure uniform wear and comfortable handling."
  },
  {
    title: "HIGH MILEAGE",
    description: "Tire profile and the particular shoulder design prevent impact damage allowing a uniform distribution of torque across the footprint, resulting in even wear and long tread life."
  },
];

export default function H89EVODrivePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli H89 EVO Drive Tire | Prime Line Tires"
        description="Pirelli H89 EVO drive tire at wholesale pricing. Fuel-efficient drive axle performance for highways. FET included."
        canonical="/h89-evo-drive"
      jsonLd={[
          buildProductJsonLd({
            name: "H89 EVO Drive",
            description: "Pirelli H89 EVO drive tire at wholesale pricing. Fuel-efficient drive axle performance for highways. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "H89-EVO-DRIVE",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/h89-evo-drive",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "H89 EVO Drive", url: "/h89-evo-drive" },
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
            H89 EVO Drive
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
                    src={pirelliH89EVODrive}
                    alt="Pirelli H89 EVO Drive Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="h89-evo-drive" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
