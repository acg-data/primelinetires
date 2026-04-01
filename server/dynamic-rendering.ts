import type { Request, Response, NextFunction } from 'express';
import { isBot, getBotName } from './bot-detection';
import { prerenderPage } from './prerender-service';
import { isValidRoute } from '../shared/valid-routes';

const PRERENDER_HEADER = 'X-Prerender-Request';

const EXCLUDED_PATHS = [
  '/api/',
  '/assets/',
  '/_vite/',
  '/@',
  '/node_modules/',
  '.js',
  '.css',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.svg',
  '.ico',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
  '.map',
  '.json',
  '.xml',
];

function shouldPrerender(path: string): boolean {
  return !EXCLUDED_PATHS.some(excluded => path.includes(excluded));
}

export function dynamicRenderingMiddleware() {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.headers[PRERENDER_HEADER.toLowerCase()]) {
      return next();
    }
    
    const userAgent = req.headers['user-agent'];
    
    if (!isBot(userAgent)) {
      return next();
    }
    
    if (!shouldPrerender(req.path)) {
      return next();
    }
    
    const botName = getBotName(userAgent);
    console.log(`[Dynamic Rendering] Bot detected: ${botName} requesting ${req.path}`);
    
    const protocol = req.secure ? 'https' : 'http';
    const host = req.headers.host || 'localhost:5000';
    const fullUrl = `${protocol}://${host}${req.originalUrl}`;
    
    try {
      const html = await prerenderPage(fullUrl);
      
      if (html) {
        const statusCode = isValidRoute(req.path) ? 200 : 404;
        res.set('X-Prerendered', 'true');
        res.set('X-Bot-Detected', botName || 'unknown');
        res.status(statusCode).type('html').send(html);
        console.log(`[Dynamic Rendering] Served prerendered page to ${botName} (${statusCode})`);
      } else {
        console.log(`[Dynamic Rendering] Prerender failed, falling back to SPA`);
        next();
      }
    } catch (error) {
      console.error('[Dynamic Rendering] Error:', error);
      next();
    }
  };
}
