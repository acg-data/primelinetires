import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliR02ProfuelDrive from "@assets/R02_PROFUEL_DRIVE_1770307958480.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Drive", size: "225/70 R 19.5", ply: "14 PR", price: "$469" },
  { position: "Drive", size: "245/70 R 19.5", ply: "16 PR", price: "$286" },
  { position: "Drive", size: "265/75 R 19.5", ply: "14 PR", price: "$349" },
  { position: "Drive", size: "285/70 R 19.5", ply: "16 PR", price: "$380" },
];

const features = [
  {
    title: "ENHANCED MILEAGE",
    description: "The new tread geometry featuring an innovative tread block step sequence, ensures uniform wear and maximum safety."
  },
  {
    title: "EVEN WEAR",
    description: "The innovative bumper technology reduces vibrations enhancing regular wear, acoustic comfort and stone trapping prevention."
  },
  {
    title: "LOW ROLLING RESISTANCE",
    description: "The advanced compound ensures low rolling resistance, superior grip and long-lasting durability."
  },
  {
    title: "FUNCTIONAL DESIGN",
    description: "The optimized sipes and transversal grooves design provide superior traction in all weather conditions."
  },
];

export default function R02ProfuelDrivePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli R02 ProFuel Drive Tire | Prime Line Tires"
        description="Pirelli R02 ProFuel drive tire wholesale. Fuel-saving drive axle tire for long-haul operations. FET included."
        canonical="/r02-profuel-drive"
      jsonLd={[
          buildProductJsonLd({
            name: "R02 Profuel Drive",
            description: "Pirelli R02 ProFuel drive tire wholesale. Fuel-saving drive axle tire for long-haul operations. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "R02-PROFUEL-DRIVE",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/r02-profuel-drive",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "R02 Profuel Drive", url: "/r02-profuel-drive" },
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
            R02 Profuel Drive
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
                    src={pirelliR02ProfuelDrive}
                    alt="Pirelli R02 Profuel Drive Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="r02-profuel-drive" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
