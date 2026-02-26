import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import bridgestoneR213Ecopia from "@assets/SPECS-R213ECO_1772087906619.png";

const specifications = [
  { position: "Steer - All Position", size: "295/75R22.5", ply: "16 PR", price: "$660" },
  { position: "Steer - All Position", size: "11R22.5", ply: "16 PR", price: "$655" },
];

const features = [
  {
    title: "INTELLISHAPE SIDEWALL",
    description: "Reduces tire weight and minimizes rolling resistance for enhanced fuel efficiency and increased durability."
  },
  {
    title: "NANOPRO-TECH POLYMERS",
    description: "Limits energy loss for improved rolling resistance and better fuel economy without compromising durability or mileage performance."
  },
  {
    title: "INNOVATIVE TREAD COMPOUND WITH REDESIGNED TREAD PATTERN",
    description: "Delivers 15% longer removal mileage than predecessor R284 Ecopia for extended tire life."
  },
  {
    title: "DIRECTIONAL STRESS RELIEF SIPES",
    description: "Help dissipate scrub at the shoulder, minimizing the onset of irregular wear and contributing to a 15% improvement in wear life."
  },
];

export default function BridgestoneR213EcopiaPage() {
  return (
    <div className="min-h-screen flex flex-col">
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
            Bridgestone R213 ECOPIA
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
                    src={bridgestoneR213Ecopia}
                    alt="Bridgestone R213 ECOPIA Tire"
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
                  Commercial Truck/Bus. SmartWay Verified Medium-Duty Truck All-Position Radial tire. Recommended for Steer Positions. Application: Truckload, Less Than Truckload, Specialized Transport.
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

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">Load Rating</p>
                  <p className="text-lg font-bold" data-testid="text-load-rating">149/146</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">Speed Rating</p>
                  <p className="text-lg font-bold" data-testid="text-speed-rating">L</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">Max Inflation</p>
                  <p className="text-lg font-bold" data-testid="text-max-inflation">123 PSI</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">Tread Depth</p>
                  <p className="text-lg font-bold" data-testid="text-tread-depth">18/32"</p>
                </CardContent>
              </Card>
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
        </div>
      </main>

      <Footer />
    </div>
  );
}
