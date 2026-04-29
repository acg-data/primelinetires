import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import rbpDeliverorD from "@assets/image_1769200090711.webp";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Long Haul Drive", size: "295/75 R22.5", ply: "14PR", price: "$241" },
];

const features = [
  "Tighter tread block-to-void ratio helps keep the crown of the tire stable during rotation, leading to longer tread wear.",
  "Center sipes in the tread blocks help to grip the road surface, providing excellent traction and stability.",
  "Lug base design and groove bottom protectors aid in preventing debris from drilling into the casing.",
  "Full 30/32\" tread depth provides exceptionally long wear across multiple applications.",
];

export default function DeliverorDPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="RBP Deliveror D Drive Tire | Prime Line Tires"
        description="RBP Deliveror D drive tire at wholesale. Built for regional delivery and pickup applications. FET included."
        canonical="/deliveror-d"
      jsonLd={[
          buildProductJsonLd({
            name: "DELIVEROR D",
            description: "RBP Deliveror D drive tire at wholesale. Built for regional delivery and pickup applications. FET included.",
            image: "",
            brand: "RBP",
            sku: "DELIVEROR-D",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/deliveror-d",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "RBP", url: "/rbp" },
            { name: "DELIVEROR D", url: "/deliveror-d" },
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
            DELIVEROR D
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
                    src={rbpDeliverorD}
                    alt="RBP Deliveror D Drive Tire"
                    className="w-auto max-w-xs h-auto object-contain"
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
                <h2 className="text-lg font-bold mb-4">LONG-HAUL, DRIVE CLOSED SHOULDER</h2>
                <ul className="space-y-3">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-0.5">•</span>
                      {feature}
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

          <RelatedLinks pageType="product" currentProductSlug="deliveror-d" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
