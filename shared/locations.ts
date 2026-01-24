import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const locations = pgTable("locations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: text("slug").notNull().unique(),
  city: text("city").notNull(),
  state: text("state").notNull().default("CA"),
  county: text("county"),
  population: integer("population"),
  tier: integer("tier").notNull().default(4),
  serviceAreas: text("serviceAreas").array(),
  zipCodes: text("zipCodes").array(),
  heroTitle: text("heroTitle"),
  heroSubtitle: text("heroSubtitle"),
  metaTitle: text("metaTitle"),
  metaDescription: text("metaDescription"),
  faqQuestions: text("faqQuestions").array(),
  faqAnswers: text("faqAnswers").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLocationSchema = createInsertSchema(locations).omit({
  id: true,
  createdAt: true,
});

export type InsertLocation = z.infer<typeof insertLocationSchema>;
export type Location = typeof locations.$inferSelect;

export const tierConfig = {
  1: { priority: 1.0, changefreq: "daily" },
  2: { priority: 0.9, changefreq: "weekly" },
  3: { priority: 0.8, changefreq: "weekly" },
  4: { priority: 0.7, changefreq: "monthly" },
  5: { priority: 0.6, changefreq: "monthly" },
  6: { priority: 0.5, changefreq: "monthly" },
};

export const locationData = [
  {
    slug: "los-angeles",
    city: "Los Angeles",
    state: "CA",
    county: "Los Angeles County",
    population: 3878704,
    tier: 1,
    serviceAreas: ["Downtown", "Hollywood", "Santa Monica", "Burbank", "Glendale", "Pasadena", "Long Beach"],
    zipCodes: ["90001", "90002", "90003", "90004", "90005", "90006", "90007", "90008", "90009", "90010", "90011", "90012", "90013", "90014", "90015", "90016", "90017", "90018", "90019", "90020", "90021", "90023", "90024", "90025", "90026", "90027", "90028", "90029", "90031", "90032", "90033", "90034", "90035", "90036", "90037", "90038", "90039", "90041", "90042", "90043", "90044", "90045", "90046", "90047", "90048", "90049", "90056", "90057", "90058", "90059", "90061", "90062", "90063", "90064", "90065", "90066", "90067", "90068", "90069", "90071", "90077", "90089", "90094", "90095", "90210", "90212", "90230", "90232", "90247", "90248", "90272", "90290", "90291", "90292", "90293", "90402", "90403", "90404", "90405"],
    heroTitle: "Commercial Truck Tires in Los Angeles, CA",
    heroSubtitle: "Wholesale pricing for commercial fleets throughout Los Angeles County. Free local delivery available.",
    metaTitle: "Commercial Truck Tires Los Angeles | Prime Line Tires",
    metaDescription: "Premium commercial truck tires in Los Angeles, CA. Serving fleets throughout LA County with wholesale pricing, free delivery, and on-site installation. Call (818) 000-0000.",
    faqQuestions: [
      "Do you offer mobile tire service in Los Angeles?",
      "What truck tire brands do you carry in Los Angeles?",
      "Do you provide tire delivery to all of Los Angeles County?",
      "Can I get same-day tire service in Los Angeles?"
    ],
    faqAnswers: [
      "Yes, we offer mobile tire installation services throughout Los Angeles County. Our service vehicles can come to your fleet location for on-site tire changes and repairs.",
      "We stock a complete range of commercial truck tire brands including Michelin, Bridgestone, Goodyear, Continental, BFGoodrich, and specialty truck tire brands like Deliveror, Expressor, and Arisun.",
      "Yes, we provide free delivery throughout Los Angeles County for orders of 4 or more tires. Same-day delivery available for urgent fleet needs.",
      "Yes, we offer same-day tire service at our Culver City location for customers who can drop off. Emergency roadside service also available throughout LA County."
    ]
  },
  {
    slug: "san-diego",
    city: "San Diego",
    state: "CA",
    county: "San Diego County",
    population: 1404452,
    tier: 1,
    serviceAreas: ["Downtown", "La Jolla", "Del Mar", "Carlsbad", "Oceanside", "Escondido", "Chula Vista"],
    zipCodes: ["91901", "91902", "91905", "91906", "91910", "91911", "91913", "91914", "91915", "91916", "91917", "91921", "91931", "91932", "91935", "91941", "91942", "91945", "91950", "91963", "91977", "91978", "92007", "92008", "92009", "92010", "92011", "92013", "92014", "92019", "92020", "92021", "92024", "92025", "92026", "92027", "92028", "92029", "92036", "92037", "92040", "92054", "92055", "92056", "92057", "92058", "92059", "92061", "92064", "92065", "92066", "92067", "92068", "92069", "92070", "92071", "92075", "92078", "92082", "92083", "92084", "92086", "92091", "92092", "92093", "92101", "92102", "92103", "92104", "92105", "92106", "92107", "92108", "92109", "92110", "92111", "92113", "92114", "92115", "92116", "92117", "92118", "92119", "92120", "92121", "92122", "92123", "92124", "92126", "92127", "92128", "92129", "92130", "92131", "92132", "92134", "92135", "92136", "92137", "92139", "92140", "92145"],
    heroTitle: "Commercial Truck Tires in San Diego, CA",
    heroSubtitle: "Serving San Diego County fleets with wholesale truck tires and professional installation services.",
    metaTitle: "Commercial Truck Tires San Diego | Prime Line Tires",
    metaDescription: "Truck tires in San Diego, CA. Wholesale pricing for commercial fleets in San Diego County. Free delivery available. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to San Diego?",
      "What truck tire sizes are available in San Diego?",
      "Can I get fleet tire service in San Diego County?",
      "Do you carry specialty truck tires in San Diego?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout San Diego County. Free delivery on orders of 4+ tires. Same-day delivery available for emergency fleet needs.",
      "We stock all major commercial truck tire sizes including 11R22.5, 11R24.5, 295/75R22.5, and specialty sizes for fleet vehicles.",
      "Yes, we offer complete fleet tire services including mobile installation, on-site repairs, and 24/7 emergency service throughout San Diego County.",
      "Yes, we carry specialty truck tires including all-position, steer, drive, and trailer tires from premium brands like Michelin and Bridgestone."
    ]
  },
  {
    slug: "long-beach",
    city: "Long Beach",
    state: "CA",
    county: "Los Angeles County",
    population: 458813,
    tier: 1,
    serviceAreas: ["Downtown", "Belmont Shore", "Signal Hill", "Lakewood", "Cerritos", "Seal Beach", "Los Alamitos"],
    zipCodes: ["90701", "90702", "90703", "90704", "90706", "90707", "90711", "90712", "90713", "90714", "90715", "90716", "90717", "90802", "90803", "90804", "90805", "90806", "90807", "90808", "90810", "90813", "90814", "90815", "90822", "90831", "90832", "90833", "90834", "90835", "90840", "90842", "90844", "90846", "90847", "90848", "90853"],
    heroTitle: "Commercial Truck Tires in Long Beach, CA",
    heroSubtitle: "Port city truck tire specialists serving Long Beach and surrounding harbor area fleets.",
    metaTitle: "Commercial Truck Tires Long Beach | Prime Line Tires",
    metaDescription: "Truck tires for Long Beach CA fleets. Serving port and commercial vehicles with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you service truck fleets at the Port of Long Beach?",
      "What truck tire brands work best for port operations?",
      "Do you offer 24/7 tire service in Long Beach?",
      "Can you deliver tires to Long Beach port facilities?"
    ],
    faqAnswers: [
      "Yes, we specialize in serving truck fleets at both the Port of Long Beach and Port of Los Angeles with specialized port-duty tires.",
      "We recommend durable truck tires like Michelin XZE and Bridgestone R284 for port operations due to their cut and chunk resistance.",
      "Yes, we offer 24/7 emergency tire service throughout Long Beach and the entire Los Angeles Harbor area.",
      "Yes, we deliver directly to port facilities and can coordinate with your fleet dispatch for scheduled deliveries."
    ]
  },
  {
    slug: "anaheim",
    city: "Anaheim",
    state: "CA",
    county: "Orange County",
    population: 344561,
    tier: 2,
    serviceAreas: ["Disneyland Area", "Anaheim Hills", "Fullerton", "Garden Grove", "Orange", "Brea", "Placentia"],
    zipCodes: ["92801", "92802", "92804", "92805", "92806", "92807", "92808", "92809", "92814", "92815", "92816", "92817", "92825"],
    heroTitle: "Commercial Truck Tires in Anaheim, CA",
    heroSubtitle: "Orange County's trusted source for wholesale truck tires and fleet services.",
    metaTitle: "Commercial Truck Tires Anaheim | Prime Line Tires",
    metaDescription: "Truck tires in Anaheim, CA. Wholesale pricing for commercial fleets in Orange County. Free local delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you offer fleet tire service in Anaheim?",
      "What truck tire brands do you carry in Anaheim?",
      "Do you provide on-site tire installation in Anaheim?",
      "How fast can I get truck tires in Anaheim?"
    ],
    faqAnswers: [
      "Yes, we provide complete fleet tire services including mobile installation, roadside assistance, and scheduled maintenance for Anaheim fleets.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, BFGoodrich, Deliveror, Expressor, and Arisun commercial truck tires.",
      "Yes, our mobile service units can perform on-site tire installation at your Anaheim fleet location.",
      "Most tire orders are available same-day at our Culver City location or delivered to your Anaheim facility within hours."
    ]
  },
  {
    slug: "riverside",
    city: "Riverside",
    state: "CA",
    county: "Riverside County",
    population: 323757,
    tier: 2,
    serviceAreas: ["Downtown", "UCR", "Mission Inn District", "Corona", "Moreno Valley", "Perris", "Temecula"],
    zipCodes: ["92501", "92502", "92503", "92504", "92505", "92506", "92507", "92508", "92509", "92513", "92514", "92516", "92517", "92518", "92519", "92521", "92522"],
    heroTitle: "Commercial Truck Tires in Riverside, CA",
    heroSubtitle: "Inland Empire truck tire experts serving Riverside County commercial fleets.",
    metaTitle: "Commercial Truck Tires Riverside | Prime Line Tires",
    metaDescription: "Truck tires in Riverside, CA. Serving Inland Empire fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Riverside County?",
      "What truck tire sizes are available for Riverside fleets?",
      "Do you offer mobile tire service in Riverside?",
      "Can I get fleet pricing on truck tires in Riverside?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Riverside County. Free delivery on orders of 4+ tires. Same-day delivery available for urgent fleet needs.",
      "We stock all commercial truck tire sizes including 11R22.5, 295/75R22.5, 11R24.5, and specialty sizes for every fleet application.",
      "Yes, our mobile service units cover all of Riverside County for on-site tire installation and emergency repairs.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote on your fleet tire needs."
    ]
  },
  {
    slug: "irvine",
    city: "Irvine",
    state: "CA",
    county: "Orange County",
    population: 318683,
    tier: 2,
    serviceAreas: ["Irvine Spectrum", "John Wayne Airport Area", "Tustin", "Santa Ana", "Costa Mesa", "Lake Forest", "Mission Viejo"],
    zipCodes: "92602,92603,92604,92606,92610,92612,92614,92616,92618,92619,92620,92623,92697".split(","),
    heroTitle: "Commercial Truck Tires in Irvine, CA",
    heroSubtitle: "Orange County commercial truck tires with fast delivery to Irvine area businesses.",
    metaTitle: "Commercial Truck Tires Irvine | Prime Line Tires",
    metaDescription: "Truck tires in Irvine, CA. Serving Orange County fleets with wholesale pricing and free delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Irvine?",
      "What commercial truck tire brands do you carry?",
      "Can I get on-site tire service in Irvine?",
      "Do you offer fleet tire programs in Irvine?"
    ],
    faqAnswers: [
      "Yes, we provide free delivery to Irvine and all of Orange County for commercial tire orders.",
      "We carry Michelin, Bridgestone, Goodyear, Continental, and specialty brands like Deliveror and Expressor.",
      "Yes, our mobile service units can perform on-site tire installation at your Irvine fleet location.",
      "Yes, we offer fleet tire programs with volume discounts, scheduled deliveries, and 24/7 emergency service."
    ]
  },
  {
    slug: "santa-ana",
    city: "Santa Ana",
    state: "CA",
    county: "Orange County",
    population: 316184,
    tier: 2,
    serviceAreas: ["Downtown", "South Coast", "Garden Grove", "Anaheim", "Fountain Valley", "Orange", "Tustin"],
    zipCodes: ["92701", "92702", "92703", "92704", "92705", "92706", "92707", "92711", "92712", "92725", "92735", "92799"],
    heroTitle: "Commercial Truck Tires in Santa Ana, CA",
    heroSubtitle: "Orange County's source for commercial truck tires with fast service and wholesale prices.",
    metaTitle: "Commercial Truck Tires Santa Ana | Prime Line Tires",
    metaDescription: "Truck tires in Santa Ana, CA. Wholesale pricing for commercial fleets in Orange County. Call (818) 000-0000.",
    faqQuestions: [
      "Do you service commercial fleets in Santa Ana?",
      "What truck tire sizes do you have in stock?",
      "Do you offer emergency tire service in Santa Ana?",
      "Can I get same-day tire delivery in Santa Ana?"
    ],
    faqAnswers: [
      "Yes, we provide complete fleet tire services including mobile installation and roadside assistance in Santa Ana.",
      "We maintain a full inventory of commercial truck tire sizes including 11R22.5, 295/75R22.5, and 11R24.5.",
      "Yes, we offer 24/7 emergency tire service throughout Santa Ana and Orange County.",
      "Yes, same-day delivery is available for orders placed before noon. Free delivery on 4+ tire orders."
    ]
  },
  {
    slug: "fontana",
    city: "Fontana",
    state: "CA",
    county: "San Bernardino County",
    population: 214223,
    tier: 3,
    serviceAreas: ["Downtown", "Sierra Lakes", "Heritage", "Rialto", "Rancho Cucamonga", "Ontario", "Bloomington"],
    zipCodes: ["92316", "92324", "92331", "92334", "92335", "92336", "92337"],
    heroTitle: "Commercial Truck Tires in Fontana, CA",
    heroSubtitle: "Inland Empire truck tire specialists serving Fontana and surrounding industrial areas.",
    metaTitle: "Commercial Truck Tires Fontana | Prime Line Tires",
    metaDescription: "Truck tires in Fontana, CA. Serving San Bernardino County fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Fontana?",
      "What truck tire brands work for industrial fleet use?",
      "Do you offer on-site tire service in Fontana?",
      "Can I get fleet pricing on truck tires in Fontana?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Fontana and San Bernardino County. Free delivery on 4+ tire orders.",
      "We recommend durable all-position and drive tires from Michelin, Bridgestone, and Goodyear for industrial fleets.",
      "Yes, our mobile service units provide on-site tire installation throughout the Inland Empire.",
      "Yes, we offer competitive fleet pricing and volume discounts for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "huntington-beach",
    city: "Huntington Beach",
    state: "CA",
    county: "Orange County",
    population: 193151,
    tier: 3,
    serviceAreas: ["Downtown", "Beach City", "Golden West", "Ocean View", "Fountain Valley", "Costa Mesa", "Westminster"],
    zipCodes: ["92605", "92615", "92646", "92647", "92648", "92649"],
    heroTitle: "Commercial Truck Tires in Huntington Beach, CA",
    heroSubtitle: "Orange County commercial truck tires with delivery to Huntington Beach area fleets.",
    metaTitle: "Commercial Truck Tires Huntington Beach | Prime Line Tires",
    metaDescription: "Truck tires in Huntington Beach, CA. Serving Orange County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Huntington Beach?",
      "What commercial truck tire brands do you carry?",
      "Can I get fleet tire service in Huntington Beach?",
      "Do you offer emergency tire service in Huntington Beach?"
    ],
    faqAnswers: [
      "Yes, we provide free delivery to Huntington Beach and all of Orange County.",
      "We carry Michelin, Bridgestone, Goodyear, Continental, and specialty brands like Deliveror and Expressor.",
      "Yes, we offer complete fleet tire services including mobile installation and scheduled maintenance.",
      "Yes, we provide 24/7 emergency tire service throughout Huntington Beach and Orange County."
    ]
  },
  {
    slug: "glendale",
    city: "Glendale",
    state: "CA",
    county: "Los Angeles County",
    population: 191573,
    tier: 3,
    serviceAreas: ["Downtown", "Glenoaks", "Verdugo City", "La Crescenta", "Burbank", "Los Angeles", "Pasadena"],
    zipCodes: ["91201", "91202", "91203", "91204", "91205", "91206", "91207", "91208", "91210", "91214"],
    heroTitle: "Commercial Truck Tires in Glendale, CA",
    heroSubtitle: "Serving Glendale and the San Fernando Valley with commercial truck tires.",
    metaTitle: "Commercial Truck Tires Glendale | Prime Line Tires",
    metaDescription: "Truck tires in Glendale, CA. Wholesale pricing for Los Angeles County fleets. Free delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Glendale?",
      "What truck tire brands do you carry in Glendale?",
      "Can I get on-site tire service in Glendale?",
      "Do you offer fleet tire programs in Glendale?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Glendale and the San Fernando Valley. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units can perform on-site tire installation at your Glendale fleet location.",
      "Yes, we offer fleet tire programs with volume discounts and scheduled delivery services."
    ]
  },
  {
    slug: "santa-clarita",
    city: "Santa Clarita",
    state: "CA",
    county: "Los Angeles County",
    population: 230428,
    tier: 3,
    serviceAreas: ["Valencia", "Newhall", "Saugus", "Canyon Country", "Castaic", "Saugus", "Valencia North"],
    zipCodes: ["91310", "91321", "91322", "91350", "91351", "91354", "91355", "91380", "91381", "91382", "91383", "91384", "91385", "91386", "91387", "91390"],
    heroTitle: "Commercial Truck Tires in Santa Clarita, CA",
    heroSubtitle: "Santa Clarita Valley commercial truck tire specialists with fast local service.",
    metaTitle: "Commercial Truck Tires Santa Clarita | Prime Line Tires",
    metaDescription: "Truck tires in Santa Clarita, CA. Serving Santa Clarita Valley fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Santa Clarita?",
      "What truck tire brands do you carry for valley roads?",
      "Do you offer mobile tire service in Santa Clarita?",
      "Can I get same-day tire delivery in Santa Clarita?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Santa Clarita Valley. Free delivery on 4+ tire orders.",
      "We stock all major commercial truck tire brands including Michelin, Bridgestone, and Goodyear.",
      "Yes, our mobile service units provide on-site tire installation throughout Santa Clarita.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "san-bernardino",
    city: "San Bernardino",
    state: "CA",
    county: "San Bernardino County",
    population: 224775,
    tier: 3,
    serviceAreas: ["Downtown", "University District", "Wildwood", "Rialto", "Colton", "Redlands", "Loma Linda"],
    zipCodes: ["92401", "92402", "92403", "92404", "92405", "92406", "92407", "92408", "92410", "92411", "92413", "92415", "92418", "92423"],
    heroTitle: "Commercial Truck Tires in San Bernardino, CA",
    heroSubtitle: "Inland Empire truck tire experts serving San Bernardino commercial fleets.",
    metaTitle: "Commercial Truck Tires San Bernardino | Prime Line Tires",
    metaDescription: "Truck tires in San Bernardino, CA. Serving Inland Empire fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to San Bernardino?",
      "What truck tire brands work for mountain fleet operations?",
      "Do you offer on-site tire service in San Bernardino?",
      "Can I get fleet pricing on truck tires in San Bernardino?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout San Bernardino County. Free delivery on 4+ tire orders.",
      "We recommend Michelin XZE and Bridgestone R284 for mountain and highway operations.",
      "Yes, our mobile service units provide on-site tire installation throughout the Inland Empire.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "moreno-valley",
    city: "Moreno Valley",
    state: "CA",
    county: "Riverside County",
    population: 207146,
    tier: 3,
    serviceAreas: ["Downtown", "Sunnymead", "Paradise", "March Air Reserve Base", "Perris", "Riverside", "Hemet"],
    zipCodes: ["92551", "92552", "92553", "92554", "92555", "92556", "92557"],
    heroTitle: "Commercial Truck Tires in Moreno Valley, CA",
    heroSubtitle: "Riverside County truck tire specialists serving Moreno Valley commercial fleets.",
    metaTitle: "Commercial Truck Tires Moreno Valley | Prime Line Tires",
    metaDescription: "Truck tires in Moreno Valley, CA. Serving Riverside County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Moreno Valley?",
      "What truck tire sizes are available for Moreno Valley fleets?",
      "Do you offer mobile tire service in Moreno Valley?",
      "Can I get same-day tire delivery in Moreno Valley?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Moreno Valley and Riverside County. Free delivery on 4+ tire orders.",
      "We stock all commercial truck tire sizes including 11R22.5, 295/75R22.5, and specialty sizes.",
      "Yes, our mobile service units cover all of Riverside County for on-site installation.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "ontario",
    city: "Ontario",
    state: "CA",
    county: "San Bernardino County",
    population: 181212,
    tier: 3,
    serviceAreas: ["Downtown", "Ontario Airport Area", "Chino", "Rancho Cucamonga", "Upland", "Montclair", "Claremont"],
    zipCodes: ["91710", "91758", "91761", "91762", "91764", "91798"],
    heroTitle: "Commercial Truck Tires in Ontario, CA",
    heroSubtitle: "Inland Empire truck tire experts serving Ontario and Ontario International Airport area fleets.",
    metaTitle: "Commercial Truck Tires Ontario | Prime Line Tires",
    metaDescription: "Truck tires in Ontario, CA. Serving San Bernardino County fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Ontario?",
      "What truck tire brands do you carry for airport fleet use?",
      "Do you offer on-site tire service in Ontario?",
      "Can I get fleet pricing on truck tires in Ontario?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Ontario and the Inland Empire. Free delivery on 4+ tire orders.",
      "We recommend durable all-position and drive tires for airport and commercial fleet operations.",
      "Yes, our mobile service units provide on-site tire installation throughout the Inland Empire.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "rancho-cucamonga",
    city: "Rancho Cucamonga",
    state: "CA",
    county: "San Bernardino County",
    population: 176379,
    tier: 3,
    serviceAreas: ["Victoria Gardens", "Downtown", "Alta Loma", "Upland", "Ontario", "Fontana", "Chino"],
    zipCodes: ["91701", "91709", "91729", "91730", "91737", "91739", "91758", "91761", "91764"],
    heroTitle: "Commercial Truck Tires in Rancho Cucamonga, CA",
    heroSubtitle: "Inland Empire truck tire specialists serving Rancho Cucamonga commercial fleets.",
    metaTitle: "Commercial Truck Tires Rancho Cucamonga | Prime Line Tires",
    metaDescription: "Truck tires in Rancho Cucamonga, CA. Serving San Bernardino County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Rancho Cucamonga?",
      "What truck tire brands do you carry in Rancho Cucamonga?",
      "Do you offer mobile tire service in Rancho Cucamonga?",
      "Can I get same-day tire delivery in Rancho Cucamonga?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Rancho Cucamonga and the Inland Empire. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the Inland Empire.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "pomona",
    city: "Pomona",
    state: "CA",
    county: "Los Angeles County",
    population: 152263,
    tier: 3,
    serviceAreas: ["Downtown", "Cal Poly Pomona", "La Verne", "Claremont", "Montclair", "Upland", "Diamond Bar"],
    zipCodes: ["91766", "91767", "91768", "91769"],
    heroTitle: "Commercial Truck Tires in Pomona, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Pomona and Pomona Valley fleets.",
    metaTitle: "Commercial Truck Tires Pomona | Prime Line Tires",
    metaDescription: "Truck tires in Pomona, CA. Serving LA County and Pomona Valley fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Pomona?",
      "What truck tire sizes do you have in stock for Pomona fleets?",
      "Do you offer on-site tire service in Pomona?",
      "Can I get fleet pricing on truck tires in Pomona?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Pomona and the Pomona Valley. Free delivery on 4+ tire orders.",
      "We maintain a full inventory of commercial truck tire sizes including 11R22.5 and 295/75R22.5.",
      "Yes, our mobile service units provide on-site tire installation throughout the Pomona Valley.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "pasadena",
    city: "Pasadena",
    state: "CA",
    county: "Los Angeles County",
    population: 139652,
    tier: 4,
    serviceAreas: ["Old Town", "South Pasadena", "Altadena", "Monrovia", "Arcadia", "Glendale", "Los Angeles"],
    zipCodes: ["91101", "91102", "91103", "91104", "91105", "91106", "91107", "91108", "91109", "91110", "91114", "91115", "91116", "91117", "91121", "91123", "91124", "91125", "91126", "91129", "91184", "91189"],
    heroTitle: "Commercial Truck Tires in Pasadena, CA",
    heroSubtitle: "San Gabriel Valley truck tire experts serving Pasadena commercial fleets.",
    metaTitle: "Commercial Truck Tires Pasadena | Prime Line Tires",
    metaDescription: "Truck tires in Pasadena, CA. Serving San Gabriel Valley fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Pasadena?",
      "What truck tire brands do you carry for Pasadena fleets?",
      "Do you offer mobile tire service in Pasadena?",
      "Can I get same-day tire delivery in Pasadena?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Pasadena and the San Gabriel Valley. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the San Gabriel Valley.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "fullerton",
    city: "Fullerton",
    state: "CA",
    county: "Orange County",
    population: 142661,
    tier: 4,
    serviceAreas: ["Downtown", "Cal State Fullerton", "Brea", "Anaheim", "Placentia", "Yorba Linda", "La Habra"],
    zipCodes: "92831,92832,92833,92834,92835,92836,92837,92838".split(","),
    heroTitle: "Commercial Truck Tires in Fullerton, CA",
    heroSubtitle: "Orange County commercial truck tires serving Fullerton and North Orange County fleets.",
    metaTitle: "Commercial Truck Tires Fullerton | Prime Line Tires",
    metaDescription: "Truck tires in Fullerton, CA. Serving North Orange County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Fullerton?",
      "What truck tire brands do you carry in Fullerton?",
      "Do you offer fleet tire service in Fullerton?",
      "Can I get on-site tire installation in Fullerton?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Fullerton and North Orange County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, we offer complete fleet tire services including mobile installation and scheduled maintenance.",
      "Yes, our mobile service units can perform on-site tire installation at your Fullerton fleet location."
    ]
  },
  {
    slug: "orange",
    city: "Orange",
    state: "CA",
    county: "Orange County",
    population: 137941,
    tier: 4,
    serviceAreas: ["Old Town", "Orange Park Acres", "Anaheim", "Santa Ana", "Tustin", "Villa Park", "Cypress"],
    zipCodes: ["92866", "92867", "92868", "92869"],
    heroTitle: "Commercial Truck Tires in Orange, CA",
    heroSubtitle: "Orange County truck tire specialists serving Orange city and surrounding area fleets.",
    metaTitle: "Commercial Truck Tires Orange | Prime Line Tires",
    metaDescription: "Truck tires in Orange, CA. Serving Orange County fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Orange?",
      "What commercial truck tire brands do you carry?",
      "Do you offer mobile tire service in Orange?",
      "Can I get fleet pricing on truck tires in Orange?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Orange and Orange County. Free delivery on 4+ tire orders.",
      "We carry Michelin, Bridgestone, Goodyear, Continental, Deliveror, and Expressor truck tires.",
      "Yes, our mobile service units provide on-site tire installation throughout Orange County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "thousand-oaks",
    city: "Thousand Oaks",
    state: "CA",
    county: "Ventura County",
    population: 126466,
    tier: 4,
    serviceAreas: ["Downtown", "Westlake Village", "Newbury Park", "Camarillo", "Moorpark", "Simi Valley", "Agoura Hills"],
    zipCodes: ["91320", "91362", "91363", "91377", "93012", "93021"],
    heroTitle: "Commercial Truck Tires in Thousand Oaks, CA",
    heroSubtitle: "Ventura County truck tire specialists serving Thousand Oaks and Conejo Valley fleets.",
    metaTitle: "Commercial Truck Tires Thousand Oaks | Prime Line Tires",
    metaDescription: "Truck tires in Thousand Oaks, CA. Serving Ventura County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Thousand Oaks?",
      "What truck tire brands do you carry in Thousand Oaks?",
      "Do you offer mobile tire service in Thousand Oaks?",
      "Can I get same-day tire delivery in Thousand Oaks?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Thousand Oaks and Ventura County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Ventura County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "simi-valley",
    city: "Simi Valley",
    state: "CA",
    county: "Ventura County",
    population: 124473,
    tier: 4,
    serviceAreas: ["Downtown", "Simi Valley Airport", "Thousand Oaks", "Moorpark", "Santa Susana", "Chatsworth", "Granada Hills"],
    zipCodes: ["93063", "93064", "93065", "93066"],
    heroTitle: "Commercial Truck Tires in Simi Valley, CA",
    heroSubtitle: "Ventura County commercial truck tires serving Simi Valley and surrounding area fleets.",
    metaTitle: "Commercial Truck Tires Simi Valley | Prime Line Tires",
    metaDescription: "Truck tires in Simi Valley, CA. Serving Ventura County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Simi Valley?",
      "What truck tire brands do you carry for Simi Valley roads?",
      "Do you offer on-site tire service in Simi Valley?",
      "Can I get fleet pricing on truck tires in Simi Valley?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Simi Valley and Ventura County. Free delivery on 4+ tire orders.",
      "We stock all major commercial truck tire brands including Michelin, Bridgestone, and Goodyear.",
      "Yes, our mobile service units provide on-site tire installation throughout Simi Valley.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "victorville",
    city: "Victorville",
    state: "CA",
    county: "San Bernardino County",
    population: 137644,
    tier: 4,
    serviceAreas: ["Downtown", "Apple Valley", "Hesperia", "Adelanto", "Barstow", "Las Vegas", "San Bernardino"],
    zipCodes: ["92301", "92307", "92308", "92309", "92310", "92311", "92312", "92327", "92342", "92345", "92347", "92356", "92368", "92371", "92392", "92393", "92394", "92395", "92398", "92399"],
    heroTitle: "Commercial Truck Tires in Victorville, CA",
    heroSubtitle: "High Desert truck tire specialists serving Victorville and I-15 corridor fleets.",
    metaTitle: "Commercial Truck Tires Victorville | Prime Line Tires",
    metaDescription: "Truck tires in Victorville, CA. Serving High Desert fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Victorville?",
      "What truck tire brands work for high desert conditions?",
      "Do you offer mobile tire service in Victorville?",
      "Can I get same-day tire delivery in Victorville?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Victorville and the High Desert region. Free delivery on 4+ tire orders.",
      "We recommend tires with desert-rated compounds like Michelin XDE and Bridgestone M726EL for high desert conditions.",
      "Yes, our mobile service units cover the High Desert including Victorville, Apple Valley, and Hesperia.",
      "Yes, same-day delivery is available for orders placed before noon. Next-day for Victorville area."
    ]
  },
  {
    slug: "burbank",
    city: "Burbank",
    state: "CA",
    county: "Los Angeles County",
    population: 107337,
    tier: 4,
    serviceAreas: ["Downtown", "Media District", "Bob Hope Airport", "Glendale", "North Hollywood", "Toluca Lake", "Studio City"],
    zipCodes: ["91501", "91502", "91504", "91505", "91506", "91510", "91521", "91522", "91523", "91526"],
    heroTitle: "Commercial Truck Tires in Burbank, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Burbank media and commercial fleets.",
    metaTitle: "Commercial Truck Tires Burbank | Prime Line Tires",
    metaDescription: "Truck tires in Burbank, CA. Serving Burbank and San Fernando Valley fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Burbank?",
      "What truck tire brands do you carry for media industry fleets?",
      "Do you offer on-site tire service in Burbank?",
      "Can I get emergency tire service in Burbank?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Burbank and the San Fernando Valley. Free delivery on 4+ tire orders.",
      "We stock low-profile and specialty tires for media industry vehicles and production trucks.",
      "Yes, our mobile service units provide on-site tire installation throughout Burbank.",
      "Yes, we offer 24/7 emergency tire service throughout Burbank and the San Fernando Valley."
    ]
  },
  {
    slug: "carson",
    city: "Carson",
    state: "CA",
    county: "Los Angeles County",
    population: 95840,
    tier: 4,
    serviceAreas: ["Downtown", "Carson Industrial Area", "Long Beach", "Torrance", "Wilmington", "Harbor City", "San Pedro"],
    zipCodes: ["90745", "90746", "90747", "90748", "90810", "90895"],
    heroTitle: "Commercial Truck Tires in Carson, CA",
    heroSubtitle: "Los Angeles Harbor area truck tire specialists serving Carson and port-related fleets.",
    metaTitle: "Commercial Truck Tires Carson | Prime Line Tires",
    metaDescription: "Truck tires in Carson, CA. Serving Carson and LA Harbor fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Carson?",
      "What truck tire brands work for port operations?",
      "Do you offer on-site tire service in Carson?",
      "Can I get fleet pricing on truck tires in Carson?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Carson and the LA Harbor area. Free delivery on 4+ tire orders.",
      "We recommend durable tires like Michelin XZE and Bridgestone R284 for port and industrial operations.",
      "Yes, our mobile service units provide on-site tire installation throughout the Harbor area.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "carlsbad",
    city: "Carlsbad",
    state: "CA",
    county: "San Diego County",
    population: 115382,
    tier: 4,
    serviceAreas: ["Village", "Camp Pendleton", "Oceanside", "Vista", "Encinitas", "Del Mar", "San Diego"],
    zipCodes: ["92008", "92009", "92010", "92011", "92056", "92057", "92081"],
    heroTitle: "Commercial Truck Tires in Carlsbad, CA",
    heroSubtitle: "San Diego County truck tire specialists serving Carlsbad and North County coastal fleets.",
    metaTitle: "Commercial Truck Tires Carlsbad | Prime Line Tires",
    metaDescription: "Truck tires in Carlsbad, CA. Serving San Diego County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Carlsbad?",
      "What truck tire brands do you carry in Carlsbad?",
      "Do you offer mobile tire service in Carlsbad?",
      "Can I get same-day tire delivery in Carlsbad?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Carlsbad and North San Diego County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout North County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "torrance",
    city: "Torrance",
    state: "CA",
    county: "Los Angeles County",
    population: 147067,
    tier: 4,
    serviceAreas: ["Downtown", "Del Amo", "South Bay", "Redondo Beach", "Manhattan Beach", "Harbor City", "Carson"],
    zipCodes: ["90501", "90502", "90503", "90504", "90505", "90506"],
    heroTitle: "Commercial Truck Tires in Torrance, CA",
    heroSubtitle: "South Bay truck tire specialists serving Torrance and surrounding commercial fleets.",
    metaTitle: "Commercial Truck Tires Torrance | Prime Line Tires",
    metaDescription: "Truck tires in Torrance, CA. Serving South Bay fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Torrance?",
      "What truck tire brands do you carry for South Bay fleets?",
      "Do you offer on-site tire service in Torrance?",
      "Can I get fleet pricing on truck tires in Torrance?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Torrance and the South Bay. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the South Bay.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "lancaster",
    city: "Lancaster",
    state: "CA",
    county: "Los Angeles County",
    population: 173498,
    tier: 4,
    serviceAreas: ["Downtown", "Antelope Valley", "Palmdale", "Quartz Hill", "Lake Los Angeles", "Rosamond", "Mojave"],
    zipCodes: ["93534", "93535", "93536", "93539", "93543", "93550", "93551", "93552", "93553", "93560", "93590", "93591"],
    heroTitle: "Commercial Truck Tires in Lancaster, CA",
    heroSubtitle: "Antelope Valley truck tire specialists serving Lancaster and desert corridor fleets.",
    metaTitle: "Commercial Truck Tires Lancaster | Prime Line Tires",
    metaDescription: "Truck tires in Lancaster, CA. Serving Antelope Valley fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Lancaster?",
      "What truck tire brands work for desert highway conditions?",
      "Do you offer on-site tire service in Lancaster?",
      "Can I get same-day tire delivery in Lancaster?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Lancaster and the Antelope Valley. Free delivery on 4+ tire orders.",
      "We recommend tires with heat-resistant compounds for desert highway conditions.",
      "Yes, our mobile service units provide on-site tire installation throughout the Antelope Valley.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "palmdale",
    city: "Palmdale",
    state: "CA",
    county: "Los Angeles County",
    population: 168970,
    tier: 4,
    serviceAreas: ["Downtown", "Lancaster", "Quartz Hill", "Lake Los Angeles", "Rosamond", "Acton", "Tehachapi"],
    zipCodes: ["93550", "93551", "93552", "93553", "93590", "93591", "93599"],
    heroTitle: "Commercial Truck Tires in Palmdale, CA",
    heroSubtitle: "Antelope Valley truck tire specialists serving Palmdale and high desert fleets.",
    metaTitle: "Commercial Truck Tires Palmdale | Prime Line Tires",
    metaDescription: "Truck tires in Palmdale, CA. Serving Antelope Valley fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Palmdale?",
      "What truck tire brands do you carry for desert conditions?",
      "Do you offer mobile tire service in Palmdale?",
      "Can I get fleet pricing on truck tires in Palmdale?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Palmdale and the Antelope Valley. Free delivery on 4+ tire orders.",
      "We stock heat-resistant truck tires from Michelin, Bridgestone, and Goodyear for desert conditions.",
      "Yes, our mobile service units provide on-site tire installation throughout the Antelope Valley.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "vista",
    city: "Vista",
    state: "CA",
    county: "San Diego County",
    population: 101659,
    tier: 4,
    serviceAreas: ["Downtown", "Carlsbad", "Oceanside", "San Marcos", "Escondido", "Fallbrook", "Camp Pendleton"],
    zipCodes: ["92081", "92083", "92084", "92056", "92057"],
    heroTitle: "Commercial Truck Tires in Vista, CA",
    heroSubtitle: "San Diego County truck tire specialists serving Vista and North County fleets.",
    metaTitle: "Commercial Truck Tires Vista | Prime Line Tires",
    metaDescription: "Truck tires in Vista, CA. Serving San Diego County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Vista?",
      "What truck tire brands do you carry in Vista?",
      "Do you offer mobile tire service in Vista?",
      "Can I get same-day tire delivery in Vista?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Vista and North San Diego County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout North County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "corona",
    city: "Corona",
    state: "CA",
    county: "Riverside County",
    population: 169868,
    tier: 4,
    serviceAreas: ["Downtown", "Chino Hills", "Norco", "Riverside", "Anaheim", "Orange", "Yorba Linda"],
    zipCodes: ["92877", "92878", "92879", "92880", "92881", "92882", "92883"],
    heroTitle: "Commercial Truck Tires in Corona, CA",
    heroSubtitle: "Riverside County truck tire specialists serving Corona and Chino Hills area fleets.",
    metaTitle: "Commercial Truck Tires Corona | Prime Line Tires",
    metaDescription: "Truck tires in Corona, CA. Serving Riverside County fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Corona?",
      "What truck tire sizes do you have in stock for Corona fleets?",
      "Do you offer on-site tire service in Corona?",
      "Can I get fleet pricing on truck tires in Corona?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Corona and Riverside County. Free delivery on 4+ tire orders.",
      "We maintain a full inventory of commercial truck tire sizes including 11R22.5 and 295/75R22.5.",
      "Yes, our mobile service units provide on-site tire installation throughout Corona.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "oceanside",
    city: "Oceanside",
    state: "CA",
    county: "San Diego County",
    population: 175140,
    tier: 4,
    serviceAreas: ["Downtown", "Camp Pendleton", "Carlsbad", "Vista", "San Marcos", "Fallbrook", "Murrieta"],
    zipCodes: ["92054", "92055", "92056", "92057", "92058"],
    heroTitle: "Commercial Truck Tires in Oceanside, CA",
    heroSubtitle: "San Diego County truck tire specialists serving Oceanside and North County coastal fleets.",
    metaTitle: "Commercial Truck Tires Oceanside | Prime Line Tires",
    metaDescription: "Truck tires in Oceanside, CA. Serving San Diego County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Oceanside?",
      "What truck tire brands do you carry for Oceanside fleets?",
      "Do you offer mobile tire service in Oceanside?",
      "Can I get same-day tire delivery in Oceanside?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Oceanside and North San Diego County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout North County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "santa-monica",
    city: "Santa Monica",
    state: "CA",
    county: "Los Angeles County",
    population: 93076,
    tier: 5,
    serviceAreas: ["Downtown", "Ocean Avenue", "Montana Avenue", "Pico Boulevard", "Venice", "Marina Del Rey", "West Los Angeles"],
    zipCodes: ["90401", "90402", "90403", "90404", "90405", "90406"],
    heroTitle: "Commercial Truck Tires in Santa Monica, CA",
    heroSubtitle: "Westside truck tire specialists serving Santa Monica and surrounding coastal fleets.",
    metaTitle: "Commercial Truck Tires Santa Monica | Prime Line Tires",
    metaDescription: "Truck tires in Santa Monica, CA. Serving West Los Angeles fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Santa Monica?",
      "What truck tire brands do you carry for Santa Monica fleets?",
      "Do you offer on-site tire service in Santa Monica?",
      "Can I get same-day tire delivery in Santa Monica?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Santa Monica and the Westside. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the Westside.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "beverly-hills",
    city: "Beverly Hills",
    state: "CA",
    county: "Los Angeles County",
    population: 32701,
    tier: 5,
    serviceAreas: ["Rodeo Drive", "Beverly Hills Center", "West Hollywood", "Century City", "West Los Angeles", "Culver City", "Los Angeles"],
    zipCodes: ["90209", "90210", "90211", "90212"],
    heroTitle: "Commercial Truck Tires in Beverly Hills, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Beverly Hills and Westside fleets.",
    metaTitle: "Commercial Truck Tires Beverly Hills | Prime Line Tires",
    metaDescription: "Truck tires in Beverly Hills, CA. Serving West Los Angeles fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Beverly Hills?",
      "What truck tire brands do you carry for Beverly Hills fleets?",
      "Do you offer on-site tire service in Beverly Hills?",
      "Can I get fleet pricing on truck tires in Beverly Hills?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Beverly Hills and the Westside. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the Westside.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "west-hollywood",
    city: "West Hollywood",
    state: "CA",
    county: "Los Angeles County",
    population: 36321,
    tier: 5,
    serviceAreas: ["Sunset Strip", "Melrose Avenue", "Design District", "Beverly Hills", "Culver City", "Los Angeles", "Hollywood"],
    zipCodes: ["90046", "90048", "90069", "90038", "90027"],
    heroTitle: "Commercial Truck Tires in West Hollywood, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving West Hollywood and entertainment industry fleets.",
    metaTitle: "Commercial Truck Tires West Hollywood | Prime Line Tires",
    metaDescription: "Truck tires in West Hollywood, CA. Serving LA entertainment industry fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to West Hollywood?",
      "What truck tire brands do you carry for entertainment industry fleets?",
      "Do you offer on-site tire service in West Hollywood?",
      "Can I get emergency tire service in West Hollywood?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout West Hollywood. Free delivery on 4+ tire orders.",
      "We stock specialty tires for production trucks, catering trucks, and entertainment industry vehicles.",
      "Yes, our mobile service units provide on-site tire installation throughout West Hollywood.",
      "Yes, we offer 24/7 emergency tire service throughout West Hollywood and Los Angeles."
    ]
  },
  {
    slug: "manhattan-beach",
    city: "Manhattan Beach",
    state: "CA",
    county: "Los Angeles County",
    population: 35506,
    tier: 5,
    serviceAreas: ["Downtown", "Pier", "Hill Section", "Strand", "Hermosa Beach", "Redondo Beach", "El Segundo"],
    zipCodes: ["90266", "90267"],
    heroTitle: "Commercial Truck Tires in Manhattan Beach, CA",
    heroSubtitle: "South Bay truck tire specialists serving Manhattan Beach and coastal fleets.",
    metaTitle: "Commercial Truck Tires Manhattan Beach | Prime Line Tires",
    metaDescription: "Truck tires in Manhattan Beach, CA. Serving South Bay fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Manhattan Beach?",
      "What truck tire brands do you carry in Manhattan Beach?",
      "Do you offer on-site tire service in Manhattan Beach?",
      "Can I get same-day tire delivery in Manhattan Beach?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Manhattan Beach and the South Bay. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the South Bay.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "redondo-beach",
    city: "Redondo Beach",
    state: "CA",
    county: "Los Angeles County",
    population: 71576,
    tier: 5,
    serviceAreas: ["South Bay Galleria", "King Harbor", "Hermosa Beach", "Manhattan Beach", "Torrance", "Palos Verdes", "El Segundo"],
    zipCodes: ["90277", "90278"],
    heroTitle: "Commercial Truck Tires in Redondo Beach, CA",
    heroSubtitle: "South Bay truck tire specialists serving Redondo Beach and harbor area fleets.",
    metaTitle: "Commercial Truck Tires Redondo Beach | Prime Line Tires",
    metaDescription: "Truck tires in Redondo Beach, CA. Serving South Bay fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Redondo Beach?",
      "What truck tire brands do you carry for Redondo Beach fleets?",
      "Do you offer on-site tire service in Redondo Beach?",
      "Can I get fleet pricing on truck tires in Redondo Beach?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Redondo Beach and the South Bay. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the South Bay.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "malibu",
    city: "Malibu",
    state: "CA",
    county: "Los Angeles County",
    population: 10654,
    tier: 6,
    serviceAreas: ["Downtown Malibu", "Pacific Coast Highway", "Santa Monica Mountains", "Topanga", "Calabasas", "Thousand Oaks", "Oxnard"],
    zipCodes: ["90265", "90263", "90264", "90290"],
    heroTitle: "Commercial Truck Tires in Malibu, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Malibu and PCH corridor fleets.",
    metaTitle: "Commercial Truck Tires Malibu | Prime Line Tires",
    metaDescription: "Truck tires in Malibu, CA. Serving Malibu and PCH corridor fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Malibu?",
      "What truck tire brands do you carry for coastal conditions?",
      "Do you offer on-site tire service in Malibu?",
      "Can I get emergency tire service on PCH?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Malibu and the PCH corridor. Free delivery on 4+ tire orders.",
      "We recommend corrosion-resistant tires for coastal conditions from Michelin and Bridgestone.",
      "Yes, our mobile service units provide on-site tire installation throughout Malibu.",
      "Yes, we offer 24/7 emergency tire service along Pacific Coast Highway."
    ]
  },
  {
    slug: "santa-barbara",
    city: "Santa Barbara",
    state: "CA",
    county: "Santa Barbara County",
    population: 88642,
    tier: 6,
    serviceAreas: ["Downtown", "Funk Zone", "East Beach", "Montecito", "Goleta", "Carpinteria", "Ventura"],
    zipCodes: ["93101", "93102", "93103", "93105", "93108", "93109", "93110", "93111", "93117", "93118", "93120", "93121", "93130", "93140", "93150", "93160", "93190"],
    heroTitle: "Commercial Truck Tires in Santa Barbara, CA",
    heroSubtitle: "Santa Barbara County truck tire specialists serving coastal fleets from Ventura to San Luis Obispo.",
    metaTitle: "Commercial Truck Tires Santa Barbara | Prime Line Tires",
    metaDescription: "Truck tires in Santa Barbara, CA. Serving Santa Barbara County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Santa Barbara?",
      "What truck tire brands do you carry for Santa Barbara fleets?",
      "Do you offer on-site tire service in Santa Barbara?",
      "Can I get same-day tire delivery in Santa Barbara?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Santa Barbara County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Santa Barbara County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "ventura",
    city: "Ventura",
    state: "CA",
    county: "Ventura County",
    population: 111201,
    tier: 6,
    serviceAreas: ["Downtown", "Pierpont", "Midtown", "Ojai", "Santa Barbara", "Oxnard", "Camarillo"],
    zipCodes: ["93001", "93002", "93003", "93004", "93009"],
    heroTitle: "Commercial Truck Tires in Ventura, CA",
    heroSubtitle: "Ventura County truck tire specialists serving Ventura and surrounding coastal fleets.",
    metaTitle: "Commercial Truck Tires Ventura | Prime Line Tires",
    metaDescription: "Truck tires in Ventura, CA. Serving Ventura County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Ventura?",
      "What truck tire brands do you carry for Ventura County?",
      "Do you offer on-site tire service in Ventura?",
      "Can I get fleet pricing on truck tires in Ventura?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Ventura County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Ventura County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "oxnard",
    city: "Oxnard",
    state: "CA",
    county: "Ventura County",
    population: 197536,
    tier: 3,
    serviceAreas: ["Downtown", "Port of Hueneme", "Camarillo", "Ventura", "Santa Paula", "Fillmore", "Simi Valley"],
    zipCodes: ["93030", "93031", "93032", "93033", "93034", "93035", "93036", "93041", "93042", "93043", "93044"],
    heroTitle: "Commercial Truck Tires in Oxnard, CA",
    heroSubtitle: "Ventura County truck tire specialists serving Oxnard and port-related fleets.",
    metaTitle: "Commercial Truck Tires Oxnard | Prime Line Tires",
    metaDescription: "Truck tires in Oxnard, CA. Serving Ventura County fleets with wholesale pricing and delivery. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Oxnard?",
      "What truck tire brands work for agricultural fleet use?",
      "Do you offer on-site tire service in Oxnard?",
      "Can I get fleet pricing on truck tires in Oxnard?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Oxnard and Ventura County. Free delivery on 4+ tire orders.",
      "We recommend durable tires for agricultural vehicles and port operations from Michelin and Bridgestone.",
      "Yes, our mobile service units provide on-site tire installation throughout Ventura County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "gardena",
    city: "Gardena",
    state: "CA",
    county: "Los Angeles County",
    population: 62345,
    tier: 5,
    serviceAreas: ["Downtown", "South Gardena", "Alondra Park", "Torrance", "Carson", "Compton", "Los Angeles"],
    zipCodes: ["90247", "90248", "90249"],
    heroTitle: "Commercial Truck Tires in Gardena, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Gardena and South Bay fleets.",
    metaTitle: "Commercial Truck Tires Gardena | Prime Line Tires",
    metaDescription: "Truck tires in Gardena, CA. Serving South Bay fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Gardena?",
      "What truck tire brands do you carry in Gardena?",
      "Do you offer on-site tire service in Gardena?",
      "Can I get same-day tire delivery in Gardena?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Gardena and the South Bay. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the South Bay.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "inglewood",
    city: "Inglewood",
    state: "CA",
    county: "Los Angeles County",
    population: 107762,
    tier: 5,
    serviceAreas: ["Downtown", "Fairfax Heights", "Century Park", "Hawthorne", "Los Angeles", "Culver City", "Baldwin Hills"],
    zipCodes: ["90301", "90302", "90303", "90304", "90305", "90310"],
    heroTitle: "Commercial Truck Tires in Inglewood, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Inglewood and surrounding area fleets.",
    metaTitle: "Commercial Truck Tires Inglewood | Prime Line Tires",
    metaDescription: "Truck tires in Inglewood, CA. Serving LA County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Inglewood?",
      "What truck tire brands do you carry for Inglewood fleets?",
      "Do you offer on-site tire service in Inglewood?",
      "Can I get fleet pricing on truck tires in Inglewood?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Inglewood and LA County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Inglewood.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "downney",
    city: "Downey",
    state: "CA",
    county: "Los Angeles County",
    population: 114795,
    tier: 5,
    serviceAreas: ["Downtown", "Rio Hondo", "Santa Fe Springs", "Norwalk", "Bell Gardens", "Paramount", "Lakewood"],
    zipCodes: ["90241", "90242", "90239", "90240"],
    heroTitle: "Commercial Truck Tires in Downey, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Downey and Southeast LA County fleets.",
    metaTitle: "Commercial Truck Tires Downey | Prime Line Tires",
    metaDescription: "Truck tires in Downey, CA. Serving Southeast LA County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Downey?",
      "What truck tire brands do you carry in Downey?",
      "Do you offer on-site tire service in Downey?",
      "Can I get same-day tire delivery in Downey?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Downey and Southeast LA County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Southeast LA County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "norwalk",
    city: "Norwalk",
    state: "CA",
    county: "Los Angeles County",
    population: 105580,
    tier: 5,
    serviceAreas: ["Downtown", "Cerritos", "Downey", "Santa Fe Springs", "Whittier", "Lakewood", "Bellflower"],
    zipCodes: ["90650", "90651", "90652", "90653"],
    heroTitle: "Commercial Truck Tires in Norwalk, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Norwalk and Southeast LA County fleets.",
    metaTitle: "Commercial Truck Tires Norwalk | Prime Line Tires",
    metaDescription: "Truck tires in Norwalk, CA. Serving Southeast LA County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Norwalk?",
      "What truck tire brands do you carry for Norwalk fleets?",
      "Do you offer on-site tire service in Norwalk?",
      "Can I get fleet pricing on truck tires in Norwalk?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Norwalk and Southeast LA County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Southeast LA County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "el-monte",
    city: "El Monte",
    state: "CA",
    county: "Los Angeles County",
    population: 109450,
    tier: 5,
    serviceAreas: ["Downtown", "Valley Boulevard", "Baldwin Park", "South El Monte", "Temple City", "Rosemead", "San Gabriel"],
    zipCodes: ["91731", "91732", "91733", "91734", "91735"],
    heroTitle: "Commercial Truck Tires in El Monte, CA",
    heroSubtitle: "San Gabriel Valley truck tire specialists serving El Monte and surrounding area fleets.",
    metaTitle: "Commercial Truck Tires El Monte | Prime Line Tires",
    metaDescription: "Truck tires in El Monte, CA. Serving San Gabriel Valley fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to El Monte?",
      "What truck tire brands do you carry for El Monte fleets?",
      "Do you offer on-site tire service in El Monte?",
      "Can I get same-day tire delivery in El Monte?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout El Monte and the San Gabriel Valley. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the San Gabriel Valley.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "baldwin-park",
    city: "Baldwin Park",
    state: "CA",
    county: "Los Angeles County",
    population: 72387,
    tier: 5,
    serviceAreas: ["Downtown", "El Monte", "Irwindale", "Azusa", "West Covina", "La Puente", "Hacienda Heights"],
    zipCodes: ["91706", "91746", "91747", "91748"],
    heroTitle: "Commercial Truck Tires in Baldwin Park, CA",
    heroSubtitle: "San Gabriel Valley truck tire specialists serving Baldwin Park and surrounding area fleets.",
    metaTitle: "Commercial Truck Tires Baldwin Park | Prime Line Tires",
    metaDescription: "Truck tires in Baldwin Park, CA. Serving San Gabriel Valley fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Baldwin Park?",
      "What truck tire brands do you carry for Baldwin Park fleets?",
      "Do you offer on-site tire service in Baldwin Park?",
      "Can I get fleet pricing on truck tires in Baldwin Park?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Baldwin Park and the San Gabriel Valley. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the San Gabriel Valley.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "west-covina",
    city: "West Covina",
    state: "CA",
    county: "Los Angeles County",
    population: 106338,
    tier: 5,
    serviceAreas: ["Downtown", "Eastland Center", "Baldwin Park", "Covina", "Azusa", "La Puente", "Hacienda Heights"],
    zipCodes: ["91790", "91791", "91792", "91793"],
    heroTitle: "Commercial Truck Tires in West Covina, CA",
    heroSubtitle: "San Gabriel Valley truck tire specialists serving West Covina and surrounding area fleets.",
    metaTitle: "Commercial Truck Tires West Covina | Prime Line Tires",
    metaDescription: "Truck tires in West Covina, CA. Serving San Gabriel Valley fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to West Covina?",
      "What truck tire brands do you carry for West Covina fleets?",
      "Do you offer on-site tire service in West Covina?",
      "Can I get same-day tire delivery in West Covina?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout West Covina and the San Gabriel Valley. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout the San Gabriel Valley.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "whittier",
    city: "Whittier",
    state: "CA",
    county: "Los Angeles County",
    population: 87306,
    tier: 5,
    serviceAreas: ["Downtown", "UCLA Whittier", "Norwalk", "Santa Fe Springs", "Pico Rivera", "La Habra", "Fullerton"],
    zipCodes: ["90601", "90602", "90603", "90604", "90605", "90606", "90607", "90608", "90609", "90610"],
    heroTitle: "Commercial Truck Tires in Whittier, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Whittier and Southeast LA County fleets.",
    metaTitle: "Commercial Truck Tires Whittier | Prime Line Tires",
    metaDescription: "Truck tires in Whittier, CA. Serving Southeast LA County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Whittier?",
      "What truck tire brands do you carry for Whittier fleets?",
      "Do you offer on-site tire service in Whittier?",
      "Can I get fleet pricing on truck tires in Whittier?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Whittier and Southeast LA County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Southeast LA County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "compton",
    city: "Compton",
    state: "CA",
    county: "Los Angeles County",
    population: 94497,
    tier: 5,
    serviceAreas: ["Downtown", "East Compton", "Carson", "Gardena", "Los Angeles", "Lynwood", "Watts"],
    zipCodes: ["90220", "90221", "90222", "90223", "90224"],
    heroTitle: "Commercial Truck Tires in Compton, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving Compton and South LA County fleets.",
    metaTitle: "Commercial Truck Tires Compton | Prime Line Tires",
    metaDescription: "Truck tires in Compton, CA. Serving South LA County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Compton?",
      "What truck tire brands do you carry for Compton fleets?",
      "Do you offer on-site tire service in Compton?",
      "Can I get same-day tire delivery in Compton?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Compton and South LA County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout South LA County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "south-gate",
    city: "South Gate",
    state: "CA",
    county: "Los Angeles County",
    population: 94396,
    tier: 5,
    serviceAreas: ["Downtown", "Cudahy", "Paramount", "Bell", "Bell Gardens", "Downey", "Huntington Park"],
    zipCodes: ["90280"],
    heroTitle: "Commercial Truck Tires in South Gate, CA",
    heroSubtitle: "Los Angeles County truck tire specialists serving South Gate and Southeast LA County fleets.",
    metaTitle: "Commercial Truck Tires South Gate | Prime Line Tires",
    metaDescription: "Truck tires in South Gate, CA. Serving Southeast LA County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to South Gate?",
      "What truck tire brands do you carry for South Gate fleets?",
      "Do you offer on-site tire service in South Gate?",
      "Can I get fleet pricing on truck tires in South Gate?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout South Gate and Southeast LA County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Southeast LA County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "san-marcos",
    city: "San Marcos",
    state: "CA",
    county: "San Diego County",
    population: 96826,
    tier: 5,
    serviceAreas: ["Downtown", "Lake San Marcos", "Vista", "Escondido", "Carlsbad", "Oceanside", "Encinitas"],
    zipCodes: ["92069", "92078"],
    heroTitle: "Commercial Truck Tires in San Marcos, CA",
    heroSubtitle: "San Diego County truck tire specialists serving San Marcos and North County fleets.",
    metaTitle: "Commercial Truck Tires San Marcos | Prime Line Tires",
    metaDescription: "Truck tires in San Marcos, CA. Serving San Diego County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to San Marcos?",
      "What truck tire brands do you carry in San Marcos?",
      "Do you offer mobile tire service in San Marcos?",
      "Can I get same-day tire delivery in San Marcos?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout San Marcos and North San Diego County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout North County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "escondido",
    city: "Escondido",
    state: "CA",
    county: "San Diego County",
    population: 151556,
    tier: 4,
    serviceAreas: ["Downtown", "Lake Hodges", "San Marcos", "Vista", "Ramona", "Valley Center", "Fallbrook"],
    zipCodes: ["92025", "92026", "92027", "92029", "92030", "92046"],
    heroTitle: "Commercial Truck Tires in Escondido, CA",
    heroSubtitle: "San Diego County truck tire specialists serving Escondido and North County inland fleets.",
    metaTitle: "Commercial Truck Tires Escondido | Prime Line Tires",
    metaDescription: "Truck tires in Escondido, CA. Serving San Diego County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Escondido?",
      "What truck tire brands do you carry for Escondido fleets?",
      "Do you offer on-site tire service in Escondido?",
      "Can I get fleet pricing on truck tires in Escondido?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Escondido and North San Diego County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout North County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "temecula",
    city: "Temecula",
    state: "CA",
    county: "Riverside County",
    population: 115265,
    tier: 5,
    serviceAreas: ["Old Town", "Wine Country", "Murrieta", "Lake Elsinore", "Hemet", "Fallbrook", "Winchester"],
    zipCodes: ["92589", "92590", "92591", "92592", "92593", "92595", "92596"],
    heroTitle: "Commercial Truck Tires in Temecula, CA",
    heroSubtitle: "Riverside County truck tire specialists serving Temecula and Southwest Riverside County fleets.",
    metaTitle: "Commercial Truck Tires Temecula | Prime Line Tires",
    metaDescription: "Truck tires in Temecula, CA. Serving Riverside County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Temecula?",
      "What truck tire brands do you carry for Temecula fleets?",
      "Do you offer mobile tire service in Temecula?",
      "Can I get same-day tire delivery in Temecula?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Temecula and Southwest Riverside County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Southwest Riverside County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  },
  {
    slug: "murrieta",
    city: "Murrieta",
    state: "CA",
    county: "Riverside County",
    population: 120020,
    tier: 5,
    serviceAreas: ["Downtown", "Temecula", "Lake Elsinore", "Wildomar", "Menifee", "Hemet", "Fallbrook"],
    zipCodes: ["92562", "92563", "92564", "92584", "92590", "92591", "92592", "92595"],
    heroTitle: "Commercial Truck Tires in Murrieta, CA",
    heroSubtitle: "Riverside County truck tire specialists serving Murrieta and Southwest Riverside County fleets.",
    metaTitle: "Commercial Truck Tires Murrieta | Prime Line Tires",
    metaDescription: "Truck tires in Murrieta, CA. Serving Riverside County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Murrieta?",
      "What truck tire brands do you carry for Murrieta fleets?",
      "Do you offer on-site tire service in Murrieta?",
      "Can I get fleet pricing on truck tires in Murrieta?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Murrieta and Southwest Riverside County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Southwest Riverside County.",
      "Yes, we offer competitive fleet pricing for commercial accounts. Call for a quote."
    ]
  },
  {
    slug: "menifee",
    city: "Menifee",
    state: "CA",
    county: "Riverside County",
    population: 106215,
    tier: 5,
    serviceAreas: ["Sun City", "Romoland", "Perris", "Murrieta", "Lake Elsinore", "Hemet", "San Jacinto"],
    zipCodes: ["92584", "92585", "92586", "92587", "92596"],
    heroTitle: "Commercial Truck Tires in Menifee, CA",
    heroSubtitle: "Riverside County truck tire specialists serving Menifee and surrounding area fleets.",
    metaTitle: "Commercial Truck Tires Menifee | Prime Line Tires",
    metaDescription: "Truck tires in Menifee, CA. Serving Riverside County fleets with wholesale pricing. Call (818) 000-0000.",
    faqQuestions: [
      "Do you deliver truck tires to Menifee?",
      "What truck tire brands do you carry for Menifee fleets?",
      "Do you offer on-site tire service in Menifee?",
      "Can I get same-day tire delivery in Menifee?"
    ],
    faqAnswers: [
      "Yes, we deliver throughout Menifee and Southwest Riverside County. Free delivery on 4+ tire orders.",
      "We stock Michelin, Bridgestone, Goodyear, Continental, and specialty commercial truck tire brands.",
      "Yes, our mobile service units provide on-site tire installation throughout Southwest Riverside County.",
      "Yes, same-day delivery is available for orders placed before noon."
    ]
  }
] as const;

export type LocationData = typeof locationData[number];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return locationData.find(loc => loc.slug === slug);
}

export function getLocationsByTier(tier: number): LocationData[] {
  return locationData.filter(loc => loc.tier === tier);
}

export function getAllLocations(): LocationData[] {
  return locationData;
}
