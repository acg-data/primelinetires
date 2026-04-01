import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import yokohamaRY617 from "@assets/RY617_1772088769764.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer - All Position", size: "295/75R22.5", ply: "16 PR", price: "$465" },
  { position: "Steer - All Position", size: "11R22.5", ply: "16 PR", price: "$475" },
];

const features = [
  {
    title: "FIVE-RIB TREAD DESIGN",
    description: "Provides confident handling and long, even wear across the tread surface for consistent performance."
  },
  {
    title: "SPECIAL CONTOURED GROOVE WALLS",
    description: "Special contoured design of the groove walls promotes even wear and extended tire life."
  },
  {
    title: "STRESS WEAR CONTROL GROOVE (SCG)",
    description: "Reduces stress at the groove base, minimizing irregular wear and extending casing life."
  },
  {
    title: "STONE EJECTORS",
    description: "Built-in stone protection prevents stone drilling and casing damage for improved retreadability."
  },
  {
    title: "EPA SMARTWAY VERIFIED",
    description: "Low rolling resistance delivers better fuel economy, verified by the EPA SmartWay program."
  },
  {
    title: "YOKOHAMA WARRANTY",
    description: "Backed by Yokohama Limited Warranty/Adjustment Policy for Truck/Bus Tires and Special Casing Warranty."
  },
];

export default function YokohamaRY617Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Yokohama RY617 Steer Tire | Prime Line Tires"
        description="Yokohama RY617 all-position steer tire at wholesale. 16PR in 295/75R22.5 and 11R22.5 from $465."
        canonical="/ry617"
      jsonLd={[
          buildProductJsonLd({
            name: "Yokohama RY617",
            description: "Yokohama RY617 all-position steer tire at wholesale. 16PR in 295/75R22.5 and 11R22.5 from $465.",
            image: "",
            brand: "Yokohama",
            sku: "RY617",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/ry617",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Yokohama", url: "/yokohama" },
            { name: "Yokohama RY617", url: "/ry617" },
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
            Yokohama RY617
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
                    src={yokohamaRY617}
                    alt="Yokohama RY617 Steer All-Position Tire"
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
              <p className="text-muted-foreground" data-testid="text-product-description">
                Commercial Truck/Bus. SmartWay Verified Medium-Duty Truck All-Position/Steer Radial tire suitable for Long Haul and Regional Service.
              </p>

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

          <RelatedLinks pageType="product" currentProductSlug="ry617" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
