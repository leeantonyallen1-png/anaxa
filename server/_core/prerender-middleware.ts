import { type Request, type Response, type NextFunction } from "express";
import fs from "fs";
import path from "path";

// User agents that should receive prerendered HTML
const CRAWLER_USER_AGENTS = [
  // Search engines
  'googlebot',
  'bingbot',
  'slurp',
  'duckduckbot',
  'baiduspider',
  'yandexbot',
  'applebot',
  // Social platforms
  'facebookexternalhit',
  'twitterbot',
  'linkedinbot',
  'pinterest',
  'slackbot',
  'whatsapp',
  'vkShare',
  'embedly',
  'quora link preview',
  'showyoubot',
  'outbrain',
  // SEO tools
  'rogerbot',
  'W3C_Validator',
  // AI agents
  'claude',
  'gpt',
  'chatgpt',
  'anthropic',
  'openai',
  'perplexity',
  'cohere',
  'gemini',
  'bard',
  'mistral',
  'meta-externalagent',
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
    '/interactive-demo': 'interactive-demo.html',
    '/resources': 'resources.html',
    '/about': 'about.html',
    '/faq': 'faq.html',
    '/ai-crawler-info': 'ai-crawler-info.html',
    '/privacy-policy': 'privacy-policy.html',
    '/terms-of-service': 'terms-of-service.html',
    '/articles/hot-opportunities-wa-mining': 'articles/hot-opportunities-wa-mining.html',
    '/articles/roi-case-study': 'articles/roi-case-study.html',
    '/articles/lead-gen-mistakes': 'articles/lead-gen-mistakes.html',
    '/articles/procurement-cycles': 'articles/procurement-cycles.html',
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
    console.log(`[PRERENDER] File not found: ${prerenderPath}`);
    console.log(`[PRERENDER] process.cwd(): ${process.cwd()}`);
    console.log(`[PRERENDER] NODE_ENV: ${process.env.NODE_ENV}`);
    return next();
  }

  // Serve the prerendered HTML with diagnostic headers
  console.log(`[PRERENDER] ✓ Serving to ${userAgent.substring(0, 40)}... for ${req.path}`);
  res.setHeader('X-SSR-Prerender', 'true');
  res.setHeader('X-Prerender-File', prerenderFile);
  res.setHeader('X-Server-Mode', process.env.NODE_ENV || 'development');
  res.sendFile(prerenderPath);
}
