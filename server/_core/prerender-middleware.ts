import { type Request, type Response, type NextFunction } from "express";
import fs from "fs";
import path from "path";

// Broad bot detection - permissive regex to catch all crawlers and AI agents
const BOT_RE = /(googlebot|bingbot|yandex|duckduckbot|baiduspider|slurp|facebookexternalhit|twitterbot|linkedinbot|discordbot|slackbot|whatsapp|telegrambot|claudebot|gptbot|chatgpt|perplexitybot|anthropic|openai|gemini|bard|mistral|meta-externalagent|applebot)/i;

function isCrawler(userAgent: string): boolean {
  return BOT_RE.test(userAgent);
}

// Normalize request path to match prerendered file structure
function toPrerenderFile(reqPath: string): string {
  // Remove query string and trailing slashes
  const clean = reqPath.split("?")[0].replace(/\/+$/, "");
  
  // Root path
  if (clean === "" || clean === "/") {
    return "index.html";
  }
  
  // Directory-style paths: /product → product/index.html
  return `${clean.replace(/^\//, "")}/index.html`;
}

export function prerenderMiddleware(req: Request, res: Response, next: NextFunction) {
  const userAgent = req.headers['user-agent'] || '';
  
  // Log ALL requests to verify middleware is being called
  console.log(`[PRERENDER-MW] Request: ${req.method} ${req.path} - UA: ${userAgent.substring(0, 60)}`);
  
  // Only prerender for crawlers
  if (!isCrawler(userAgent)) {
    console.log(`[PRERENDER-MW] Not a crawler, passing through`);
    return next();
  }
  
  console.log(`[PRERENDER-MW] Crawler detected!`);

  // Map request path to prerendered file
  const prerenderFile = toPrerenderFile(req.path);
  
  const prerenderPath = path.resolve(
    process.cwd(),
    'dist',
    'public',
    'prerendered',
    prerenderFile
  );

  // Check if prerendered file exists
  if (!fs.existsSync(prerenderPath)) {
    console.log(`[PRERENDER] MISS ${prerenderFile} (falling back to SPA) - UA: ${userAgent.substring(0, 60)}`);
    return next();
  }

  // Serve the prerendered HTML with loud logging
  const fileSize = (fs.statSync(prerenderPath).size / 1024).toFixed(2);
  console.log(`[PRERENDER] ✓ Serving ${prerenderFile} (${fileSize} KB) to ${userAgent.substring(0, 60)}... for ${req.path}`);
  
  res.setHeader('X-SSR-Prerender', 'true');
  res.setHeader('X-Prerender-File', prerenderFile);
  res.setHeader('X-Server-Mode', process.env.NODE_ENV || 'development');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.sendFile(prerenderPath);
}
