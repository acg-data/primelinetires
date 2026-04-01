import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { QuoteForm } from "@/components/quote-form";
import { Link } from "wouter";

import pirelliH89EVO from "@assets/H89EVO_1770219363920.webp";
import pirelliR89 from "@assets/R89__1770228654964.webp";
import pirelliH94 from "@assets/H94_1770219363932.webp";
import pirelliFH01 from "@assets/FH01TM_1770219363930.webp";
import pirelliMG89 from "@assets/MG89_1770219363928.webp";
import pirelliG02Pro from "@assets/G02PRO_1770219363927.webp";
import pirelliFG01 from "@assets/FG01TM_1770219363925.webp";
import pirelliR89Drive from "@assets/R89-DRIVE_1770219363923.webp";
import pirelliH89EvoDrive from "@assets/H89_EVO_DRIVE_1770306904848.webp";
import pirelliH94Drive from "@assets/H94_DRIVE_1770306914531.webp";
import pirelliH89Trailer from "@assets/H89_TRAILER_1770306925175.webp";
import pirelliFH01Energy from "@assets/FH_01_ENERGY_1770307230920.webp";
import pirelliR02ProwaySteer from "@assets/R02_PROWAY_STEER_1770307348386.webp";
import pirelliFR01 from "@assets/FR_01_1770307359023.webp";
import pirelliR02ProfuelSteer from "@assets/R02_PROFUEL_STEER_1770307368701.webp";
import pirelliR89CsDrive from "@assets/R89_CS_DRIVE_1770307377348.webp";
import pirelliR02ProwayDrive from "@assets/R02_PROWAY_DRIVE_1770307642839.webp";
import pirelliTR01 from "@assets/TR_01_1770307384349.webp";
import pirelliR02ProfuelDrive from "@assets/R02_PROFUEL_DRIVE_1770307958480.webp";
import pirelliR02ProTrailer225 from "@assets/R02_PRO_TRAILER_22.5_1770307965272.webp";
import pirelliH89RegionalTrailer from "@assets/H89_REGIONAL_TRAILER_1770307974177.webp";
import pirelliFH15 from "@assets/FH15_1770307981386.webp";
import pirelliR02ProTrailer175195 from "@assets/R02_PRO_TRAILER_17.5_&_19.5_1770307990861.webp";
import pirelliU02UrbanEPro from "@assets/U02_URBAN-e_PRO_MULTIAXLE_1770308001241.webp";
import pirelliMC01 from "@assets/MC_01_1770308007548.webp";
import pirelliG02OnOffMultiaxle from "@assets/G02_ON-OFF_MULTIAXLE_1770308496867.webp";
import pirelliFG85 from "@assets/FG85_1770308506767.webp";
import pirelliG02OnOffDrive from "@assets/G02_ON-OFF_DRIVE_1770308514856.webp";
import pirelliTG01 from "@assets/TG_01_1770308521656.webp";
import pirelliTG85 from "@assets/TG85_1770308525568.webp";
import pirelliS02Pista from "@assets/S02_PISTA_1770308532222.webp";
import pirelliPS22Pista from "@assets/PS22_PISTA_1770308539858.webp";
import pirelliTQ01 from "@assets/TQ_01_1770308546188.webp";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const tireModels = [
  {
    name: "H89EVO",
    slug: "h89evo",
    image: pirelliH89EVO,
    description: "The perfect balance between fuel efficiency and high mileage for long haul service.",
  },
  {
    name: "R89",
    slug: "r89",
    image: pirelliR89,
    description: "Designed for steer axles providing high durability, comfort and mileage for regional operations.",
  },
  {
    name: "H94 Coach",
    slug: "h94",
    image: pirelliH94,
    description: "Designed to deliver fuel efficiency, comfort and high mileage for long distance coach service.",
  },
  {
    name: "FH:01™ Coach",
    slug: "fh01",
    image: pirelliFH01,
    description: "The optimal combination between fuel efficiency, high mileage and steering precision.",
  },
  {
    name: "MG89",
    slug: "mg89",
    image: pirelliMG89,
    description: "Robust high load carrying capacity all-position tire designed for high scrub refuse and sanitation operations.",
  },
  {
    name: "G02Pro",
    slug: "g02pro",
    image: pirelliG02Pro,
    description: "The latest generation of all position tires for mixed use service featuring low operational costs, extended tire life and great durability.",
  },
  {
    name: "FG:01™",
    slug: "fg01",
    image: pirelliFG01,
    description: "Designed for steer all position on vehicles used in severe service operation, features chip & cut resistant compound and grip in on-off road application.",
  },
  {
    name: "R89 Drive",
    slug: "r89-drive",
    image: pirelliR89Drive,
    description: "A high-quality open-shoulder drive tire designed for regional use, delivering durability, excellent braking, and dependable traction in all weather for the entire life of the tire.",
  },
  {
    name: "H89 EVO Drive",
    slug: "h89-evo-drive",
    image: pirelliH89EvoDrive,
    description: "The perfect balance between fuel efficiency and high mileage for long haul service.",
  },
  {
    name: "H94 Drive",
    slug: "h94-drive",
    image: pirelliH94Drive,
    description: "The perfect balance between fuel efficiency and high mileage for long haul service.",
  },
  {
    name: "H89 Trailer",
    slug: "h89-trailer",
    image: pirelliH89Trailer,
    description: "Engineered for fuel efficiency, extended mileage, and superior road holding for long haul transports.",
  },
  {
    name: "FH:01 ENERGY",
    slug: "fh01-energy",
    image: pirelliFH01Energy,
    description: "The optimal combination between fuel efficiency, high mileage and steering precision.",
  },
  {
    name: "R02 Proway Steer",
    slug: "r02-proway-steer",
    image: pirelliR02ProwaySteer,
    description: "Product line dedicated to versatility application with excellent Total Cost of Ownership (TCO), high mileage and durability to deliver the most efficient driving performance.",
  },
  {
    name: "FR:01",
    slug: "fr01",
    image: pirelliFR01,
    description: "Tire designed for fitment of steer axle ensuring cost efficiency, comfort and safety.",
  },
  {
    name: "R02 Profuel Steer",
    slug: "r02-profuel-steer",
    image: pirelliR02ProfuelSteer,
    description: "The latest generation of steer tires for regional transport designed for maximum versatility, efficiency and high durability standards.",
  },
  {
    name: "R89 CS Drive",
    slug: "r89-cs-drive",
    image: pirelliR89CsDrive,
    description: "Regional closed shoulder drive optimized for extended tread life, retreadability and low rolling resistance.",
  },
  {
    name: "R02 Proway Drive",
    slug: "r02-proway-drive",
    image: pirelliR02ProwayDrive,
    description: "Product line dedicated to versatility application with excellent Total Cost of Ownership (TCO), high mileage and durability to deliver the most efficient driving performance.",
  },
  {
    name: "TR:01",
    slug: "tr01",
    image: pirelliTR01,
    description: "Tire designed for fitment on drive axle ensuring cost efficiency, comfort and safety.",
  },
  {
    name: "R02 Profuel Drive",
    slug: "r02-profuel-drive",
    image: pirelliR02ProfuelDrive,
    description: "The latest generation of drive tires for regional transport designed for maximum versatility, efficiency and high durability standards.",
  },
  {
    name: "R02 Pro Trailer 22.5\"",
    slug: "r02-trailer-225",
    image: pirelliR02ProTrailer225,
    description: "The latest generation of trailer tires for regional and long-haul transport designed for maximum versatility, durability and mileage.",
  },
  {
    name: "H89 Regional Trailer",
    slug: "h89-reg-trailer",
    image: pirelliH89RegionalTrailer,
    description: "Engineered for fuel efficiency, extended mileage, and superior wet handling for regional transportation.",
  },
  {
    name: "FH15",
    slug: "fh15",
    image: pirelliFH15,
    description: "Designed for regional transport, this tire delivers exceptional durability and extended mileage, even in high-scrub operations.",
  },
  {
    name: "R02 Pro Trailer 17.5\" & 19.5\"",
    slug: "r02-trailer-175",
    image: pirelliR02ProTrailer175195,
    description: "The latest generation of trailer tires for regional and long-haul transport designed for maximum versatility, durability and mileage.",
  },
  {
    name: "U02 Urban-e Pro Multiaxle",
    slug: "u02-urban-e-pro",
    image: pirelliU02UrbanEPro,
    description: "The latest generation of tires specifically designed for electric & hybrid engine urban transport featuring an increased load capacity and improved levels of comfort and sustainability.",
  },
  {
    name: "MC:01",
    slug: "mc01",
    image: pirelliMC01,
    description: "Designed to offer great mileage, reduced fuel consumption, enhanced road grip and ride comfort.",
  },
  {
    name: "G02 On-Off Multiaxle",
    slug: "g02-multiaxle",
    image: pirelliG02OnOffMultiaxle,
    description: "The latest generation all position tire designed for severe service, featuring high retreadability and chip & cut resistant compound for outstanding on-off road performance.",
  },
  {
    name: "FG85",
    slug: "fg85",
    image: pirelliFG85,
    description: "All position tire, dedicated to mixed use vehicles, engineered to resist to severe service, enhancing integrity, resistance to laceration and retreadability.",
  },
  {
    name: "G02 On-Off Drive",
    slug: "g02-off-drive",
    image: pirelliG02OnOffDrive,
    description: "The latest generation of drive tires designed for severe service, featuring high retreadability and chip & cut resistant compound for outstanding on-off road traction performance.",
  },
  {
    name: "TG:01",
    slug: "tg01",
    image: pirelliTG01,
    description: "Designed for fitment on drive axle of vehicles used in construction sites, and delivers resistance to laceration, high traction on rough terrains and mud, and mileage on asphalt roads.",
  },
  {
    name: "TG85",
    slug: "tg85",
    image: pirelliTG85,
    description: "Sturdy drive tire, engineered to resist to severe service, enhancing integrity, chip & cut compound resistant to laceration that provide excellent retreadability.",
  },
  {
    name: "S02 Pista",
    slug: "s02-pista",
    image: pirelliS02Pista,
    description: "Great structural durability for extreme and demanding off-the-road situations and various types of terrains. Ideal for traction on natural loose surfaces, tracks, mud, grass and sand, even on asphalt.",
  },
  {
    name: "PS22 Pista",
    slug: "ps22-pista",
    image: pirelliPS22Pista,
    description: "Great structural durability for extreme and demanding off-the-road situations and various types of terrains. Ideal for traction on natural loose surfaces, tracks, mud, grass and sand, even on asphalt.",
  },
  {
    name: "TQ:01",
    slug: "tq01",
    image: pirelliTQ01,
    description: "Designed to equip all axles on vehicles used on off-road routes in highly aggressive conditions such as mining, quarrying and heavy construction.",
  },
];

