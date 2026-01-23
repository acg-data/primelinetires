import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Phone, Truck, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function HeroSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    service: "",
    company: "",
    name: "",
    email: "",
    phone: "",
    termsAccepted: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.service || !formData.company || !formData.name || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.termsAccepted) {
      toast({
        title: "Terms Required",
        description: "Please accept the terms and conditions.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Quote Request Received!",
      description: "We'll contact you within 24 hours with your free quote.",
    });
    
    setFormData({
      service: "",
      company: "",
      name: "",
      email: "",
      phone: "",
      termsAccepted: false,
    });
    setIsSubmitting(false);
  };

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
      
      <div className="container mx-auto px-4 relative z-10 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge variant="secondary" className="bg-white/10 backdrop-blur text-white border-white/20 px-3 py-1.5">
                  <CheckCircle className="h-3.5 w-3.5 mr-1.5 text-green-400" />
                  30+ Years Experience
                </Badge>
                <Badge variant="secondary" className="bg-white/10 backdrop-blur text-white border-white/20 px-3 py-1.5">
                  <Truck className="h-3.5 w-3.5 mr-1.5 text-primary" />
                  Open to Public
                </Badge>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Premium Wholesale{" "}
              <span className="text-primary">Commercial Truck Tires</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl text-white/90 mb-4 font-medium"
            >
              Save up to 30% off retail — Pricing includes FET
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-white/70 mb-8 max-w-2xl"
            >
              Stop paying retail prices, buy wholesale! Southern California's trusted 
              semi-truck tire wholesaler with free delivery within 20 miles.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <a href="tel:3233425080" data-testid="hero-call-button">
                <Button size="lg" className="text-lg px-8 py-6">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: (323) 342-5080
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {[
                { value: "30%", label: "Savings", id: "savings" },
                { value: "30+", label: "Years Experience", id: "experience" },
                { value: "20mi", label: "Free Delivery", id: "delivery" },
                { value: "FET", label: "Included", id: "fet" },
              ].map((stat) => (
                <div 
                  key={stat.label} 
                  className="text-center p-4 rounded-lg bg-white/10 backdrop-blur border border-white/20"
                  data-testid={`stat-${stat.id}`}
                >
                  <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="bg-primary/90 backdrop-blur rounded-lg p-8 shadow-2xl">
              <div className="text-center mb-6">
                <p className="text-white/90 text-lg">Get a <span className="font-bold underline">FREE</span></p>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Commercial Tire Quote Today!
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Select
                  value={formData.service}
                  onValueChange={(value) => setFormData({ ...formData, service: value })}
                >
                  <SelectTrigger 
                    className="bg-white text-foreground border-0 h-12"
                    data-testid="input-service"
                  >
                    <SelectValue placeholder="Select Service(s)*" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tire-purchase">Tire Purchase</SelectItem>
                    <SelectItem value="delivery">Delivery Service</SelectItem>
                    <SelectItem value="installation">On-Site Installation</SelectItem>
                    <SelectItem value="will-call">Will Call Pickup</SelectItem>
                    <SelectItem value="fleet">Fleet Services</SelectItem>
                  </SelectContent>
                </Select>

                <Input
                  type="text"
                  placeholder="Company/Fleet Name*"
                  className="bg-white text-foreground border-0 h-12"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  data-testid="input-company"
                />

                <Input
                  type="text"
                  placeholder="Contact Name*"
                  className="bg-white text-foreground border-0 h-12"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-name"
                />

                <Input
                  type="email"
                  placeholder="Email"
                  className="bg-white text-foreground border-0 h-12"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  data-testid="input-email"
                />

                <Input
                  type="tel"
                  placeholder="Phone Number*"
                  className="bg-white text-foreground border-0 h-12"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  data-testid="input-phone"
                />

                <div className="flex items-start gap-3 py-2">
                  <Checkbox
                    id="terms"
                    checked={formData.termsAccepted}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, termsAccepted: checked as boolean })
                    }
                    className="mt-1 border-white/50 data-[state=checked]:bg-white data-[state=checked]:text-primary"
                    data-testid="checkbox-terms"
                  />
                  <label
                    htmlFor="terms"
                    className="text-xs text-white/80 leading-relaxed cursor-pointer"
                  >
                    *By pressing "Get FREE Quote" you agree to our terms and conditions and privacy policy.
                  </label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg font-bold bg-foreground text-background hover:bg-foreground/90"
                  disabled={isSubmitting}
                  data-testid="button-submit-quote"
                >
                  {isSubmitting ? "Submitting..." : "Get FREE Quote"}
                </Button>
              </form>

              <div className="mt-6 pt-4 border-t border-white/20">
                <div className="flex items-center justify-center gap-6 text-white/80 text-xs">
                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">★★★★★</span>
                      <span className="font-semibold">4.9</span>
                    </div>
                    <span>Google</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">★★★★★</span>
                      <span className="font-semibold">5.0</span>
                    </div>
                    <span>Yelp</span>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">30+</div>
                    <span>Years Trusted</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
