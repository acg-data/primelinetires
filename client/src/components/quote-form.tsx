import { withCampaign, trackConversion } from "@/lib/campaign";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface QuoteFormProps {
  variant?: "hero" | "page";
}

export function QuoteForm({ variant = "page" }: QuoteFormProps) {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    tireType: "",
    company: "",
    name: "",
    email: "",
    phone: "",
    additionalInfo: "",
    termsAccepted: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.tireType || !formData.company || !formData.name || !formData.phone) {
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
    
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(withCampaign({
          tireType: formData.tireType,
          company: formData.company,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          additionalInfo: formData.additionalInfo,
        })),
      });

      if (!response.ok) {
        throw new Error('Failed to submit');
      }

      setFormData({
        tireType: "",
        company: "",
        name: "",
        email: "",
        phone: "",
        additionalInfo: "",
        termsAccepted: false,
      });
      
      trackConversion();
      setLocation("/thanks");
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "There was a problem submitting your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isHero = variant === "hero";
  const bgClass = isHero ? "bg-primary/90 backdrop-blur" : "bg-primary";

  return (
    <div className={`${bgClass} rounded-lg p-8 shadow-2xl max-w-md mx-auto`}>
      <div className="text-center mb-6">
        <p className="text-white/90 text-lg">Get a <span className="font-bold underline">FREE</span></p>
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          Commercial Tire Quote Today!
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          value={formData.tireType}
          onValueChange={(value) => setFormData({ ...formData, tireType: value })}
        >
          <SelectTrigger 
            className="bg-white text-foreground border-0 h-12"
            data-testid="input-tire-type"
          >
            <SelectValue placeholder="Commercial Semi Tires*" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dynamo">Dynamo</SelectItem>
            <SelectItem value="rbp">RBP</SelectItem>
            <SelectItem value="aplus">APLUS</SelectItem>
            <SelectItem value="arisun">ARISUN</SelectItem>
            {isHero && (
              <>
                <SelectItem value="pirelli">Pirelli</SelectItem>
                <SelectItem value="firestone">Firestone</SelectItem>
                <SelectItem value="bridgestone">Bridgestone</SelectItem>
                <SelectItem value="yokohama">Yokohama</SelectItem>
                <SelectItem value="continental">Continental</SelectItem>
              </>
            )}
            <SelectItem value="unsure">Unsure</SelectItem>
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

        <Textarea
          placeholder="Additional Info (optional)"
          className="bg-white text-foreground border-0 min-h-[80px] resize-none"
          value={formData.additionalInfo}
          onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
          data-testid="input-additional-info"
        />

        <div className="flex items-start gap-3 py-2">
          <Checkbox
            id={`terms-${variant}`}
            checked={formData.termsAccepted}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, termsAccepted: checked as boolean })
            }
            className="mt-1 border-white/50 data-[state=checked]:bg-white data-[state=checked]:text-primary"
            data-testid="checkbox-terms"
          />
          <label
            htmlFor={`terms-${variant}`}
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
  );
}
