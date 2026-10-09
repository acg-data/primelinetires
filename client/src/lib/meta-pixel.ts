const PIXEL_ID = "1020315840983599";

type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Pixel;
  loaded: boolean;
  version: string;
};

let initialized = false;

function getPixel(): Pixel {
  const browser = window as Window & { fbq?: Pixel; _fbq?: Pixel };
  if (!browser.fbq) {
    const pixel = function (...args: unknown[]) {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue.push(args);
    } as Pixel;
    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = "2.0";
    browser.fbq = pixel;
    browser._fbq = pixel;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  if (!initialized) {
    browser.fbq("init", PIXEL_ID);
    // Only explicitly configured events; do not infer leads from button clicks.
    browser.fbq("set", "autoConfig", false, PIXEL_ID);
    initialized = true;
  }
  return browser.fbq;
}

export function trackLandingEvent(event: "PageView" | "Lead") {
  try {
    getPixel()("trackSingle", PIXEL_ID, event);
  } catch {
    // Tracking blockers must never interfere with quote submission/navigation.
  }
}
