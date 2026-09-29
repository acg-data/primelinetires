export interface ProductLink {
  name: string;
  slug: string;
  brand: string;
  position: "steer" | "drive" | "trailer" | "all-position" | "mixed" | "off-road";
}

export interface BrandLink {
  name: string;
  slug: string;
  productCount: number;
}

export const brands: BrandLink[] = [
  { name: "Pirelli", slug: "pirelli", productCount: 33 },
  { name: "ARISUN", slug: "arisun", productCount: 9 },
  { name: "APLUS", slug: "aplus", productCount: 3 },
  { name: "Dynamo", slug: "dynamo", productCount: 5 },
  { name: "RBP", slug: "rbp", productCount: 2 },
  { name: "Firestone", slug: "firestone", productCount: 1 },
  { name: "Bridgestone", slug: "bridgestone", productCount: 1 },
  { name: "Yokohama", slug: "yokohama", productCount: 1 },
  { name: "Continental", slug: "continental", productCount: 1 },
];

export const products: ProductLink[] = [
  { name: "MTR02", slug: "mtr02", brand: "Dynamo", position: "trailer" },
  { name: "MAR02", slug: "mar02", brand: "Dynamo", position: "steer" },
  { name: "MAM08", slug: "mam08", brand: "Dynamo", position: "all-position" },
  { name: "MDL05", slug: "mdl05", brand: "Dynamo", position: "drive" },
  { name: "MDR06", slug: "mdr06", brand: "Dynamo", position: "drive" },
  { name: "SL101", slug: "sl101", brand: "APLUS", position: "steer" },
  { name: "DL301", slug: "dl301", brand: "APLUS", position: "drive" },
  { name: "TL001", slug: "tl001", brand: "APLUS", position: "trailer" },
  { name: "EXPRESSOR T", slug: "expressor-t", brand: "RBP", position: "all-position" },
  { name: "DELIVEROR D", slug: "deliveror-d", brand: "RBP", position: "drive" },
  { name: "AT570", slug: "at570", brand: "ARISUN", position: "all-position" },
  { name: "AT552", slug: "at552", brand: "ARISUN", position: "steer" },
  { name: "AT563", slug: "at563", brand: "ARISUN", position: "trailer" },
  { name: "AS673", slug: "as673", brand: "ARISUN", position: "steer" },
  { name: "AS600+", slug: "as600", brand: "ARISUN", position: "steer" },
  { name: "AS 600", slug: "arisun-as600", brand: "ARISUN", position: "steer" },
  { name: "AD737", slug: "ad737", brand: "ARISUN", position: "drive" },
  { name: "AD759", slug: "ad759", brand: "ARISUN", position: "drive" },
  { name: "AD755", slug: "ad755", brand: "ARISUN", position: "drive" },
  { name: "FS591", slug: "fs591", brand: "Firestone", position: "steer" },
  { name: "R213 ECOPIA", slug: "r213-ecopia", brand: "Bridgestone", position: "steer" },
  { name: "RY617", slug: "ry617", brand: "Yokohama", position: "steer" },
  { name: "ECOPLUS HS3+", slug: "ecoplus-hs3", brand: "Continental", position: "steer" },
  { name: "H89EVO", slug: "h89evo", brand: "Pirelli", position: "steer" },
  { name: "R89", slug: "r89", brand: "Pirelli", position: "steer" },
  { name: "H94 Coach", slug: "h94", brand: "Pirelli", position: "steer" },
  { name: "FH:01 Coach", slug: "fh01", brand: "Pirelli", position: "steer" },
  { name: "MG89", slug: "mg89", brand: "Pirelli", position: "all-position" },
  { name: "G02Pro", slug: "g02pro", brand: "Pirelli", position: "all-position" },
  { name: "FG:01", slug: "fg01", brand: "Pirelli", position: "all-position" },
  { name: "R89 Drive", slug: "r89-drive", brand: "Pirelli", position: "drive" },
  { name: "H89 EVO Drive", slug: "h89-evo-drive", brand: "Pirelli", position: "drive" },
  { name: "H94 Drive", slug: "h94-drive", brand: "Pirelli", position: "drive" },
  { name: "H89 Trailer", slug: "h89-trailer", brand: "Pirelli", position: "trailer" },
  { name: "FH:01 ENERGY", slug: "fh01-energy", brand: "Pirelli", position: "steer" },
  { name: "R02 Proway Steer", slug: "r02-proway-steer", brand: "Pirelli", position: "steer" },
  { name: "FR:01", slug: "fr01", brand: "Pirelli", position: "steer" },
  { name: "R02 Profuel Steer", slug: "r02-profuel-steer", brand: "Pirelli", position: "steer" },
  { name: "R89 CS Drive", slug: "r89-cs-drive", brand: "Pirelli", position: "drive" },
  { name: "R02 Proway Drive", slug: "r02-proway-drive", brand: "Pirelli", position: "drive" },
  { name: "TR:01", slug: "tr01", brand: "Pirelli", position: "drive" },
  { name: "R02 Profuel Drive", slug: "r02-profuel-drive", brand: "Pirelli", position: "drive" },
  { name: "R02 Pro Trailer 22.5\"", slug: "r02-trailer-225", brand: "Pirelli", position: "trailer" },
  { name: "H89 Regional Trailer", slug: "h89-reg-trailer", brand: "Pirelli", position: "trailer" },
  { name: "FH15", slug: "fh15", brand: "Pirelli", position: "steer" },
  { name: "R02 Pro Trailer 17.5\" & 19.5\"", slug: "r02-trailer-175", brand: "Pirelli", position: "trailer" },
  { name: "U02 Urban-e Pro", slug: "u02-urban-e-pro", brand: "Pirelli", position: "all-position" },
  { name: "MC:01", slug: "mc01", brand: "Pirelli", position: "all-position" },
  { name: "G02 On-Off Multiaxle", slug: "g02-multiaxle", brand: "Pirelli", position: "mixed" },
  { name: "FG85", slug: "fg85", brand: "Pirelli", position: "mixed" },
  { name: "G02 On-Off Drive", slug: "g02-off-drive", brand: "Pirelli", position: "off-road" },
  { name: "TG:01", slug: "tg01", brand: "Pirelli", position: "off-road" },
  { name: "TG85", slug: "tg85", brand: "Pirelli", position: "off-road" },
  { name: "S02 Pista", slug: "s02-pista", brand: "Pirelli", position: "off-road" },
  { name: "PS22 Pista", slug: "ps22-pista", brand: "Pirelli", position: "off-road" },
  { name: "TQ:01", slug: "tq01", brand: "Pirelli", position: "off-road" },
];

