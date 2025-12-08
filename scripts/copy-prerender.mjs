import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, '../client/public/prerendered');
// Copy directly to dist/public so CDN serves prerendered HTML
const targetRoot = path.join(__dirname, '../dist/public');

console.log('[COPY-PRERENDER] Copying prerendered files to proper SSG structure...');
console.log('[COPY-PRERENDER] Source:', sourceDir);
console.log('[COPY-PRERENDER] Target:', targetRoot);

if (!fs.existsSync(sourceDir)) {
  console.error('[COPY-PRERENDER] ERROR: Source directory does not exist!');
  console.error('[COPY-PRERENDER] Run "pnpm run prerender" first to generate files.');
  process.exit(1);
}

// Copy all files recursively, maintaining directory structure
// This places files where the platform expects them:
// - /product/index.html → dist/public/product/index.html
// - /pricing/index.html → dist/public/pricing/index.html
// etc.
function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  
  if (stats.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    const files = fs.readdirSync(src);
    
    for (const file of files) {
      copyRecursive(path.join(src, file), path.join(dest, file));
    }
  } else {
    fs.copyFileSync(src, dest);
    const size = (fs.statSync(dest).size / 1024).toFixed(2);
    const relativePath = path.relative(targetRoot, dest);
    console.log(`[COPY-PRERENDER] Copied: ${relativePath} (${size} KB)`);
  }
}

copyRecursive(sourceDir, targetRoot);

console.log(`[COPY-PRERENDER] ✓ Copied prerendered files to dist/public/`);
console.log(`[COPY-PRERENDER] ✓ Overwrote Vite-generated HTML with prerendered versions`);

// Validate critical files exist and contain PRERENDER_MARKER
console.log('\n[COPY-PRERENDER] Validating copied files...');

const criticalFiles = [
  'index.html',
  'product/index.html',
  'pricing/index.html',
  'demo/index.html',
];

let validationFailed = false;

for (const file of criticalFiles) {
  const filePath = path.join(targetRoot, file);
  
  if (!fs.existsSync(filePath)) {
    console.error(`[COPY-PRERENDER] ✗ VALIDATION FAILED: ${file} does not exist in dist/public/`);
    validationFailed = true;
    continue;
  }
  
  const content = fs.readFileSync(filePath, 'utf-8');
  if (!content.includes('PRERENDER_MARKER')) {
    console.error(`[COPY-PRERENDER] ✗ VALIDATION FAILED: ${file} does not contain PRERENDER_MARKER`);
    validationFailed = true;
    continue;
  }
  
  const sizeKB = (fs.statSync(filePath).size / 1024).toFixed(2);
  console.log(`[COPY-PRERENDER] ✓ Validated ${file} (${sizeKB} KB, contains PRERENDER_MARKER)`);
}

if (validationFailed) {
  console.error('[COPY-PRERENDER] ✗ Build validation failed!');
  process.exit(1);
}

console.log('[COPY-PRERENDER] ✓ All critical files validated successfully');
console.log('[COPY-PRERENDER] Prerendered files are ready for production deployment');
console.log('[COPY-PRERENDER] Platform will serve these files directly for SEO');
