import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliPS22Pista from "@assets/PS22_PISTA_1770308539858.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "All Position", size: "335/80 R 20", ply: "16 PR", price: "$554" },
  { position: "All Position", size: "365/80 R 20", ply: "14 PR", price: "$664" },
  { position: "All Position", size: "365/85 R 20", ply: "18 PR", price: "$730" },
  { position: "All Position", size: "395/85 R 20", ply: "18 PR", price: "$809" },
];

const features = [
  {
    title: "MAXIMUM TRACTION",
    description: "The waved walls grooves grant great contact surface for maximum traction on both snow and inconsistent terrain (sand)."
  },
  {
    title: "COMFORT",
    description: "The S-shaped tread design enhances driving comfort and reduces noise on asphalt."
  },
  {
    title: "DURABILITY",
    description: "The bridges between tread blocks minimize tread stress for maximum durability."
  },
  {
    title: "TUBE AND TUBELESS",
    description: "Available in both tube and tubeless versions. The tubeless version permits the use of the special \"bead lock\" and \"run flat\" systems inside the tire."
  },
];

export default function PS22PistaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli PS22 Pista Tire | Prime Line Tires"
        description="Pirelli PS22 Pista performance tire at wholesale pricing. Premium handling for specialized applications. FET included."
        canonical="/ps22-pista"
      jsonLd={[
          buildProductJsonLd({
            name: "PS22 Pista",
            description: "Pirelli PS22 Pista performance tire at wholesale pricing. Premium handling for specialized applications. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "PS22-PISTA",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/ps22-pista",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "PS22 Pista", url: "/ps22-pista" },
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
            PS22 Pista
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
                    src={pirelliPS22Pista}
                    alt="Pirelli PS22 Pista Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="ps22-pista" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
