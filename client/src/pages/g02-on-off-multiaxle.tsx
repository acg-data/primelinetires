import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliG02OnOffMultiaxle from "@assets/G02_ON-OFF_MULTIAXLE_1770308496867.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer / All Position", size: "11 R 22.5", ply: "16 PR", price: "$456" },
  { position: "Steer / All Position", size: "12 R 22.5", ply: "18 PR", price: "$522" },
  { position: "Steer / All Position", size: "11 R 24.5", ply: "16 PR", price: "$492" },
];

const features = [
  {
    title: "TEARING RESISTANCE",
    description: "The reinforced and connected tread blocks grant maximum tearing resistance."
  },
  {
    title: "CARCASS DURABILITY",
    description: "The built-in stone ejectors in all the grooves promote stone trapping prevention for the maximum carcass durability."
  },
  {
    title: "HANDLING AND DURABILITY",
    description: "The closed shoulders ensure great handling and tire durability for the whole tire life."
  },
  {
    title: "STRONG BRAKING PERFORMANCE",
    description: "The special shape sipes reduces braking distance."
  },
];

export default function G02OnOffMultiaxlePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli G02 On-Off Multiaxle | Prime Line Tires"
        description="Pirelli G02 on/off highway multiaxle tire wholesale. Rugged all-position tire for construction use. FET included."
        canonical="/g02-multiaxle"
      jsonLd={[
          buildProductJsonLd({
            name: "G02 On-Off Multiaxle",
            description: "Pirelli G02 on/off highway multiaxle tire wholesale. Rugged all-position tire for construction use. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "G02-MULTIAXLE",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/g02-multiaxle",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "G02 On-Off Multiaxle", url: "/g02-multiaxle" },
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
            G02 On-Off Multiaxle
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
                    src={pirelliG02OnOffMultiaxle}
                    alt="Pirelli G02 On-Off Multiaxle Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="g02-multiaxle" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
