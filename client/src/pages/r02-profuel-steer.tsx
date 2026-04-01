import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliR02ProfuelSteer from "@assets/R02_PROFUEL_STEER_1770307368701.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer - All Position", size: "205/75 R 17.5", ply: "14 PR", price: "$236" },
  { position: "Steer - All Position", size: "215/75 R 17.5", ply: "14 PR", price: "$244" },
  { position: "Steer - All Position", size: "235/75 R 17.5", ply: "14 PR", price: "$275" },
  { position: "Steer - All Position", size: "225/70 R 19.5", ply: "14 PR", price: "$251" },
  { position: "Steer - All Position", size: "245/70 R 19.5", ply: "16 PR", price: "$299" },
  { position: "Steer - All Position", size: "265/70 R 19.5", ply: "14 PR", price: "$366" },
  { position: "Steer - All Position", size: "285/70 R 19.5", ply: "16 PR", price: "$394" },
];

const features = [
  {
    title: "INNOVATIVE TREAD PATTERN",
    description: "The 4 zig-zag shape grooves and robust longitudinal ribs reduce braking distance, improve road holding and driving safety."
  },
  {
    title: "STONES TRAPPING PREVENTION",
    description: "Stone ejectors at the base of every groove prevent stone trapping ensuring great durability and retreadability."
  },
  {
    title: "HIGH MILEAGE PERFORMANCE AND EVEN WEAR",
    description: "The new shoulder tread contour ensures uniform footprint contact pressure, as well as low noise emission for maximum comfort."
  },
  {
    title: "ENHANCED TRACTION",
    description: "The functional sipes provide superior traction in all weather conditions."
  },
];

export default function R02ProfuelSteerPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli R02 ProFuel Steer Tire | Prime Line Tires"
        description="Pirelli R02 ProFuel steer tire wholesale. Maximum fuel efficiency for cost-conscious fleets. FET included."
        canonical="/r02-profuel-steer"
      jsonLd={[
          buildProductJsonLd({
            name: "R02 Profuel Steer",
            description: "Pirelli R02 ProFuel steer tire wholesale. Maximum fuel efficiency for cost-conscious fleets. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "R02-PROFUEL-STEER",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/r02-profuel-steer",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "R02 Profuel Steer", url: "/r02-profuel-steer" },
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
            R02 Profuel Steer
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
                    src={pirelliR02ProfuelSteer}
                    alt="Pirelli R02 Profuel Steer Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="r02-profuel-steer" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
