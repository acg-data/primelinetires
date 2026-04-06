import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliG02Pro from "@assets/G02PRO_1770219363927.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer", size: "385/65 R22.5", ply: "20 PR", price: "$555" },
  { position: "Steer", size: "425/65 R22.5", ply: "20 PR", price: "$682" },
];

const features = [
  {
    title: "DURABILITY AND RETREADABILITY",
    description: "The stone ejectors at the bottom of the grooves promote stone trapping prevention for tire durability and retreadability."
  },
  {
    title: "MILEAGE",
    description: "The optimized tread pattern design with wider tread and deeper grooves grant high land to sea ratio for great performance in wet and dry conditions and high mileage."
  },
  {
    title: "EVEN WEAR",
    description: "The shallow pockets and robust shoulders enhance even wear."
  },
  {
    title: "EVEN WEAR AND TRACTION",
    description: "The innovative Bumper Technology (Prometeon patent) promotes the reduction of tread movement and vibrations enhancing regular wear, traction and safety in any conditions."
  },
  {
    title: "LOAD CAPACITY",
    description: "The new reinforced casing construction increases load capacity up to 10 tonnes per axle."
  },
];

export default function G02ProPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli G02Pro On-Off Steer Tire | Prime Line Tires"
        description="Pirelli G02 Pro on/off highway steer tire at wholesale. Rugged construction for demanding conditions. FET included."
        canonical="/g02pro"
      jsonLd={[
          buildProductJsonLd({
            name: "G02Pro",
            description: "Pirelli G02 Pro on/off highway steer tire at wholesale. Rugged construction for demanding conditions. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "G02PRO",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/g02pro",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "G02Pro", url: "/g02pro" },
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
            G02Pro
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
                    src={pirelliG02Pro}
                    alt="Pirelli G02Pro Steer Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="g02pro" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
