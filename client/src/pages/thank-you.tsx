import { useEffect } from "react";
import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Phone, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { SEO } from "@/components/seo";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function ThankYouPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Fire Google Ads conversion event
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17907119918/1k0KCPK8tvEbEK7u49pC',
        'value': 1.0,
        'currency': 'USD'
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Thank You | Prime Line Tires, Inc."
        description="Your quote request has been received. Our team will contact you shortly with wholesale pricing on commercial truck tires."
        canonical="/thank-you"
      />
      <Header />
      
      <main className="flex-1 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="mb-8">
              <div className="w-20 h-20 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-thank-you-title">
                Thank You for Your Request!
              </h1>
              <p className="text-lg text-muted-foreground">
                We've received your quote request and will get back to you within 24 hours.
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-semibold mb-4">What Happens Next?</h2>
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <p className="text-muted-foreground">
                      Our team will review your tire requirements and prepare a custom quote.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <p className="text-muted-foreground">
                      You'll receive a call or email within 24 hours with your personalized pricing.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <p className="text-muted-foreground">
                      Once approved, we'll arrange delivery or pickup at your convenience.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                Need immediate assistance? Give us a call!
              </p>
              <a
                href="tel:3233425080"
                className="inline-flex items-center gap-2 text-xl font-semibold text-primary hover-elevate px-3 py-1 rounded-md"
                data-testid="link-phone"
              >
                <Phone className="w-5 h-5" />
                (323) 342-5080
              </a>
            </div>

            <div className="mt-10">
              <Link href="/">
                <Button size="lg" data-testid="button-back-home">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