export function getRelatedProducts(currentSlug: string, limit = 4): ProductLink[] {
  const current = products.find(p => p.slug === currentSlug);
  if (!current) return products.slice(0, limit);

  const sameBrandSamePosition = products.filter(
    p => p.slug !== currentSlug && p.brand === current.brand && p.position === current.position
  );
  const sameBrandDiffPosition = products.filter(
    p => p.slug !== currentSlug && p.brand === current.brand && p.position !== current.position
  );
  const diffBrandSamePosition = products.filter(
    p => p.slug !== currentSlug && p.brand !== current.brand && p.position === current.position
  );
  const diffBrandDiffPosition = products.filter(
    p => p.slug !== currentSlug && p.brand !== current.brand && p.position !== current.position
  );

  const pool = [
    ...sameBrandSamePosition,
    ...sameBrandDiffPosition,
    ...diffBrandSamePosition,
    ...diffBrandDiffPosition,
  ];

  return pool.slice(0, limit);
}

export function getOtherBrands(currentBrandSlug: string, limit = 4): BrandLink[] {
  return brands.filter(b => b.slug !== currentBrandSlug).slice(0, limit);
}

export function getBrandForProduct(productSlug: string): BrandLink | undefined {
  const product = products.find(p => p.slug === productSlug);
  if (!product) return undefined;
  return brands.find(b => b.name === product.brand);
}

export const blogLinks = [
  { title: "How to Choose the Right Semi-Truck Tires", slug: "how-to-choose-right-semi-truck-tires-2025" },
  { title: "Why Pay Retail? Save Big on Wholesale Tires", slug: "why-pay-retail-save-big-wholesale-tires" },
  { title: "The Ultimate Guide to Super Single Tires", slug: "ultimate-guide-super-single-tires" },
  { title: "Fleet Management Challenges & Solutions", slug: "fleet-management-challenges-solutions" },
  { title: "Regional vs. Long-Haul Commercial Tires", slug: "regional-vs-long-haul-commercial-tires" },
  { title: "Why Reliable Tire Distributors Are Critical", slug: "why-reliable-tire-distributors-critical" },
  { title: "What is a Tire Wholesaler?", slug: "what-is-tire-wholesaler" },
];
