import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, MapPin, Clock } from "lucide-react";
import { SiFacebook, SiInstagram, SiYelp, SiGoogle } from "react-icons/si";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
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
              href="https://facebook.com/profile.php?id=61573764134148"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-elevate p-1 rounded-md"
              data-testid="link-facebook"
            >
              <SiFacebook className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com/primelinetiresinc/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-elevate p-1 rounded-md"
              data-testid="link-instagram"
            >
              <SiInstagram className="h-4 w-4" />
            </a>
            <a
              href="https://yelp.com/biz/prime-line-tires-vernon-4"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-elevate p-1 rounded-md"
              data-testid="link-yelp"
            >
              <SiYelp className="h-4 w-4" />
            </a>
            <a
              href="https://www.google.com/maps/place/Prime+Line+Tires,+Inc."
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
            <div className="flex items-center gap-3">
              <div className="flex items-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg md:text-xl">P</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg md:text-xl tracking-tight">Prime Line Tires</span>
                <span className="text-xs text-muted-foreground hidden sm:block">Wholesale Commercial Tires</span>
              </div>
            </div>

            <nav className="hidden lg:flex items-center gap-8 flex-wrap">
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("brands")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-brands"
              >
                Brands
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-services"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-testimonials"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-sm font-medium hover-elevate px-2 py-1 rounded-md"
                data-testid="nav-faq"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection("contact")}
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
                onClick={() => scrollToSection("about")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("brands")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-brands"
              >
                Brands
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-services"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-testimonials"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-left py-3 px-4 rounded-md hover-elevate font-medium"
                data-testid="mobile-nav-faq"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection("contact")}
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
