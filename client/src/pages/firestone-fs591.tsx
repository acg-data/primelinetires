import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import firestoneFs591 from "@assets/FS591_1772088769764.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer - All Position", size: "295/75R22.5", ply: "16 PR", price: "$535" },
  { position: "Steer - All Position", size: "11R22.5", ply: "16 PR", price: "$545" },
];

const features = [
  {
    title: "ULTI-Rib\u2122 DESIGN",
    description: "Combats the initiation and spread of irregular wear for long, even tread life."
  },
  {
    title: "CONTINUOUS SHOULDER",
    description: "Offers long, even wear and reduced rolling resistance."
  },
  {
    title: "FLOW-THROUGH DESIGN",
    description: "Allows for water evacuation to enhance road grip in wet conditions."
  },
  {
    title: "STRESS RELEASE SIPES",
    description: "Fight irregular wear on main ribs by absorbing rib edge stresses in the footprint."
  },
  {
    title: "THIRSTY CROSS-RIB SIPES",
    description: "Improve traction by slicing through water for a solid grip on wet roads."
  },
  {
    title: "EPA SMARTWAY VERIFIED & CARB COMPLIANT",
    description: "Meets environmental standards for reduced rolling resistance and improved fuel economy."
  },
];


export default function FirestoneFs591Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Firestone FS591 Steer Tire | Prime Line Tires"
        description="Firestone FS591 SmartWay verified steer tire at wholesale. 16PR in 295/75R22.5 and 11R22.5 from $535."
        canonical="/fs591"
      jsonLd={[
          buildProductJsonLd({
            name: "Firestone FS591",
            description: "Firestone FS591 SmartWay verified steer tire at wholesale. 16PR in 295/75R22.5 and 11R22.5 from $535.",
            image: "",
            brand: "Firestone",
            sku: "FS591",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/fs591",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Firestone", url: "/firestone" },
            { name: "Firestone FS591", url: "/fs591" },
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
            Firestone FS591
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
                    src={firestoneFs591}
                    alt="Firestone FS591 Steer/All-Position Tire"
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
              <p className="text-muted-foreground">
                Commercial Truck/Bus. SmartWay Verified Medium-Duty Truck On-Highway Steer/All-Position
                Radial tire Recommended for Steering Applications in Long Haul and Regional Service.
              </p>

              <div>
                <h2 className="text-lg font-semibold mb-4 text-foreground">Features & Benefits</h2>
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

          <RelatedLinks pageType="product" currentProductSlug="fs591" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
