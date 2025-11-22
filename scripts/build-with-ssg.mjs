import { spawn } from 'child_process';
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

async function waitForServer(url, maxAttempts = 30) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        console.log('[Build] Production server is ready');
        return true;
      }
    } catch (e) {
      // Server not ready yet
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error('Production server failed to start');
}

async function generateStaticSite() {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();
  
  console.log('[Build] Starting production server for SSG...');
  
  // Start production server
  const serverProcess = spawn('node', ['dist/index.js'], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '3001' },
    stdio: 'pipe'
  });
  
  let serverOutput = '';
  serverProcess.stdout.on('data', (data) => {
    serverOutput += data.toString();
  });
  
  serverProcess.stderr.on('data', (data) => {
    console.error('[Server]', data.toString());
  });
  
  try {
    // Wait for server to be ready
    await waitForServer('http://localhost:3001');
    
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    const baseUrl = 'http://localhost:3001';
    const distDir = path.join(__dirname, '../dist/public');
    
    console.log(`[SSG] Starting Static Site Generation`);
    console.log(`[SSG] Timestamp: ${timestamp}`);
    console.log(`[SSG] Output directory: ${distDir}`);
    console.log(`[SSG] Routes to generate: ${routes.length}\n`);
    
    const results = [];
    
    for (const route of routes) {
      try {
        const routeStartTime = Date.now();
        console.log(`[SSG] Generating ${route.path}...`);
        
        // Navigate to the route
        await page.goto(`${baseUrl}${route.path}`, {
          waitUntil: 'networkidle',
          timeout: 30000
        });
        
        // Wait a bit for any dynamic content
        await page.waitForTimeout(2000);
        
        // Get the full HTML
        let html = await page.content();
        
        // Insert SSG marker at the beginning of <head>
        const ssgMarker = `<!-- SSG_MARKER: ${timestamp} -->`;
        html = html.replace('<head>', `<head>\n  ${ssgMarker}`);
        
        // Create output directory
        const outputPath = path.join(distDir, route.output);
        const outputDir = path.dirname(outputPath);
        
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }
        
        // Write HTML file
        fs.writeFileSync(outputPath, html, 'utf-8');
        
        // Get file size
        const stats = fs.statSync(outputPath);
        const fileSizeKB = (stats.size / 1024).toFixed(2);
        const routeTime = Date.now() - routeStartTime;
        
        console.log(`[SSG] ✓ Wrote ${route.output}`);
        console.log(`[SSG]   Size: ${fileSizeKB} KB`);
        console.log(`[SSG]   Time: ${routeTime}ms\n`);
        
        results.push({
          route: route.path,
          output: route.output,
          sizeKB: fileSizeKB,
          timeMs: routeTime
        });
        
      } catch (error) {
        console.error(`[SSG] ✗ Failed to generate ${route.path}:`, error.message);
        results.push({
          route: route.path,
          output: route.output,
          error: error.message
        });
      }
    }
    
    await browser.close();
    
    // Write SSG proof file
    const proofPath = path.join(distDir, 'ssg-proof.txt');
    const proofContent = `SSG_PROOF ${timestamp}\nGenerated ${results.filter(r => !r.error).length} routes\nTotal time: ${Date.now() - startTime}ms`;
    fs.writeFileSync(proofPath, proofContent, 'utf-8');
    console.log(`[SSG] ✓ Wrote proof file: ssg-proof.txt`);
    
    const totalTime = Date.now() - startTime;
    
    console.log(`\n[SSG] ========================================`);
    console.log(`[SSG] Static Site Generation Complete`);
    console.log(`[SSG] ========================================`);
    console.log(`[SSG] Total routes: ${routes.length}`);
    console.log(`[SSG] Successful: ${results.filter(r => !r.error).length}`);
    console.log(`[SSG] Failed: ${results.filter(r => r.error).length}`);
    console.log(`[SSG] Total time: ${totalTime}ms`);
    console.log(`[SSG] Output directory: ${distDir}`);
    console.log(`[SSG] Timestamp: ${timestamp}`);
    console.log(`[SSG] ========================================\n`);
    
    // Print file listing
    console.log(`[SSG] Generated files:`);
    results.filter(r => !r.error).forEach(r => {
      console.log(`[SSG]   ${r.output} - ${r.sizeKB} KB`);
    });
    
    if (results.filter(r => r.error).length > 0) {
      console.log(`\n[SSG] Failed files:`);
      results.filter(r => r.error).forEach(r => {
        console.log(`[SSG]   ${r.route} - ${r.error}`);
      });
    }
    
  } finally {
    // Kill the server
    console.log('[Build] Stopping production server...');
    serverProcess.kill();
  }
}

generateStaticSite().catch(console.error);
