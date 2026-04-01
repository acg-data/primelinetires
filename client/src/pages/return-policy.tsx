import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RotateCcw, Clock, Receipt, CheckCircle, XCircle, Phone } from "lucide-react";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

export default function ReturnPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Return Policy | Prime Line Tires, Inc."
        description="Review Prime Line Tires return and warranty policy for wholesale commercial truck tires purchased in Southern California."
        canonical="/returns"
      />
      <Header />
      
      <main className="flex-1 bg-background">
        <div className="bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4" data-testid="text-return-policy-title">
                Return Policy
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                We stand behind the quality of our tires and want you to be completely satisfied with your purchase.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Clock className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2" data-testid="text-return-days">30 Days</h2>
                    <p className="text-muted-foreground" data-testid="text-return-days-desc">Return window from date of purchase</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Receipt className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2" data-testid="text-return-fee">10% Return Fee</h2>
                    <p className="text-muted-foreground" data-testid="text-return-fee-desc">Restocking fee applies to all returns</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="mb-8">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <RotateCcw className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold">Return Policy Details</h2>
                  </div>
                  
                  <div className="space-y-6 text-muted-foreground">
                    <p>
                      At Prime Line Tires, we want you to be completely satisfied with your tire purchase. 
                      If for any reason you are not satisfied, we offer a 30-day return policy from the 
                      date of purchase.
                    </p>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2" data-testid="text-eligible-title">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-500" />
                        Eligible for Return
                      </h3>
                      <ul className="list-disc list-inside space-y-2 ml-2">
                        <li>Unused tires in original condition</li>
                        <li>Tires with original packaging intact</li>
                        <li>Returns initiated within 30 days of purchase</li>
                        <li>Accompanied by original receipt or proof of purchase</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2" data-testid="text-not-eligible-title">
                        <XCircle className="w-5 h-5 text-red-600 dark:text-red-500" />
                        Not Eligible for Return
                      </h3>
                      <ul className="list-disc list-inside space-y-2 ml-2">
                        <li>Mounted or used tires (subject to inspection)</li>
                        <li>Tires with visible damage or wear</li>
                        <li>Returns after 30 days from purchase date</li>
                        <li>Special order or custom items</li>
                      </ul>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-4 border">
                      <h3 className="text-lg font-semibold text-foreground mb-2">Restocking Fee</h3>
                      <p>
                        A <span className="font-bold text-primary">10% restocking fee</span> will be 
                        applied to all eligible returns. This fee covers the cost of inspecting, 
                        repackaging, and restocking the tires.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">How to Initiate a Return</h3>
                      <ol className="list-decimal list-inside space-y-2 ml-2">
                        <li>Contact our customer service team to request a return authorization</li>
                        <li>Provide your original receipt or proof of purchase</li>
                        <li>Arrange for the return of the tires to our facility or the original purchase location</li>
                        <li>Upon inspection and approval, your refund will be processed minus the 10% restocking fee</li>
                      </ol>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Phone className="w-8 h-8" />
                      <div>
                        <h3 className="text-xl font-bold">Questions About Returns?</h3>
                        <p className="text-primary-foreground/80">Our team is here to help</p>
                      </div>
                    </div>
                    <Link href="/contact">
                      <Button 
                        variant="secondary"
                        data-testid="button-contact-returns"
                      >
                        Contact Us
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <RelatedLinks pageType="static" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
