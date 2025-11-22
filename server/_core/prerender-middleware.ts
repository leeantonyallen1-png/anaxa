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
    console.log(`Prerendered file not found: ${prerenderPath}`);
    return next();
  }

  // Serve the prerendered HTML
  console.log(`Serving prerendered HTML to ${userAgent.substring(0, 50)}... for ${req.path}`);
  res.sendFile(prerenderPath);
}
