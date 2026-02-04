import { chromium, Browser, Page } from 'playwright';

interface CacheEntry {
  html: string;
  timestamp: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_TTL = 60 * 60 * 1000; // 1 hour in milliseconds
const RENDER_TIMEOUT = 10000; // 10 seconds

let browser: Browser | null = null;

async function getBrowser(): Promise<Browser> {
  if (!browser || !browser.isConnected()) {
    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });
  }
  return browser;
}

function getCacheKey(url: string): string {
  return url;
}

function isCacheValid(entry: CacheEntry): boolean {
  return Date.now() - entry.timestamp < CACHE_TTL;
}

export async function prerenderPage(fullUrl: string): Promise<string | null> {
  const cacheKey = getCacheKey(fullUrl);
  
  const cached = cache.get(cacheKey);
  if (cached && isCacheValid(cached)) {
    console.log(`[Prerender] Cache hit for: ${fullUrl}`);
    return cached.html;
  }
  
  console.log(`[Prerender] Rendering: ${fullUrl}`);
  
  let page: Page | null = null;
  
  try {
    const browserInstance = await getBrowser();
    page = await browserInstance.newPage();
    
    page.setDefaultTimeout(RENDER_TIMEOUT);
    
    await page.setExtraHTTPHeaders({
      'X-Prerender-Request': 'true',
    });
    
    await page.goto(fullUrl, {
      waitUntil: 'networkidle',
      timeout: RENDER_TIMEOUT,
    });
    
    await page.waitForSelector('body', { timeout: 5000 });
    
    await page.waitForTimeout(500);
    
    const html = await page.content();
    
    cache.set(cacheKey, {
      html,
      timestamp: Date.now(),
    });
    
    console.log(`[Prerender] Cached: ${fullUrl}`);
    
    return html;
  } catch (error) {
    console.error(`[Prerender] Error rendering ${fullUrl}:`, error);
    return null;
  } finally {
    if (page) {
      await page.close().catch(() => {});
    }
  }
}

export function clearCache(): void {
  cache.clear();
  console.log('[Prerender] Cache cleared');
}

export function getCacheStats(): { size: number; keys: string[] } {
  return {
    size: cache.size,
    keys: Array.from(cache.keys()),
  };
}

export async function closeBrowser(): Promise<void> {
  if (browser) {
    await browser.close().catch(() => {});
    browser = null;
    console.log('[Prerender] Browser closed');
  }
}

process.on('SIGTERM', closeBrowser);
process.on('SIGINT', closeBrowser);
