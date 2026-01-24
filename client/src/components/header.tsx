import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, MapPin, Clock, ChevronDown, ChevronRight } from "lucide-react";
import { SiFacebook, SiInstagram, SiYelp, SiGoogle } from "react-icons/si";
import { useLocation, Link } from "wouter";
import logoImage from "@assets/image_1769200928561.png";
import { locations } from "@shared/locations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";

const tireBrands = [
  {
    name: "Dynamo",
    id: "dynamo",
    models: [
      { name: "MTR02", slug: "mtr02" },
    ],
  },
  {
    name: "APLUS",
    id: "aplus",
    models: [
      { name: "SL101", slug: "sl101" },
      { name: "DL301", slug: "dl301" },
      { name: "TL001", slug: "tl001" },
    ],
  },
  {
    name: "RBP",
    id: "rbp",
    models: [
      { name: "Deliveror D", slug: "deliveror-d" },
      { name: "Expressor T", slug: "expressor-t" },
    ],
  },
  {
    name: "ARISUN",
    id: "arisun",
    models: [
      { name: "AT570", slug: "at570" },
      { name: "AT552", slug: "at552" },
      { name: "AT563", slug: "at563" },
      { name: "AS673", slug: "as673" },
      { name: "AS600+", slug: "as600" },
      { name: "AD737", slug: "ad737" },
      { name: "AD759", slug: "ad759" },
      { name: "AD755", slug: "ad755" },
    ],
  },
];

const featuredLocations = locations
  .filter(loc => loc.tier <= 2)
  .sort((a, b) => a.city.localeCompare(b.city));

const headerLocations = [
  { slug: "los-angeles", city: "Los Angeles" },
  { slug: "san-diego", city: "San Diego" },
  { slug: "long-beach", city: "Long Beach" },
  { slug: "riverside", city: "Riverside" },
  { slug: "anaheim", city: "Anaheim" },
];

