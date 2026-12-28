export const validStaticRoutes = new Set([
  "/", "/landing", "/save30", "/contact", "/careers", "/locations", "/blog", "/privacy", "/returns", "/thanks",
  "/mtr02", "/mar02", "/mam08", "/mdl05", "/mdr06", "/sl101", "/dl301", "/tl001", "/deliveror-d", "/expressor-t",
  "/at570", "/at552", "/at563", "/as673", "/as600", "/arisun-as600", "/ad737", "/ad759", "/ad755",
  "/arisun", "/rbp", "/dynamo", "/aplus", "/pirelli",
  "/h89evo", "/r89", "/h94", "/fh01", "/mg89", "/g02pro", "/fg01",
  "/r89-drive", "/h89-evo-drive", "/h94-drive", "/h89-trailer", "/fh01-energy",
  "/r02-proway-steer", "/fr01", "/r02-profuel-steer", "/r89-cs-drive",
  "/r02-proway-drive", "/tr01", "/r02-profuel-drive", "/r02-trailer-225",
  "/h89-reg-trailer", "/fh15", "/r02-trailer-175", "/u02-urban-e-pro",
  "/mc01", "/g02-multiaxle", "/fg85", "/g02-off-drive", "/tg01", "/tg85",
  "/s02-pista", "/ps22-pista", "/tq01",
  "/firestone", "/fs591", "/bridgestone", "/r213-ecopia",
  "/yokohama", "/ry617", "/continental", "/ecoplus-hs3",
  "/privacy-policy", "/return-policy", "/thank-you",
  "/firestone-fs591", "/bridgestone-r213-ecopia", "/yokohama-ry617",
  "/continental-ecoplus-hs3", "/u02-urban-e-pro-multiaxle",
  "/g02-on-off-multiaxle", "/g02-on-off-drive", "/h89-regional-trailer",
  "/r02-pro-trailer-225", "/r02-pro-trailer-175-195",
]);

export const dynamicPrefixes = ["/blog/", "/truck-tires/"];

export function isValidRoute(pathname: string): boolean {
  if (validStaticRoutes.has(pathname)) return true;
  for (const prefix of dynamicPrefixes) {
    if (pathname.startsWith(prefix) && pathname.length > prefix.length) return true;
  }
  return false;
}
