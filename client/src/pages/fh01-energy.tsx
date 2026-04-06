import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliFH01Energy from "@assets/FH_01_ENERGY_1770307230920.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer - All Position", size: "295/75 R 22.5", ply: "18 PR", price: "$421" },
];

const features = [
  {
    title: "STEERING PRECISION",
    description: "Innovative groove geometry (wave shape) enhance progressive response and maximum steering precision."
  },
  {
    title: "DURABILITY AND RETREADABILITY",
    description: "Stone trapping is prevented thanks to groove profile design allowing excellent casing retreadability."
  },
  {
    title: "EVEN WEAR AND HIGH MILEAGE",
    description: "The RSR - Rotated Shoulder Rib - enhances the correct distribution of the footprint contact pressure for optimal even wear and high mileage."
  },
  {
    title: "LOW ROLLING RESISTANCE",
    description: "The innovative compound formulation enriched in silica and nano filler ensures low heat generation for low rolling resistance, long tire life and retreadability."
  },
];

export default function FH01EnergyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli FH:01 Energy Steer | Prime Line Tires"
        description="Pirelli FH:01 Energy fuel-saving steer tire wholesale. Next-gen fuel efficiency for long-haul fleets. FET included."
        canonical="/fh01-energy"
      jsonLd={[
          buildProductJsonLd({
            name: "FH:01 Energy",
            description: "Pirelli FH:01 Energy fuel-saving steer tire wholesale. Next-gen fuel efficiency for long-haul fleets. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "FH01-ENERGY",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/fh01-energy",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "FH:01 Energy", url: "/fh01-energy" },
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
            FH:01 Energy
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
                    src={pirelliFH01Energy}
                    alt="Pirelli FH:01 Energy Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="fh01-energy" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
