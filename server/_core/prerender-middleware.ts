import { type Request, type Response, type NextFunction } from "express";
import fs from "fs";
import path from "path";

// User agents that should receive prerendered HTML
const CRAWLER_USER_AGENTS = [
  'googlebot',
  'bingbot',
  'slurp',
  'duckduckbot',
  'baiduspider',
  'yandexbot',
  'facebookexternalhit',
  'twitterbot',
  'rogerbot',
  'linkedinbot',
  'embedly',
  'quora link preview',
  'showyoubot',
  'outbrain',
  'pinterest',
  'slackbot',
  'vkShare',
  'W3C_Validator',
  'whatsapp',
  'claude',
  'gpt',
  'chatgpt',
  'anthropic',
  'openai',
  'perplexity',
  'cohere',
];

function isCrawler(userAgent: string): boolean {
  if (!userAgent) return false;
  const ua = userAgent.toLowerCase();
  return CRAWLER_USER_AGENTS.some(crawler => ua.includes(crawler));
}

export function prerenderMiddleware(req: Request, res: Response, next: NextFunction) {
  const userAgent = req.headers['user-agent'] || '';
  
  // Only prerender for crawlers
  if (!isCrawler(userAgent)) {
    return next();
  }

  // Map routes to prerendered files
  const routeMap: Record<string, string> = {
    '/': 'index.html',
    '/product': 'product.html',
    '/pricing': 'pricing.html',
    '/demo': 'demo.html',
    '/resources': 'resources.html',
    '/about': 'about.html',
    '/faq': 'faq.html',
    '/ai-crawler-info': 'ai-crawler-info.html',
    '/privacy-policy': 'privacy-policy.html',
    '/terms-of-service': 'terms-of-service.html',
  };

  const prerenderFile = routeMap[req.path];
  
  if (!prerenderFile) {
    return next();
  }

  const prerenderPath = path.resolve(
    process.cwd(),
    'dist',
    'public',
    'prerendered',
    prerenderFile
  );

  // Check if prerendered file exists
  if (!fs.existsSync(prerenderPath)) {
    console.log(`Prerendered file not found: ${prerenderPath}`);
    return next();
  }

  // Serve the prerendered HTML
  console.log(`Serving prerendered HTML to ${userAgent.substring(0, 50)}... for ${req.path}`);
  res.sendFile(prerenderPath);
}
