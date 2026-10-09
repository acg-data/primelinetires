import Home from "@/pages/home";
import { useEffect, useRef } from "react";
import { trackLandingEvent } from "@/lib/meta-pixel";

export default function Landing() {
  const tracked = useRef(false);
  useEffect(() => {
    if (!tracked.current) {
      tracked.current = true;
      trackLandingEvent("PageView");
    }
  }, []);
  return <Home landing />;
}
