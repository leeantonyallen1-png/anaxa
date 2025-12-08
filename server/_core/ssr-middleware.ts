import { type Request, type Response, type NextFunction } from "express";
import fs from "fs";
import path from "path";
import { renderApp } from "./ssr-entry";

// Broad bot detection - permissive regex to catch all crawlers and AI agents
const BOT_RE = /(googlebot|bingbot|yandex|duckduckbot|baiduspider|slurp|facebookexternalhit|twitterbot|linkedinbot|discordbot|slackbot|whatsapp|telegrambot|claudebot|gptbot|chatgpt|perplexitybot|anthropic|openai|gemini|bard|mistral|meta-externalagent|applebot)/i;

function isCrawler(userAgent: string): boolean {
  return BOT_RE.test(userAgent);
}

// Cache the index.html template
let indexHtmlTemplate: string | null = null;

function getIndexHtmlTemplate(): string {
  if (indexHtmlTemplate) {
    return indexHtmlTemplate;
  }
  
  const indexPath = path.resolve(process.cwd(), 'dist', 'public', 'index.html');
  
  if (!fs.existsSync(indexPath)) {
    throw new Error(`[SSR] index.html not found at ${indexPath}`);
  }
  
  indexHtmlTemplate = fs.readFileSync(indexPath, 'utf-8');
  return indexHtmlTemplate;
}

/**
 * SSR Middleware - Renders React app on server for crawlers
 * Regular users get the SPA shell (client-side rendering)
 */
export function ssrMiddleware(req: Request, res: Response, next: NextFunction) {
  const userAgent = req.headers['user-agent'] || '';
  
  // Log all requests
  console.log(`[SSR-MW] Request: ${req.method} ${req.path} - UA: ${userAgent.substring(0, 60)}`);
  
  // Only SSR for crawlers
  if (!isCrawler(userAgent)) {
    console.log(`[SSR-MW] Not a crawler, passing through to SPA`);
    return next();
  }
  
  console.log(`[SSR-MW] Crawler detected! Rendering React app on server...`);

  try {
    // Get the index.html template
    const template = getIndexHtmlTemplate();
    
    // Render the React app to HTML
    const { html, error } = renderApp(req.path);
    
    if (error) {
      console.error(`[SSR-MW] Render error: ${error}`);
      // Fall back to SPA on error
      return next();
    }
    
    // Inject the rendered HTML into the template
    // Replace <div id="root"></div> with <div id="root">{html}</div>
    const fullHtml = template.replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>`
    );
    
    // Add SEO meta tags and SSR marker
    const seoTags = `
  <!-- SSR_RENDERED: true -->
  <meta name="title" content="Anaxa - AI-Powered Project Intelligence for Mining, Construction & Energy" />
  <meta name="description" content="Fresh Australian mining, construction and energy projects with contractors and key contacts mapped for your sales team. Verified project intelligence, refreshed daily." />
  <meta name="keywords" content="project intelligence, mining projects, construction projects, energy projects, sales intelligence, lead generation, Australian projects, WA mining, procurement intelligence" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Anaxa - AI-Powered Project Intelligence" />
  <meta property="og:description" content="Fresh Australian mining, construction and energy projects with contractors and key contacts mapped for your sales team." />
`;
    const finalHtml = fullHtml.replace(
      '</head>',
      seoTags + '  </head>'
    );
    
    console.log(`[SSR-MW] ✓ Rendered ${req.path} (${(finalHtml.length / 1024).toFixed(2)} KB) for crawler`);
    
    res.setHeader('X-SSR-Rendered', 'true');
    res.setHeader('X-SSR-Path', req.path);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(finalHtml);
    
  } catch (error: any) {
    console.error(`[SSR-MW] Fatal error:`, error);
    // Fall back to SPA on fatal error
    return next();
  }
}
