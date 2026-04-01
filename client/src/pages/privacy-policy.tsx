import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Eye, Lock, Users, FileText, Mail } from "lucide-react";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Privacy Policy | Prime Line Tires, Inc."
        description="Learn how Prime Line Tires, Inc. collects, uses, and protects your personal information when you visit our website."
        canonical="/privacy"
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
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4" data-testid="text-privacy-policy-title">
                Privacy Policy
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto" data-testid="text-privacy-subtitle">
                Your privacy is important to us. This policy explains how we collect, use, and protect your information.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Shield className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-lg font-bold mb-2" data-testid="text-data-protection">Data Protection</h2>
                    <p className="text-muted-foreground text-sm">Your data is securely stored and protected</p>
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
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Lock className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-lg font-bold mb-2" data-testid="text-secure-info">Secure Information</h2>
                    <p className="text-muted-foreground text-sm">We never sell your personal information</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Eye className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-lg font-bold mb-2" data-testid="text-transparency">Transparency</h2>
                    <p className="text-muted-foreground text-sm">Clear information about data usage</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="mb-8">
                <CardContent className="p-6 md:p-8">
                  <div className="space-y-8">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <FileText className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-bold" data-testid="text-info-collect-title">Information We Collect</h2>
                      </div>
                      <div className="space-y-4 text-muted-foreground">
                        <p>
                          When you visit our website or use our services, we may collect the following types of information:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-2">
                          <li><strong className="text-foreground">Contact Information:</strong> Name, email address, phone number, and business address when you submit our contact form or request a quote</li>
                          <li><strong className="text-foreground">Business Information:</strong> Company name, fleet size, and tire requirements for providing accurate quotes</li>
                          <li><strong className="text-foreground">Website Usage Data:</strong> Pages visited, time spent on site, and browser information to improve our website experience</li>
                          <li><strong className="text-foreground">Communication Records:</strong> Records of correspondence when you contact us via phone, email, or our website</li>
                        </ul>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Users className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-bold" data-testid="text-how-use-title">How We Use Your Information</h2>
                      </div>
                      <div className="space-y-4 text-muted-foreground">
                        <p>We use the information we collect for the following purposes:</p>
                        <ul className="list-disc list-inside space-y-2 ml-2">
                          <li>To respond to your inquiries and provide customer support</li>
                          <li>To process and fulfill tire orders and service requests</li>
                          <li>To send quotes, order confirmations, and delivery updates</li>
                          <li>To improve our website and services based on user feedback</li>
                          <li>To communicate about promotions, new products, or services (with your consent)</li>
                        </ul>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Lock className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-bold" data-testid="text-data-security-title">Data Security</h2>
                      </div>
                      <div className="space-y-4 text-muted-foreground">
                        <p>
                          We implement appropriate technical and organizational measures to protect your personal 
                          information against unauthorized access, alteration, disclosure, or destruction. This includes:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-2">
                          <li>Secure data transmission using industry-standard encryption</li>
                          <li>Limited access to personal information by authorized personnel only</li>
                          <li>Regular security assessments of our systems</li>
                          <li>Secure storage of physical and digital records</li>
                        </ul>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-bold" data-testid="text-your-rights-title">Your Rights</h2>
                      </div>
                      <div className="space-y-4 text-muted-foreground">
                        <p>You have the following rights regarding your personal information:</p>
                        <ul className="list-disc list-inside space-y-2 ml-2">
                          <li><strong className="text-foreground">Access:</strong> Request a copy of the personal information we hold about you</li>
                          <li><strong className="text-foreground">Correction:</strong> Request that we correct any inaccurate information</li>
                          <li><strong className="text-foreground">Deletion:</strong> Request that we delete your personal information (subject to legal requirements)</li>
                          <li><strong className="text-foreground">Opt-Out:</strong> Unsubscribe from marketing communications at any time</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-4 border" data-testid="card-third-party">
                      <h3 className="text-lg font-semibold text-foreground mb-2">Third-Party Sharing</h3>
                      <p className="text-muted-foreground">
                        We do not sell, trade, or rent your personal information to third parties. We may share 
                        information with trusted service providers who assist us in operating our business, 
                        provided they agree to keep your information confidential.
                      </p>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-4 border" data-testid="card-cookies">
                      <h3 className="text-lg font-semibold text-foreground mb-2">Cookies</h3>
                      <p className="text-muted-foreground">
                        Our website may use cookies to enhance your browsing experience. Cookies are small files 
                        stored on your device that help us remember your preferences and understand how you use 
                        our site. You can control cookie settings through your browser preferences.
                      </p>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-4 border" data-testid="card-policy-updates">
                      <h3 className="text-lg font-semibold text-foreground mb-2">Policy Updates</h3>
                      <p className="text-muted-foreground">
                        We may update this Privacy Policy from time to time. Any changes will be posted on this 
                        page with an updated effective date. We encourage you to review this policy periodically.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Mail className="w-8 h-8" />
                      <div>
                        <h3 className="text-xl font-bold">Questions About Privacy?</h3>
                        <p className="text-primary-foreground/80">Contact us for more information</p>
                      </div>
                    </div>
                    <Link href="/contact">
                      <Button 
                        variant="secondary"
                        data-testid="button-contact-privacy"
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
