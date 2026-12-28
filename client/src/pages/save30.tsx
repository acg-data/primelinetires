import { useEffect } from "react";
import { Phone, ArrowDown, BadgeDollarSign, Truck, ShieldCheck } from "lucide-react";
import { AdQuoteForm } from "@/components/ad-quote-form";
import pirelliH89 from "@assets/H89EVO_1770219363920.webp";
import dynamoMtr02 from "@assets/image_1769199546959.webp";
const arisunAs600 = "/assets/arisun-as600.png";
import { SEO } from "@/components/seo";
import { trackUniversalAdsPageView } from "@/lib/universal-ads-pixel";

const PHONE_HREF = "tel:3233425080";
const PHONE = "(323) 342-5080";

const reasons = [
  { icon: BadgeDollarSign, title: "Wholesale pricing", text: "Stop paying retail. Buy wholesale, with FET included in the price." },
  { icon: Truck, title: "Free local delivery", text: "Free delivery within a 20 mile radius of our Vernon warehouse." },
  { icon: ShieldCheck, title: "30+ years trusted", text: "Serving Southern California owner-operators and fleets. Open to the public." },
];

const brands = ["arisun", "dynamo", "aplus", "rbp", "pirelli", "bridgestone", "firestone", "yokohama", "continental"];

// Copied from the product pages: update here when these prices change.
const examples = [
  { name: "Pirelli H89EVO", size: "295/75 R22.5", price: "$455", image: pirelliH89 },
  { name: "Arisun AS 600", size: "11 R22.5", price: "$264", image: arisunAs600 },
  { name: "Dynamo MTR02", size: "11R22.5 Trailer", price: "$245", image: dynamoMtr02 },
];

// Road-stripe divider that sets the ad page apart from the main site.
function Stripe() {
  return (
    <div
      aria-hidden="true"
      className="h-3 w-full"
      style={{ backgroundImage: "repeating-linear-gradient(135deg, hsl(var(--primary)) 0 24px, #0b0d12 24px 48px)" }}
    />
  );
}

export default function Save30() {
  useEffect(() => {
    trackUniversalAdsPageView();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      <SEO
        title="Save 30%+ on Commercial Truck Tires | Prime Line Tires"
        description="Saw our commercial? Prime Line Tires helps you save 30%+ on commercial truck tires. Get a free quote today."
        canonical="/save30"
      />

      <header className="bg-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <img src="/assets/logos/prime-line-tires-logo.webp" alt="Prime Line Tires" className="h-10 sm:h-12 w-auto" />
          <a href={PHONE_HREF} className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-bold text-white whitespace-nowrap" data-testid="save30-header-call">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{PHONE}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>
      <Stripe />

      <main>
        <section
          className="bg-cover bg-center"
          style={{ backgroundImage: "linear-gradient(rgba(11,13,18,.86), rgba(11,13,18,.95)), url('/assets/hero-truck.webp')" }}
        >
          <div className="container mx-auto px-4 py-12 lg:py-16 grid gap-10 lg:grid-cols-[1.25fr_1fr] items-start">
            <div className="text-center lg:text-left lg:pt-10">
              <p className="inline-block rounded-full border border-white/30 px-5 py-2 text-lg font-semibold uppercase tracking-widest">
                Saw our commercial?
              </p>
              <h1 className="mt-6 font-black uppercase leading-none">
                <span className="block text-5xl sm:text-7xl">Save</span>
                <span className="block text-primary text-[7rem] sm:text-[12rem] tracking-tighter">30%+</span>
                <span className="block text-4xl sm:text-6xl">on commercial truck tires</span>
              </h1>
              <p className="mt-6 text-2xl text-white/90 max-w-xl mx-auto lg:mx-0">
                We help truckers and fleets save 30%+ on steer, drive and trailer tires. Same tires, lower price.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a href={PHONE_HREF} className="flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-4 text-2xl font-bold" data-testid="save30-hero-call">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call {PHONE}
                </a>
                <a href="#quote" className="flex lg:hidden items-center justify-center gap-2 rounded-md bg-white px-8 py-4 text-2xl font-bold text-[#0b0d12]" data-testid="save30-quote-link">
                  Get my free quote
                  <ArrowDown className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div id="quote" className="scroll-mt-4">
              <AdQuoteForm />
            </div>
          </div>
        </section>
        <Stripe />

        <section className="bg-white text-[#0b0d12]">
          <div className="container mx-auto max-w-4xl px-4 pt-14 text-center">
            <h2 className="text-4xl sm:text-6xl font-black uppercase leading-tight">
              The exact same tires.<br /><span className="text-primary">A lower price.</span>
            </h2>
            <p className="mt-5 text-xl sm:text-2xl">
              Same brand. Same model. Same size. We're a wholesale distributor, so you don't pay retail.
            </p>
            <div className="mt-10 space-y-5 text-left text-xl sm:text-2xl font-bold">
              <div>
                <p className="mb-2">Retail price</p>
                <div className="h-16 w-full rounded-md bg-gray-300" />
              </div>
              <div>
                <p className="mb-2">Prime Line price</p>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-[70%] rounded-md bg-primary" />
                  <span className="text-2xl sm:text-4xl font-black text-primary">30%+ less</span>
                </div>
              </div>
            </div>
          </div>
          <div className="container mx-auto px-4 pt-16">
            <h3 className="text-center text-3xl sm:text-4xl font-black uppercase">Our prices, FET included</h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {examples.map((tire) => (
                <div key={tire.name} className="rounded-xl border-2 border-gray-200 p-6 text-center">
                  <img src={tire.image} alt={`${tire.name} tire`} className="mx-auto h-48 w-full object-contain" loading="lazy" />
                  <p className="mt-4 text-2xl font-bold">{tire.name}</p>
                  <p className="text-xl text-gray-600">{tire.size}</p>
                  <p className="mt-2 text-6xl font-black text-primary">{tire.price}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="container mx-auto px-4 py-14">
            <h2 className="text-center text-4xl sm:text-5xl font-black uppercase">How we help you save</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {reasons.map(({ icon: Icon, title, text }) => (
                <div key={title} className="text-center">
                  <Icon className="mx-auto h-10 w-10 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-2xl font-bold">{title}</h3>
                  <p className="mt-2 text-xl text-gray-600">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {brands.map((brand) => (
                <img key={brand} src={`/assets/logos/${brand}-logo.webp`} alt={`${brand} tires`} className="h-8 w-24 object-contain" loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary px-4 py-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-black uppercase">Ready to stop paying retail?</h2>
          <a href={PHONE_HREF} className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-8 py-4 text-2xl font-bold text-[#0b0d12]" data-testid="save30-bottom-call">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {PHONE}
          </a>
        </section>
      </main>

      <footer className="px-4 py-8 text-center text-base text-white/70">
        <p>Prime Line Tires, Inc. · 2104 E 57th Street, Vernon, CA 90058</p>
        <p className="mt-2">
          <a href="/privacy" className="underline">Privacy Policy</a>
        </p>
      </footer>
    </div>
  );
}
