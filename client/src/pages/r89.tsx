import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliR89 from "@assets/R89__1770228654964.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer / All Position", size: "11 R24.5", ply: "16 PR", price: "$507" },
];

const features = [
  {
    title: "LONG TIRE LIFE AND RETREADABILITY",
    description: "The protected longitudinal grooves provide exceptional resistance to stone drilling for improved tire life and retreadability."
  },
  {
    title: "EVEN WEAR AND DURABILITY",
    description: "The robust and wide longitudinal ribs together with the advanced tread compound provide outstanding resistance in high scrub operations and even wear."
  },
  {
    title: "TRACTION",
    description: "The tread pattern depth delivers exceptional braking and traction performance throughout the whole life of the tire."
  },
  {
    title: "HIGH MILEAGE",
    description: "The 4 zig-zag shape grooves minimize stress concentration at the base, enhancing wear uniformity and extending mileage."
  },
  {
    title: "FUEL EFFICIENCY",
    description: "The innovative tread compound resists the demands of high-scrub operations while meeting EPA SmartWay verified fuel efficiency standards in select sizes."
  },
];

export default function R89Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli R89 Regional Steer Tire | Prime Line Tires"
        description="Pirelli R89 regional all-position steer tire wholesale. Versatile performance for mixed applications. FET included."
        canonical="/r89"
      jsonLd={[
          buildProductJsonLd({
            name: "R89",
            description: "Pirelli R89 regional all-position steer tire wholesale. Versatile performance for mixed applications. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "R89",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/r89",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "R89", url: "/r89" },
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
            R89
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
                    src={pirelliR89}
                    alt="Pirelli R89 Steer Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="r89" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
