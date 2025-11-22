import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const routes = [
  { path: '/', output: 'index.html' },
  { path: '/product', output: 'product/index.html' },
  { path: '/pricing', output: 'pricing/index.html' },
  { path: '/demo', output: 'demo/index.html' },
  { path: '/interactive-demo', output: 'interactive-demo/index.html' },
  { path: '/resources', output: 'resources/index.html' },
  { path: '/about', output: 'about/index.html' },
  { path: '/faq', output: 'faq/index.html' },
  { path: '/ai-crawler-info', output: 'ai-crawler-info/index.html' },
  { path: '/privacy-policy', output: 'privacy-policy/index.html' },
  { path: '/terms-of-service', output: 'terms-of-service/index.html' },
  { path: '/articles/hot-opportunities-wa-mining', output: 'articles/hot-opportunities-wa-mining/index.html' },
  { path: '/articles/roi-case-study', output: 'articles/roi-case-study/index.html' },
  { path: '/articles/lead-gen-mistakes', output: 'articles/lead-gen-mistakes/index.html' },
  { path: '/articles/procurement-cycles', output: 'articles/procurement-cycles/index.html' },
];

async function generateStaticSite() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const baseUrl = 'http://localhost:3000';
  const distDir = path.join(__dirname, '../dist/public');
  
  console.log('Starting Static Site Generation...\n');
  
  for (const route of routes) {
    try {
      console.log(`Generating ${route.path}...`);
      
      // Navigate to the route
      await page.goto(`${baseUrl}${route.path}`, {
        waitUntil: 'networkidle',
        timeout: 30000
      });
      
      // Wait a bit for any dynamic content
      await page.waitForTimeout(2000);
      
      // Get the full HTML
      const html = await page.content();
      
      // Create output directory
      const outputPath = path.join(distDir, route.output);
      const outputDir = path.dirname(outputPath);
      
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // Write HTML file
      fs.writeFileSync(outputPath, html, 'utf-8');
      
      console.log(`✓ Generated ${route.output}`);
    } catch (error) {
      console.error(`✗ Failed to generate ${route.path}:`, error.message);
    }
  }
  
  await browser.close();
  console.log('\nStatic Site Generation complete!');
}

generateStaticSite().catch(console.error);
