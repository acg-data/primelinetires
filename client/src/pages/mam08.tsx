import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import dynamoMAM08 from "@assets/image_1776269064613.png";
import { SEO, buildProductJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const specifications = [
  { position: "Mixed Service All Position", size: "315/80 R22.5", ply: "16PR", price: "$376" },
];

const applications = [
  "Regional Trucks",
  "Dump Trucks",
  "Ready Mix Trucks",
  "Refuse Trucks",
  "Logging Trucks",
];

const features = [
  "Four rib design with zigzag patterns to minimize stone retention.",
  "Shoulder notches for maximum traction in rough terrain situations.",
  "Extra-deep tread design and unique compound for extended tread life.",
];

export default function MAM08Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Dynamo MAM08 Mixed Service All Position Tire | Prime Line Tires"
        description="Dynamo MAM08 mixed service all position tire at wholesale. 16PR in 315/80R22.5 at $376."
        canonical="/mam08"
        jsonLd={[
          buildProductJsonLd({
            name: "MAM08",
            description: "Dynamo MAM08 mixed service all position tire at wholesale. 16PR in 315/80R22.5 at $376.",
            image: "",
            brand: "Dynamo",
            sku: "MAM08",
            prices: specifications.map(s => ({ size: s.size, price: s.price })),
            url: "/mam08",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Dynamo", url: "/dynamo" },
            { name: "MAM08", url: "/mam08" },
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
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12"
            data-testid="text-product-title"
          >
            MAM08
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="overflow-hidden bg-white">
                <CardContent className="p-8 flex items-center justify-center">
                  <img
                    loading="lazy"
                    src={dynamoMAM08}
                    alt="Dynamo MAM08 Mixed Service All Position Tire"
                    className="w-full max-w-md h-auto object-contain"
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
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-product-description">
                  The Dynamo MAM08 is an all-position rib suitable for both on and off-road applications.
                  The MAM08 was engineered with extended tread life in mind, and designed to deliver class-leading
                  cut/chip resistance. The MAM08 is ideally suited for regional and local highway and mixed service applications.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold mb-3 tracking-wide" data-testid="text-applications-heading">
                  APPLICATIONS
                </h2>
                <ul className="space-y-1.5">
                  {applications.map((app) => (
                    <li key={app} className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-primary">•</span>
                      {app}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-bold mb-3 tracking-wide" data-testid="text-features-heading">
                  TIRE FEATURES
                </h2>
                <ul className="space-y-1.5">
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

          <RelatedLinks pageType="product" currentProductSlug="mam08" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
