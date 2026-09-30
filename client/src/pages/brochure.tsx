import { useEffect } from "react";

// Fallback for client-side navigation to the former brochure form.
export default function BrochurePage() {
  useEffect(() => {
    window.location.replace("/quick-brochure");
  }, []);

  return <a href="/quick-brochure">Open brochure PDF</a>;
}