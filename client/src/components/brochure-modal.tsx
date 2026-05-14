import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, CheckCircle, Loader2, X } from "lucide-react";

interface BrochureModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BrochureModal({ open, onOpenChange }: BrochureModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        setName("");
        setEmail("");
        setStatus("idle");
        setErrorMsg("");
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    if (open) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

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
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />

      <div className="relative bg-background rounded-lg shadow-2xl w-full max-w-md border border-border p-6 z-10">
        <button
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity"
          onClick={() => onOpenChange(false)}
          aria-label="Close"
          data-testid="button-brochure-close"
        >
          <X className="h-4 w-4" />
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center text-center py-6 gap-4">
            <CheckCircle className="h-14 w-14 text-green-500" />
            <h2 className="text-xl font-semibold">Brochure Sent!</h2>
            <p className="text-muted-foreground text-sm">
              We've sent the product brochure to <strong>{email}</strong>. Check your inbox — it includes pricing, sizes, and specs for all our brands.
            </p>
            <Button onClick={() => onOpenChange(false)} className="mt-2 w-full">
              Done
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-1">
              <div className="bg-primary/10 p-2 rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">Download Our Brochure</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-5 mt-1">
              Enter your name and email and we'll send you our full product catalog with pricing for all 9 brands.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="brochure-name">Full Name</Label>
                <Input
                  id="brochure-name"
                  placeholder="John Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  data-testid="input-brochure-name"
                  disabled={status === "loading"}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="brochure-email">Email Address</Label>
                <Input
                  id="brochure-email"
                  type="email"
                  placeholder="john@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-brochure-email"
                  disabled={status === "loading"}
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-destructive">{errorMsg}</p>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={status === "loading" || !name.trim() || !email.trim()}
                data-testid="button-brochure-submit"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    Send Brochure to My Email
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We respect your privacy and will not spam you.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
