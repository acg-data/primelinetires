import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Link } from "wouter";

const brands = [
  {
    name: "Arisun",
    slug: "arisun",
    description: "Premium truck tires for long-haul performance",
    color: "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/20",
    logo: "/assets/logos/arisun-logo.webp",
  },
  {
    name: "Dynamo",
    slug: "dynamo",
    description: "Durable tires built for demanding conditions",
    color: "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20",
    logo: "/assets/logos/dynamo-logo.webp",
  },
  {
    name: "RBP",
    slug: "rbp",
    description: "Rolling Big Power performance tires",
    color: "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800/30 dark:to-gray-700/20",
    logo: "/assets/logos/rbp-logo.webp",
  },
  {
    name: "APLUS",
    slug: "aplus",
    description: "Value-focused quality commercial tires",
    color: "bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950/30 dark:to-yellow-900/20",
    logo: "/assets/logos/aplus-logo.webp",
  },
  {
    name: "Pirelli",
    slug: "pirelli",
    description: "World-class commercial truck & bus tires",
    color: "bg-gradient-to-br from-blue-900/90 to-blue-800/80 dark:from-blue-950/50 dark:to-blue-900/40",
    logo: "/assets/logos/pirelli-logo.webp",
  },
  {
    name: "Firestone",
    slug: "firestone",
    description: "SmartWay verified commercial truck tires",
    color: "bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-100 dark:to-amber-200",
    logo: "/assets/logos/firestone-logo.webp",
  },
  {
    name: "Bridgestone",
    slug: "bridgestone",
    description: "Innovative tires for fuel efficiency",
    color: "bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-200 dark:to-slate-300",
    logo: "/assets/logos/bridgestone-logo.webp",
  },
  {
    name: "Yokohama",
    slug: "yokohama",
    description: "All-position steer tires for long haul",
    color: "bg-gradient-to-br from-sky-50 to-sky-100 dark:from-sky-100 dark:to-sky-200",
    logo: "/assets/logos/yokohama-logo.webp",
  },
  {
    name: "Continental",
    slug: "continental",
    description: "Advanced long haul steer tires",
    color: "bg-gradient-to-br from-orange-500/90 to-orange-400/80 dark:from-orange-950/50 dark:to-orange-900/40",
    logo: "/assets/logos/continental-logo.webp",
  },
];

export function BrandsSection() {
  return (
    <section id="brands" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-primary">Top Brands</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We carry only quality tire brands that we trust for our own fleet. 
            Every tire we sell meets our high standards for durability and performance.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link href={`/${brand.slug}`}>
                <Card className="h-full hover-elevate overflow-visible cursor-pointer group" data-testid={`card-brand-${brand.name.toLowerCase()}`}>
                  <CardContent className="p-6">
                    <div
                      className={`w-full h-24 rounded-md ${brand.color} flex items-center justify-center mb-4 group-hover:scale-[1.02] transition-transform duration-300 p-4`}
                    >
                      <img 
                        src={brand.logo} 
                        alt={`${brand.name} logo`}
                        className="max-h-full max-w-full object-contain"
                        width="200"
                        height="80"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      {brand.name}
                      <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">{brand.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            Looking for a specific brand or size?{" "}
            <a
              href="tel:3233425080"
              className="text-primary font-medium hover-elevate px-1 rounded-md"
              data-testid="link-call-brands"
            >
              Call us today
            </a>{" "}
            for availability and pricing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
