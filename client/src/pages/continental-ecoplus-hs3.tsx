import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import continentalEcoplusHs3 from "@assets/ECOPLUS-HS3+_1772088769763.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Steer (Long Haul)", size: "295/75R22.5", ply: "16 PR", price: "$630" },
  { position: "Steer (Long Haul)", size: "11R22.5", ply: "16 PR", price: "$610" },
];

const features = [
  {
    title: "TECHNOLOGICALLY ADVANCED CAP COMPOUNDS",
    description: "Provide improved cut and tear resistance for increased mileage."
  },
  {
    title: "TREAD PROFILE",
    description: "Reduces sensitivity to road surface, fleet, and vehicle variations allowing for improved performance throughout tire life."
  },
  {
    title: "IMPROVED FOOTPRINT SHAPE",
    description: "Delivers significant wear improvements for increased removal miles."
  },
  {
    title: "CONTI 3G CASING",
    description: "Built on the innovative Conti 3G casing for maximum retreadability."
  },
  {
    title: "EPA SMARTWAY VERIFIED",
    description: "Lower rolling resistance for better fuel economy."
  },
  {
    title: "INTELLIGENT TIRE (iT) WITH TPMS",
    description: "Select sizes available with an embedded TPMS paired to digital monitoring solutions, enabling fleets to constantly monitor proper tire inflation and temperature to prevent damage and improve safety, maximum load carrying capacity and longevity."
  },
];


export default function ContinentalEcoplusHs3Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Continental ECOPLUS HS3+ Steer | Prime Line Tires"
        description="Continental CONTI ECOPLUS HS3+ long-haul steer tire wholesale. 16PR in 295/75R22.5 and 11R22.5 from $610."
        canonical="/ecoplus-hs3"
      jsonLd={[
          buildProductJsonLd({
            name: "Continental CONTI ECOPLUS HS3+",
            description: "Continental CONTI ECOPLUS HS3+ long-haul steer tire wholesale. 16PR in 295/75R22.5 and 11R22.5 from $610.",
            image: "",
            brand: "Continental",
            sku: "ECOPLUS-HS3",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/ecoplus-hs3",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Continental", url: "/continental" },
            { name: "Continental CONTI ECOPLUS HS3+", url: "/ecoplus-hs3" },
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
            Continental CONTI ECOPLUS HS3+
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
                    src={continentalEcoplusHs3}
                    alt="Continental CONTI ECOPLUS HS3+ Tire"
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
                <p className="text-muted-foreground mb-6" data-testid="text-product-description">
                  Commercial Truck/Bus. SmartWay Verified Medium-Duty Truck Radial Long Haul Steer tire.
                </p>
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

          <RelatedLinks pageType="product" currentProductSlug="ecoplus-hs3" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
