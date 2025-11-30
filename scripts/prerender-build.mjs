import { spawn } from 'child_process';
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PAGES_TO_PRERENDER = [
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
        console.log('[Prerender] Production server is ready');
        return true;
      }
    } catch (e) {
      // Server not ready yet
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error('Production server failed to start');
}

async function prerender() {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();
  
  console.log('[Prerender] Starting prerendering for crawlers...');
  console.log('[Prerender] Timestamp:', timestamp);
  
  // Start production server
  console.log('[Prerender] Starting production server...');
  const serverProcess = spawn('node', ['dist/index.js'], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '3005' },
    stdio: 'pipe'
  });
  
  serverProcess.stdout.on('data', (data) => {
    const output = data.toString();
    if (output.includes('Server running')) {
      console.log('[Prerender] Server output:', output.trim());
    }
  });
  
  serverProcess.stderr.on('data', (data) => {
    console.error('[Prerender] Server error:', data.toString());
  });
  
  try {
    // Wait for server to be ready
    await waitForServer('http://localhost:3005');
    
    const browser = await chromium.launch();
    
    const baseUrl = 'http://localhost:3005';
    const outputDir = path.join(__dirname, '../client/public/prerendered');
    
    // Create output directory
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    console.log(`[Prerender] Output directory: ${outputDir}`);
    console.log(`[Prerender] Pages to prerender: ${PAGES_TO_PRERENDER.length}\n`);
    
    const results = [];
    
    for (const page_info of PAGES_TO_PRERENDER) {
      // Create a NEW page for each route to ensure full HTML (not SPA navigation)
      const page = await browser.newPage();
      try {
        const routeStartTime = Date.now();
        console.log(`[Prerender] Generating ${page_info.path}...`);
        
        // Navigate to the route
        await page.goto(`${baseUrl}${page_info.path}`, {
          waitUntil: 'networkidle',
          timeout: 30000
        });
        
        // Wait for content to render
        await page.waitForTimeout(2000);
        
        // Get the full HTML
        let html = await page.content();
        
        // Insert prerender marker
        const prerenderMarker = `<!-- PRERENDER_MARKER: ${timestamp} -->`;
        html = html.replace('<head>', `<head>\n  ${prerenderMarker}`);
        
        // Create output path
        const outputPath = path.join(outputDir, page_info.output);
        const outputDirForFile = path.dirname(outputPath);
        
        if (!fs.existsSync(outputDirForFile)) {
          fs.mkdirSync(outputDirForFile, { recursive: true });
        }
        
        // Write HTML file
        fs.writeFileSync(outputPath, html, 'utf-8');
        
        // Get file size
        const stats = fs.statSync(outputPath);
        const fileSizeKB = (stats.size / 1024).toFixed(2);
        const routeTime = Date.now() - routeStartTime;
        
        console.log(`[Prerender] ✓ Wrote ${page_info.output}`);
        console.log(`[Prerender]   Size: ${fileSizeKB} KB`);
        console.log(`[Prerender]   Time: ${routeTime}ms\n`);
        
        results.push({
          path: page_info.path,
          output: page_info.output,
          sizeKB: fileSizeKB,
          timeMs: routeTime
        });
        
      } catch (error) {
        console.error(`[Prerender] ✗ Failed to prerender ${page_info.path}:`, error.message);
        results.push({
          path: page_info.path,
          output: page_info.output,
          error: error.message
        });
      } finally {
        // Close page to prevent memory leaks
        await page.close();
      }
    }
    
    await browser.close();
    
    const totalTime = Date.now() - startTime;
    
    console.log(`\n[Prerender] ========================================`);
    console.log(`[Prerender] Prerendering Complete`);
    console.log(`[Prerender] ========================================`);
    console.log(`[Prerender] Total pages: ${PAGES_TO_PRERENDER.length}`);
    console.log(`[Prerender] Successful: ${results.filter(r => !r.error).length}`);
    console.log(`[Prerender] Failed: ${results.filter(r => r.error).length}`);
    console.log(`[Prerender] Total time: ${totalTime}ms`);
    console.log(`[Prerender] ========================================\n`);
    
    // Print file listing
    console.log(`[Prerender] Generated files:`);
    results.filter(r => !r.error).forEach(r => {
      console.log(`[Prerender]   ${r.output} - ${r.sizeKB} KB`);
    });
    
    // Validate all expected files exist and contain PRERENDER_MARKER
    console.log(`\n[Prerender] Validating generated files...`);
    let validationFailed = false;
    
    for (const page_info of PAGES_TO_PRERENDER) {
      const outputPath = path.join(outputDir, page_info.output);
      
      if (!fs.existsSync(outputPath)) {
        console.error(`[Prerender] ✗ VALIDATION FAILED: ${page_info.output} does not exist`);
        validationFailed = true;
        continue;
      }
      
      const content = fs.readFileSync(outputPath, 'utf-8');
      if (!content.includes('PRERENDER_MARKER')) {
        console.error(`[Prerender] ✗ VALIDATION FAILED: ${page_info.output} does not contain PRERENDER_MARKER`);
        validationFailed = true;
        continue;
      }
      
      console.log(`[Prerender] ✓ Validated ${page_info.output}`);
    }
    
    if (validationFailed) {
      throw new Error('Prerender validation failed - some files missing or invalid');
    }
    
    console.log(`[Prerender] ✓ All ${PAGES_TO_PRERENDER.length} files validated successfully`);
    
  } finally {
    // Kill the server
    console.log('[Prerender] Stopping production server...');
    serverProcess.kill();
  }
  
  console.log(`[PRERENDER] Files written to client/public/prerendered/`);
  console.log(`[PRERENDER] Run build to copy these files to dist/public/prerendered/`);
}

prerender().catch((error) => {
  console.error('[PRERENDER] Fatal error:', error);
  process.exit(1);
});
