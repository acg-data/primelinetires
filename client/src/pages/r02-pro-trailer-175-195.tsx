import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import pirelliR02ProTrailer175195 from "@assets/R02_PRO_TRAILER_17.5_&_19.5_1770307990861.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Trailer", size: "205/65 R 17.5", ply: "18 PR", price: "$218" },
  { position: "Trailer", size: "215/75 R 17.5", ply: "18 PR", price: "$226" },
  { position: "Trailer", size: "235/70 R 17.5", ply: "18 PR", price: "$264" },
  { position: "Trailer", size: "245/70 R 17.5", ply: "18 PR", price: "$270" },
  { position: "Trailer", size: "285/70 R 19.5", ply: "18 PR", price: "$360" },
];

const features = [
  {
    title: "LONG TIRE LIFE",
    description: "The innovative tread compound grants mileage, integrity and long tire life."
  },
  {
    title: "OPTIMIZED WATER DRAINAGE",
    description: "The optimized tread pattern design with wide tread and deep grooves enhances water drainage and reduced braking distance in wet conditions."
  },
  {
    title: "ROBUSTNESS",
    description: "The robust shoulder promotes tear resistance to chipping and chunking and resistance to lateral sliding."
  },
];

export default function R02ProTrailer175195Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli R02 Pro Trailer 17.5/19.5 | Prime Line"
        description="Pirelli R02 Pro Trailer 17.5 and 19.5 tire wholesale. Medium-duty trailer tire for regional fleets. FET included."
        canonical="/r02-trailer-175"
      jsonLd={[
          buildProductJsonLd({
            name: "R02 Pro Trailer 17.5 and 19.5 inch",
            description: "Pirelli R02 Pro Trailer 17.5 and 19.5 tire wholesale. Medium-duty trailer tire for regional fleets. FET included.",
            image: "",
            brand: "Pirelli",
            sku: "R02-TRAILER-175",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/r02-trailer-175",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Pirelli", url: "/pirelli" },
            { name: "R02 Pro Trailer 17.5 and 19.5 inch", url: "/r02-trailer-175" },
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
            R02 Pro Trailer 17.5" & 19.5"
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
                    src={pirelliR02ProTrailer175195}
                    alt="Pirelli R02 Pro Trailer 17.5 and 19.5 Tire"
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

          <RelatedLinks pageType="product" currentProductSlug="r02-trailer-175" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
