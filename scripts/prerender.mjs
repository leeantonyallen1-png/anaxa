import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const OUTPUT_DIR = path.resolve(__dirname, '../dist/public/prerendered');

// Pages to prerender for SEO and AI visibility
const PAGES_TO_PRERENDER = [
  '/',
  '/product',
  '/pricing',
  '/demo',
  '/interactive-demo',
  '/resources',
  '/about',
  '/faq',
  '/ai-crawler-info',
  '/privacy-policy',
  '/terms-of-service',
  '/articles/hot-opportunities-wa-mining',
  '/articles/roi-case-study',
  '/articles/lead-gen-mistakes',
  '/articles/procurement-cycles',
];

async function prerender() {
  console.log('Starting prerendering...');
  
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  for (const route of PAGES_TO_PRERENDER) {
    try {
      console.log(`Prerendering ${route}...`);
      
      const url = `${BASE_URL}${route}`;
      await page.goto(url, { waitUntil: 'networkidle' });
      
      // Wait for React to render
      await page.waitForTimeout(2000);
      
      // Get the fully rendered HTML
      const html = await page.content();
      
      // Create directory structure for nested routes
      const routePath = route === '/' ? '/index' : route;
      const outputPath = path.join(OUTPUT_DIR, `${routePath}.html`);
      const outputDir = path.dirname(outputPath);
      
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // Write the HTML file
      fs.writeFileSync(outputPath, html);
      console.log(`✓ Prerendered ${route} to ${outputPath}`);
      
    } catch (error) {
      console.error(`✗ Failed to prerender ${route}:`, error.message);
    }
  }

  await browser.close();
  console.log('Prerendering complete!');
}

prerender().catch(console.error);
