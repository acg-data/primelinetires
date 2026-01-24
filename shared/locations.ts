export const locations = [
  {
    slug: "los-angeles",
    city: "Los Angeles",
    state: "CA",
    metatitle: "Los Angeles Commercial Truck Tires | Prime Line Tires",
    metaDescription: "Los Angeles' #1 commercial truck tire dealer. Wholesale pricing, free delivery, and 24/7 service.",
  },
] as const;

export type Location = typeof locations[number];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find(loc => loc.slug === slug);
}