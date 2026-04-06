import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliH89RegionalTrailer from "@assets/H89_REGIONAL_TRAILER_1770307974177.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Trailer", size: "11 R 22.5", ply: "14 PR", price: "$420" },
  { position: "Trailer", size: "11 R 24.5", ply: "16 PR", price: "$460" },
];

const features = [
  {
    title: "CASING DURABILITY",
    description: "The SATT construction in the tread crown area, a tread pattern featuring stone ejectors in every groove, and an enhanced compound formulation in the bead area, improve heat dispersion and boost retreadability."
  },
  {
    title: "EVEN WEAR",
    description: "The robust, wide longitudinal ribs combined with advanced chip and cut-resistant tread compound deliver great performance in high-scrub operations and regular wear."
  },
  {
    title: "LONG TREAD LIFE",
    description: "The advanced tire profile, shoulder protection via a support groove, and innovative tread compound formulation work together to ensure extended tire life."
  },
  {
    title: "STABLE HANDLING",
    description: "The tread pattern featuring a zig-zag groove design, M+S tread compound, and 4 wide longitudinal grooves provide exceptional traction and stability."
  },
];

export default function H89RegionalTrailerPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli H89 Regional Trailer | Prime Line Tires"
        description="Pirelli H89 regional trailer tire at wholesale pricing. Versatile trailer performance for mixed routes. FET included."
        canonical="/h89-reg-trailer"
      jsonLd={[
          buildProductJsonLd({
            name: "H89 Regional Trailer",
            description: "Pirelli H89 regional trailer tire at wholesale pricing. Versatile trailer performance for mixed routes. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "H89-REG-TRAILER",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/h89-reg-trailer",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "H89 Regional Trailer", url: "/h89-reg-trailer" },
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
            H89 Regional Trailer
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
                    src={pirelliH89RegionalTrailer}
                    alt="Pirelli H89 Regional Trailer Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="h89-reg-trailer" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
