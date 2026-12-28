// Universal Ads (UA) pixel, as supplied by the advertiser. These IDs are browser-side by design.
type Uapx = {
  startWithConfig: (config: unknown) => void;
  sendConversion: (event: string) => void;
};

const config = {
  general: {
    install_id_enabled: true,
    pers_tr: true,
    collect_page_info: true,
    collect_ga: true,
    product_id: "d4d5ec57-6d93-4167-82a0-05ed94ac605a",
    access_token: "22a62eedacce11d20ea025de2a89fa5166f0597d",
  },
};

export function trackUniversalAdsPageView() {
  const { uapx } = window as Window & { uapx?: Uapx };
  if (uapx) {
    uapx.sendConversion("page_view");
    return;
  }
  // Already loading: its onload will send the page view.
  if (document.querySelector('script[data-sdk-name="uapx"]')) return;

  const script = document.createElement("script");
  script.type = "text/javascript";
  script.setAttribute("data-sdk-name", "uapx");
  script.src = "https://connect.universalads.com/uap.js";
  script.async = true;
  script.onload = () => {
    const loaded = (window as Window & { uapx?: Uapx }).uapx;
    loaded?.startWithConfig(config);
    loaded?.sendConversion("page_view");
  };
  document.head.appendChild(script);
}
