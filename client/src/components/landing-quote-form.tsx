import { withCampaign, trackConversion } from "@/lib/campaign";
import { useId, useRef, useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { landingQuoteSchema } from "../../../shared/landing-quote";
import { trackLandingEvent } from "@/lib/meta-pixel";

const dropdowns = [
  { key: "buyerType", label: "What type of buyer are you?", options: ["Fleet owner (5+ trucks)", "Owner-Operator", "Trucking Company", "Tire Shop/Reseller", "Other"] },
  { key: "fleetSize", label: "How many trucks are in your fleet?", options: ["1–2 trucks", "3–10 trucks", "11–25 trucks", "25+ trucks"] },
  { key: "tireType", label: "What type of tires do you need?", options: ["Steer Tires", "Drive Tires", "Trailer Tires", "Mixed/Not Sure"] },
  { key: "timeframe", label: "When do you need the tires?", options: ["ASAP", "Within 1-2 weeks", "Within a month", "Just comparing prices"] },
] as const;

const initialData = { name: "", email: "", phone: "", buyerType: "", fleetSize: "", tireType: "", timeframe: "", tireSize: "" };
type Field = keyof typeof initialData;
type Errors = Partial<Record<Field | "terms" | "submit", string>>;

export function LandingQuoteForm() {
  const [, setLocation] = useLocation();
  const id = useId();
  const submitting = useRef(false);
  const [data, setData] = useState(initialData);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const update = (field: Field, value: string) => {
    setData((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined, submit: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;
    const nextErrors: Errors = {};
    const parsed = landingQuoteSchema.safeParse(data);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field;
        nextErrors[field] = field === "tireSize"
          ? "Please enter a tire size (up to 200 characters)."
          : ["buyerType", "fleetSize", "tireType", "timeframe"].includes(field)
            ? "Please choose an option."
            : "Please enter a valid value.";
      }
    }
    if (!data.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (data.phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Please enter a valid phone number.";
    if (!termsAccepted) nextErrors.terms = "Please accept the terms and conditions.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    submitting.current = true;
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/landing-quote", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(withCampaign(parsed.success ? parsed.data : data)),
      });
      if (!response.ok) throw new Error("Submission failed");
      const result = await response.json();
      if (result.success !== true) throw new Error("Submission failed");
      if (data.fleetSize === "11–25 trucks" || data.fleetSize === "25+ trucks") {
        trackLandingEvent("Lead");
      }
      trackConversion();
      setLocation("/thanks");
    } catch {
      setErrors({ submit: "There was a problem submitting your request. Your entries have been kept. Please try again." });
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  const fieldError = (field: Field) => errors[field] ? (
    <p id={`${id}-${field}-error`} className="mt-1 text-xs text-white" role="alert">{errors[field]}</p>
  ) : null;

  return (
    <div className="bg-primary/90 backdrop-blur rounded-lg p-8 shadow-2xl max-w-md mx-auto">
      <div className="text-center mb-6">
        <p className="text-white/90 text-lg">Get a <span className="font-bold underline">FREE</span></p>
        <h2 className="text-2xl md:text-3xl font-bold text-white">Commercial Tire Quote Today!</h2>
      </div>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <fieldset disabled={isSubmitting} className="space-y-4">
          {([
            { key: "name", label: "Name", type: "text", autoComplete: "name" },
            { key: "email", label: "Email", type: "email", autoComplete: "email" },
            { key: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
          ] as const).map(({ key, label, type, autoComplete }) => (
            <div key={key}>
              <label htmlFor={`${id}-${key}`} className="sr-only">{label} (required)</label>
              <Input id={`${id}-${key}`} type={type} autoComplete={autoComplete} required
                placeholder={`${label}*`} value={data[key]} onChange={(event) => update(key, event.target.value)}
                aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
                className="bg-white text-foreground border-0 h-12" data-testid={`landing-input-${key}`} />
              {fieldError(key)}
            </div>
          ))}
          {dropdowns.map(({ key, label, options }) => (
            <div key={key}>
              <label htmlFor={`${id}-${key}`} className="sr-only">{label} (required)</label>
              <Select value={data[key]} onValueChange={(value) => update(key, value)} disabled={isSubmitting}>
                <SelectTrigger id={`${id}-${key}`} aria-label={label} className="bg-white text-foreground border-0 h-12 text-left"
                  aria-required="true" aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
                  data-testid={`landing-input-${key}`}>
                  <SelectValue placeholder={label} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
                </SelectContent>
              </Select>
              {fieldError(key)}
            </div>
          ))}
          <div>
            <label htmlFor={`${id}-tireSize`} className="sr-only">What tire size are you looking for?</label>
            <Input id={`${id}-tireSize`} placeholder="What tire size are you looking for?"
              required aria-invalid={!!errors.tireSize} aria-describedby={errors.tireSize ? `${id}-tireSize-error` : undefined}
              value={data.tireSize} onChange={(event) => update("tireSize", event.target.value)}
              className="bg-white text-foreground border-0 h-12" data-testid="landing-input-tireSize" />
            {fieldError("tireSize")}
          </div>
          <div>
            <div className="flex items-start gap-3 py-2">
              <Checkbox id={`${id}-terms`} checked={termsAccepted} disabled={isSubmitting}
                onCheckedChange={(checked) => {
                  setTermsAccepted(checked === true);
                  setErrors((previous) => ({ ...previous, terms: undefined }));
                }}
                aria-required="true" aria-invalid={!!errors.terms}
                aria-describedby={errors.terms ? `${id}-terms-error` : undefined}
                className="mt-1 border-white/50 data-[state=checked]:bg-white data-[state=checked]:text-primary"
                data-testid="landing-checkbox-terms" />
              <label htmlFor={`${id}-terms`} className="text-xs text-white/80 leading-relaxed cursor-pointer">
                *By pressing "Get FREE Quote" you agree to our terms and conditions and privacy policy.
              </label>
            </div>
            {errors.terms && <p id={`${id}-terms-error`} className="text-xs text-white" role="alert">{errors.terms}</p>}
          </div>
        </fieldset>
        {errors.submit && <p role="alert" className="rounded-md border border-white/40 bg-white/10 p-3 text-sm text-white">{errors.submit}</p>}
        <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}
          className="w-full h-14 text-lg font-bold bg-foreground text-background hover:bg-foreground/90"
          data-testid="landing-button-submit-quote">
          {isSubmitting ? "Submitting..." : "Get FREE Quote"}
        </Button>
      </form>
      <div className="mt-6 pt-4 border-t border-white/20">
        <div className="flex items-center justify-center gap-6 text-white/80 text-xs">
          {[{ label: "Google", rating: "4.9" }, { label: "Yelp", rating: "5.0" }].map(({ label, rating }) => (
            <div key={label} className="text-center">
              <div className="flex items-center gap-1">
                <span className="flex text-yellow-400" aria-label="5 stars">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} className="h-3 w-3 fill-current" aria-hidden="true" />)}
                </span>
                <span className="font-semibold">{rating}</span>
              </div>
              <span>{label}</span>
            </div>
          ))}
          <div className="text-center"><div className="font-semibold">30+</div><span>Years Trusted</span></div>
        </div>
      </div>
    </div>
  );
}