function MobileTiresMenu({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [expandedBrand, setExpandedBrand] = useState<string | null>(null);

  return (
    <div className="py-2 px-4">
      <p className="text-sm font-medium text-muted-foreground mb-2">Commercial Semi Tires</p>
      <div className="flex flex-col gap-1 pl-2">
        {tireBrands.map((brand) => (
          <div key={brand.id}>
            <button
              onClick={() => setExpandedBrand(expandedBrand === brand.id ? null : brand.id)}
              className="w-full text-left py-2 px-3 rounded-md hover-elevate text-sm font-medium flex items-center justify-between"
              data-testid={`mobile-nav-brand-${brand.id}`}
            >
              {brand.name}
              <ChevronRight className={`h-4 w-4 transition-transform ${expandedBrand === brand.id ? 'rotate-90' : ''}`} />
            </button>
            {expandedBrand === brand.id && (
              <div className="flex flex-col gap-1 pl-4 mt-1">
                <button
                  onClick={() => onNavigate(`/${brand.id}`)}
                  className="text-left py-2 px-3 rounded-md hover-elevate text-sm font-medium text-primary"
                  data-testid={`mobile-nav-brand-page-${brand.id}`}
                >
                  View All {brand.name}
                </button>
                {brand.models.map((model) => (
                  <button
                    key={model.slug}
                    onClick={() => onNavigate(`/${model.slug}`)}
                    className="text-left py-2 px-3 rounded-md hover-elevate text-sm text-muted-foreground"
                    data-testid={`mobile-nav-model-${brand.id}-${model.slug}`}
                  >
                    {model.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  const scrollToSection = (id: string) => {
    if (location !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  const navigateToHome = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navigateToPage = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <div className="bg-foreground text-background py-2 hidden md:block">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2" data-testid="text-address-header">
              <MapPin className="h-4 w-4 text-primary" />
              <span>2104 E 57th Street, Vernon, CA 90058</span>
            </div>
            <div className="flex items-center gap-2" data-testid="text-hours-header">
              <Clock className="h-4 w-4 text-primary" />
              <span>Mon-Fri: 7AM-5PM | Sat: By Appointment</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/PrimeLineTiresInc/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-elevate p-1 rounded-md"
              data-testid="link-facebook"
            >
              <SiFacebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/primelinetiresinc/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-elevate p-1 rounded-md"
              data-testid="link-instagram"
            >
              <SiInstagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.yelp.com/biz/prime-line-tires-vernon-4"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-elevate p-1 rounded-md"
              data-testid="link-yelp"
            >
              <SiYelp className="h-4 w-4" />
            </a>
            <a
              href="https://www.google.com/maps/place/Prime+Line+Tires,+Inc./@33.9909741,-118.2342333,17z/data=!4m6!3m5!1s0x80c2c900311f2f65:0x73621a062e2804fa!8m2!3d33.9909741!4d-118.2342333!16s%2Fg%2F11x2ltssdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-elevate p-1 rounded-md"
              data-testid="link-google"
            >
              <SiGoogle className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4 h-16 md:h-20">
            <button onClick={navigateToHome} className="flex items-center">
              <img 
                src={logoImage} 
                alt="Prime Line Tires, Inc." 
                className="h-10 md:h-12 w-auto"
                data-testid="img-logo"
              />
            </button>

            <nav className="hidden lg:flex items-center gap-6 flex-wrap">
              <button
                onClick={navigateToHome}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-about"
              >
                About
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="text-sm font-medium hover-elevate px-2 py-1 rounded-md flex items-center gap-1"
                    data-testid="nav-tires-dropdown"
                  >
                    Commercial Semi Tires
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {tireBrands.map((brand) => (
                    <DropdownMenuSub key={brand.id}>
                      <DropdownMenuSubTrigger
                        className="cursor-pointer"
                        data-testid={`nav-brand-${brand.id}`}
                      >
                        {brand.name}
                      </DropdownMenuSubTrigger>
                      <DropdownMenuPortal>
                        <DropdownMenuSubContent className="w-40">
                          <DropdownMenuItem
                            onClick={() => navigateToPage(`/${brand.id}`)}
                            className="cursor-pointer font-medium border-b border-border mb-1"
                            data-testid={`nav-brand-page-${brand.id}`}
                          >
                            View All {brand.name}
                          </DropdownMenuItem>
                          {brand.models.map((model) => (
                            <DropdownMenuItem
                              key={model.slug}
                              onClick={() => navigateToPage(`/${model.slug}`)}
                              className="cursor-pointer"
                              data-testid={`nav-model-${brand.id}-${model.slug}`}
                            >
                              {model.name}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuSubContent>
                      </DropdownMenuPortal>
                    </DropdownMenuSub>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="text-sm font-medium hover-elevate px-2 py-1 rounded-md flex items-center gap-1"
                    data-testid="nav-locations-dropdown"
                    onClick={(e) => {
                      if (e.detail === 0) {
                        navigateToPage("/locations");
                      }
                    }}
                  >
                    <Link href="/locations" className="flex items-center gap-1">
                      Locations
                      <ChevronDown className="h-4 w-4" />
                    </Link>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem
                    onClick={() => navigateToPage("/locations")}
                    className="cursor-pointer font-medium border-b border-border mb-1"
                    data-testid="nav-locations-all"
                  >
                    View All Locations
                  </DropdownMenuItem>
                  {headerLocations.map((loc) => (
                    <DropdownMenuItem
                      key={loc.slug}
                      onClick={() => navigateToPage(`/truck-tires/${loc.slug}`)}
                      className="cursor-pointer"
                      data-testid={`nav-location-${loc.slug}`}
                    >
                      {loc.city}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <button
                onClick={() => scrollToSection("blog")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-blog"
              >
                Blog
              </button>
              <button
                onClick={() => navigateToPage("/careers")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-careers"
              >
                Careers
              </button>
              <button
                onClick={() => navigateToPage("/contact")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-contact"
              >
                Contact
              </button>
            </nav>

            <div className="flex items-center gap-3">
              <a href="tel:3233425080" className="hidden sm:block" data-testid="button-call">
                <Button>
                  <Phone className="h-4 w-4 mr-2" />
                  (323) 342-5080
                </Button>
              </a>
              <a href="tel:3233425080" className="sm:hidden" data-testid="button-call-mobile">
                <Button size="icon">
                  <Phone className="h-4 w-4" />
                </Button>
              </a>
              <button
                className="lg:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              <button
                onClick={navigateToHome}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <MobileTiresMenu onNavigate={navigateToPage} />
              <div className="py-2 px-4">
                <button
                  onClick={() => navigateToPage("/locations")}
                  className="w-full text-left py-2 px-3 rounded-md hover-elevate text-sm font-medium"
                  data-testid="mobile-nav-locations"
                >
                  Locations
                </button>
                <div className="flex flex-col gap-1 pl-4 mt-1">
                  {headerLocations.map((loc) => (
                    <button
                      key={loc.slug}
                      onClick={() => navigateToPage(`/truck-tires/${loc.slug}`)}
                      className="text-left py-2 px-3 rounded-md hover-elevate text-sm text-muted-foreground"
                      data-testid={`mobile-nav-location-${loc.slug}`}
                    >
                      {loc.city}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => scrollToSection("blog")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-blog"
              >
                Blog
              </button>
              <button
                onClick={() => navigateToPage("/careers")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-careers"
              >
                Careers
              </button>
              <button
                onClick={() => navigateToPage("/contact")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <div className="pt-2 flex flex-col gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>2104 E 57th Street, Vernon, CA 90058</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Mon-Fri: 7AM-5PM | Sat: By Appointment</span>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
