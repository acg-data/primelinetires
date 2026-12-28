import { withCampaign, trackConversion } from "@/lib/campaign";
import { useRef, useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { adQuoteSchema } from "../../../shared/landing-quote";

const fields = [
  { key: "name", label: "Your name", type: "text", autoComplete: "name" },
  { key: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { key: "tireSize", label: "Tire size (ex. 11R22.5)", type: "text", autoComplete: "off" },
] as const;

export function AdQuoteForm() {
  const [, setLocation] = useLocation();
  const submitting = useRef(false);
  const [data, setData] = useState({ name: "", phone: "", tireSize: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting.current) return;
    const parsed = adQuoteSchema.safeParse(data);
    if (!parsed.success) {
      setError("Please enter your name, a 10-digit phone number and your tire size.");
      return;
    }
    setError("");
    submitting.current = true;
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/ad-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(withCampaign(parsed.data)),
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error("Submission failed");
      trackConversion();
      setLocation("/thanks");
    } catch {
      setError("Something went wrong. Please try again or call us.");
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto w-full max-w-md rounded-xl bg-primary p-6 sm:p-8 shadow-2xl">
      <h2 className="mb-6 text-center text-3xl sm:text-4xl font-black uppercase text-white">Get your free quote</h2>
      <div className="space-y-4">
        {fields.map(({ key, label, type, autoComplete }) => (
          <input
            key={key}
            type={type}
            autoComplete={autoComplete}
            aria-label={label}
            placeholder={label}
            value={data[key]}
            disabled={isSubmitting}
            onChange={(event) => setData((previous) => ({ ...previous, [key]: event.target.value }))}
            className="h-16 w-full rounded-md bg-white px-4 text-xl text-[#0b0d12] placeholder:text-gray-500"
            data-testid={`ad-input-${key}`}
          />
        ))}
        {error && <p role="alert" className="text-lg font-semibold text-white">{error}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-16 w-full rounded-md bg-[#0b0d12] text-2xl font-black uppercase text-white disabled:opacity-70"
          data-testid="ad-button-submit"
        >
          {isSubmitting ? "Sending..." : "Get my price"}
        </button>
        <p className="text-center text-sm text-white/90">
          By sending, you agree to our <a href="/privacy" className="underline">privacy policy</a>.
        </p>
      </div>
    </form>
  );
}
