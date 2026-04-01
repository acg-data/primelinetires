import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SEO } from "@/components/seo";
import { locations } from "@shared/locations";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { RelatedLinks } from "@/components/related-links";

export default function LocationsDirectory() {
  // Sort locations alphabetically by city name
  const sortedLocations = [...locations].sort((a, b) => a.city.localeCompare(b.city));

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Truck Tire Service Areas in SoCal | Prime Line Tires"
        description="Prime Line Tires delivers wholesale commercial truck tires throughout Southern California. Browse service areas including LA, San Diego, and more."
        canonical="/locations"
      />
      <Header />
      <main className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="text-primary">Service Areas</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide wholesale commercial truck tires and professional installation services 
              throughout Southern California. Select a city below to find specific fleet solutions in your area.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {sortedLocations.map((location, index) => (
              <motion.div
                key={location.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
              >
                <Link 
                  href={`/truck-tires/${location.slug}`}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {location.city}
                    </span>
                    <p className="text-xs text-muted-foreground">{location.state}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <RelatedLinks pageType="location" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
