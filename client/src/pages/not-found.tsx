import { Button } from "@/components/ui/button";
import { Phone, Home, Search } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SEO } from "@/components/seo";
import { Link } from "wouter";

const popularLinks = [
  { name: "Pirelli Tires", href: "/pirelli" },
  { name: "Firestone Tires", href: "/firestone" },
  { name: "Bridgestone Tires", href: "/bridgestone" },
  { name: "Yokohama Tires", href: "/yokohama" },
  { name: "Continental Tires", href: "/continental" },
  { name: "Dynamo Tires", href: "/dynamo" },
  { name: "APLUS Tires", href: "/aplus" },
  { name: "ARISUN Tires", href: "/arisun" },
  { name: "RBP Tires", href: "/rbp" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Page Not Found | Prime Line Tires"
        description="The page you're looking for doesn't exist. Browse our wholesale commercial truck tires or contact us at (323) 342-5080."
      />
      <Header />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <Search className="h-16 w-16 text-muted-foreground/40" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-primary mb-4" data-testid="text-404-title">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">Page Not Found</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Sorry, the page you're looking for doesn't exist or has been moved. Let's get you back on track.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/">
                <Button size="lg" className="px-8" data-testid="button-go-home">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <a href="tel:3233425080">
                <Button size="lg" variant="outline" className="border-primary text-primary px-8" data-testid="button-call-us">
                  <Phone className="h-4 w-4 mr-2" />
                  Call (323) 342-5080
                </Button>
              </a>
            </div>

            <div className="border-t pt-8">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Browse Our Tire Brands</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {popularLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <span className="inline-block px-4 py-2 rounded-full border border-border text-sm text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer" data-testid={`link-404-${link.href.slice(1)}`}>
                      {link.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
