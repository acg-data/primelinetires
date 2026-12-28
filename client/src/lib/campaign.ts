const attribution = (() => {
  const params = new URLSearchParams(location.search);
  const tags: Record<string, string> = {};
  for (const key of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','fbclid','gclid','gbraid','wbraid','msclkid']) {
    const value = params.get(key);
    if (value) tags[key] = value.slice(0,512);
  }
  const entry = { landing: location.pathname.slice(0,256), ...tags };
  try {
    const key = 'plt_campaign_v1';
    const saved = sessionStorage.getItem(key);
    if (!Object.keys(tags).length && saved) return JSON.parse(saved);
    sessionStorage.setItem(key, JSON.stringify(entry));
  } catch { /* Still attribute the current visit when storage is blocked. */ }
  return entry;
})();

export function withCampaign(data: object) {
  return { ...data, attribution: { ...attribution, page: location.pathname.slice(0,256) } };
}

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

export function trackConversion() {
  try {
    window.gtag?.('event', 'conversion', {
      send_to: 'AW-17907119918/n-neCMTuyfsbEK7u49pC', value: 1, currency: 'USD',
    });
  } catch { /* A blocked analytics script must never turn success into an error. */ }
}
