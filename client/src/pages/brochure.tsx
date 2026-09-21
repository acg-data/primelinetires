import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SEO } from "@/components/seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Loader2, CheckCircle } from "lucide-react";

export default function BrochurePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/brochure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });

      if (!res.ok) throw new Error("Request failed");

      window.open("/prime-line-tires-brochure.pdf?v=1790008268930", "_blank", "noopener,noreferrer");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
      return;
    }

    setStatus("idle");
    setName("");
    setEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Product Brochure | Prime Line Tires, Inc."
        description="Download the Prime Line Tires product brochure. View pricing, sizes, and specifications for all 9 commercial truck tire brands including Dynamo, APLUS, ARISUN, RBP, Pirelli, and more."
        canonical="/brochure"
      />
      <Header />

      <main className="flex-1 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('/assets/hero-truck.webp')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/70" />

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white italic mb-6">
                Product<br />Brochure
              </h1>
              <p className="text-white/80 text-lg mb-8 max-w-md">
                Access our full product catalog with wholesale pricing, sizes, and specifications across all 9 brands.
              </p>

              <div className="space-y-4 text-white/70 text-sm">
                {[
                  "Dynamo, APLUS, ARISUN, RBP",
                  "Pirelli, Firestone, Bridgestone",
                  "Yokohama, Continental",
                  "FET-included wholesale pricing",
                  "Full size & ply rating charts",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-background rounded-xl shadow-2xl p-8 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-primary/10 p-2.5 rounded-lg">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">View Our Brochure</h2>
                </div>
                <p className="text-muted-foreground text-sm mb-6">
                  Enter your details below and the PDF will open in a new tab.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="brochure-name">Full Name *</Label>
                    <Input
                      id="brochure-name"
                      placeholder="John Smith"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      disabled={status === "loading"}
                      data-testid="input-brochure-name"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="brochure-email">Email Address *</Label>
                    <Input
                      id="brochure-email"
                      type="email"
                      placeholder="john@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={status === "loading"}
                      data-testid="input-brochure-email"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-destructive">{errorMsg}</p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={status === "loading" || !name.trim() || !email.trim()}
                    data-testid="button-brochure-submit"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Opening...
                      </>
                    ) : (
                      <>
                        <FileText className="h-4 w-4 mr-2" />
                        View Brochure PDF
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    We respect your privacy and will not spam you.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
