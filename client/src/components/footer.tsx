import { MapPin, Phone, Clock } from "lucide-react";
import { SiFacebook, SiInstagram, SiYelp, SiGoogle, SiVisa, SiMastercard, SiAmericanexpress, SiDiscover, SiApplepay, SiGooglepay } from "react-icons/si";
import { Link, useLocation } from "wouter";
import logoImage from "@assets/image_1769200928561.png";

export function Footer() {
  const currentYear = new Date().getFullYear();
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
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="block mb-6">
              <img 
                src={logoImage} 
                alt="Prime Line Tires, Inc." 
                className="h-12 w-auto brightness-0 invert"
                width="120"
                height="48"
                loading="lazy"
                data-testid="footer-logo"
              />
            </Link>
            <p className="text-background/70 mb-6">
              Southern California's trusted wholesale commercial truck tire supplier 
              since 1994. Quality tires at wholesale prices.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/PrimeLineTiresInc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate"
                data-testid="footer-facebook"
                aria-label="Facebook"
              >
                <SiFacebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/primelinetiresinc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate"
                data-testid="footer-instagram"
                aria-label="Instagram"
              >
                <SiInstagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://www.yelp.com/biz/prime-line-tires-vernon-4"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate"
                data-testid="footer-yelp"
                aria-label="Yelp"
              >
                <SiYelp className="h-5 w-5" />
                <span className="sr-only">Yelp</span>
              </a>
              <a
                href="https://www.google.com/maps/place/Prime+Line+Tires,+Inc./@33.9909741,-118.2342333,17z/data=!4m6!3m5!1s0x80c2c900311f2f65:0x73621a062e2804fa!8m2!3d33.9909741!4d-118.2342333!16s%2Fg%2F11x2ltssdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate"
                data-testid="footer-google"
                aria-label="Google Maps"
              >
                <SiGoogle className="h-5 w-5" />
                <span className="sr-only">Google Maps</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-background/70 hover-elevate px-2 py-1 rounded-md" data-testid="footer-home">
                  Home
                </Link>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-background/70 hover-elevate px-2 py-1 rounded-md"
                  data-testid="footer-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("careers")}
                  className="text-background/70 hover-elevate px-2 py-1 rounded-md"
                  data-testid="footer-careers"
                >
                  Careers
                </button>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-background/70 hover-elevate px-2 py-1 rounded-md"
                  data-testid="footer-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
            <h3 className="font-semibold text-lg mt-6 mb-4">Tire Brands</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/dynamo" className="text-background/70 hover-elevate px-2 py-1 rounded-md" data-testid="footer-dynamo">
                  Dynamo
                </Link>
              </li>
              <li>
                <Link href="/aplus" className="text-background/70 hover-elevate px-2 py-1 rounded-md" data-testid="footer-aplus">
                  APLUS
                </Link>
              </li>
              <li>
                <Link href="/rbp" className="text-background/70 hover-elevate px-2 py-1 rounded-md" data-testid="footer-rbp">
                  RBP
                </Link>
              </li>
              <li>
                <Link href="/arisun" className="text-background/70 hover-elevate px-2 py-1 rounded-md" data-testid="footer-arisun">
                  ARISUN
                </Link>
              </li>
              <li>
                <Link href="/pirelli" className="text-background/70 hover-elevate px-2 py-1 rounded-md" data-testid="footer-pirelli">
                  Pirelli
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/place/Prime+Line+Tires,+Inc./@33.9909741,-118.2342333,17z/data=!4m6!3m5!1s0x80c2c900311f2f65:0x73621a062e2804fa!8m2!3d33.9909741!4d-118.2342333!16s%2Fg%2F11x2ltssdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 hover-elevate px-1 py-0.5 rounded-md"
                  data-testid="footer-address"
                >
                  2104 E 57th Street
                  <br />
                  Vernon, CA 90058
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="tel:3233425080"
                  className="text-background/70 hover-elevate px-1 py-0.5 rounded-md"
                  data-testid="footer-phone"
                >
                  (323) 342-5080
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-background/70">
                  <p>Mon-Fri: 7:00 AM - 5:00 PM</p>
                  <p>Sat: By Appointment</p>
                </div>
              </li>
            </ul>
            
            <h3 className="font-semibold text-lg mt-8 mb-6">Payment Methods</h3>
            <div className="grid grid-cols-3 gap-3 max-w-[200px]">
              <div className="bg-background/10 rounded-md py-2 px-3 flex items-center justify-center">
                <SiVisa className="h-6 w-10" />
              </div>
              <div className="bg-background/10 rounded-md py-2 px-3 flex items-center justify-center">
                <SiMastercard className="h-6 w-10" />
              </div>
              <div className="bg-background/10 rounded-md py-2 px-3 flex items-center justify-center">
                <SiAmericanexpress className="h-6 w-10" />
              </div>
              <div className="bg-background/10 rounded-md py-2 px-3 flex items-center justify-center">
                <SiDiscover className="h-6 w-10" />
              </div>
              <div className="bg-background/10 rounded-md py-2 px-3 flex items-center justify-center">
                <SiApplepay className="h-6 w-10" />
              </div>
              <div className="bg-background/10 rounded-md py-2 px-3 flex items-center justify-center">
                <SiGooglepay className="h-6 w-10" />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 flex-wrap">
            <p className="text-sm text-background/60">
              © {currentYear} Prime Line Tires, Inc. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6 text-sm flex-wrap">
              <Link href="/privacy-policy" className="text-background/60 hover-elevate px-2 py-1 rounded-md" data-testid="footer-privacy">
                Privacy Policy
              </Link>
              <Link href="/return-policy" className="text-background/60 hover-elevate px-2 py-1 rounded-md" data-testid="footer-return">
                Return Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