export default function PirelliPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Pirelli Commercial Truck Tires | Prime Line Tires"
        description="Authorized Pirelli truck tire dealer. 30+ models for steer, drive, and trailer at wholesale prices with FET included."
        canonical="/pirelli"
      />
      <Header />
      
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 italic" data-testid="text-brand-title">
              Pirelli
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Pirelli, founded in Milan in 1872, brings over 150 years of tire innovation to the commercial truck industry. Renowned for performance excellence and cutting-edge technology developed through motorsport partnerships, Pirelli commercial tires deliver exceptional durability, fuel efficiency, and reliability for demanding fleet operations.
            </p>
            <p className="text-primary font-semibold mt-4">
              Key words for Pirelli tire: Performance excellence; Italian engineering
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {tireModels.map((tire, index) => (
              <motion.div
                key={tire.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="flex-shrink-0 flex items-center justify-center">
                        <img
                          loading="lazy"
                          src={tire.image}
                          alt={`Pirelli ${tire.name}`}
                          className="w-32 h-auto object-contain"
                          data-testid={`img-tire-${tire.slug}`}
                        />
                      </div>
                      <div className="flex-1 space-y-4">
                        <h2 className="text-2xl font-bold">{tire.name}</h2>
                        <p className="text-muted-foreground text-sm">{tire.description}</p>
                        <Link href={`/${tire.slug}`} onClick={() => window.scrollTo(0, 0)}>
                          <Button variant="outline" className="border-primary text-primary" data-testid={`button-view-${tire.slug}`}>
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16 max-w-md mx-auto"
          >
            <QuoteForm />
          </motion.div>

          <RelatedLinks pageType="brand" currentBrandSlug="pirelli" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
