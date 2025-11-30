import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('[REPLACE-PRERENDERED] Replacing static HTML files with prerendered versions...');

const distPublic = path.join(__dirname, '../dist/public');
const prerenderDir = path.join(distPublic, 'prerendered');

// Check if prerendered directory exists
if (!fs.existsSync(prerenderDir)) {
  console.error('[REPLACE-PRERENDERED] ERROR: Prerendered directory does not exist!');
  console.error('[REPLACE-PRERENDERED] Run "pnpm run prerender" first.');
  process.exit(1);
}

// Replace root index.html with prerendered version
const prerenderIndex = path.join(prerenderDir, 'index.html');
const distIndex = path.join(distPublic, 'index.html');

if (!fs.existsSync(prerenderIndex)) {
  console.error('[REPLACE-PRERENDERED] ERROR: Prerendered index.html does not exist!');
  process.exit(1);
}

// Backup original SPA shell (for reference)
const spaShellBackup = path.join(distPublic, 'index.spa-shell.html');
if (fs.existsSync(distIndex)) {
  fs.copyFileSync(distIndex, spaShellBackup);
  console.log('[REPLACE-PRERENDERED] Backed up SPA shell to index.spa-shell.html');
}

// Replace with prerendered version
fs.copyFileSync(prerenderIndex, distIndex);
const sizeKB = (fs.statSync(distIndex).size / 1024).toFixed(2);
console.log(`[REPLACE-PRERENDERED] ✓ Replaced index.html with prerendered version (${sizeKB} KB)`);

// Verify PRERENDER_MARKER is present
const content = fs.readFileSync(distIndex, 'utf-8');
if (!content.includes('PRERENDER_MARKER')) {
  console.error('[REPLACE-PRERENDERED] ✗ WARNING: PRERENDER_MARKER not found in replaced file!');
  process.exit(1);
}

console.log('[REPLACE-PRERENDERED] ✓ Verified PRERENDER_MARKER is present');
console.log('[REPLACE-PRERENDERED] ✓ Static HTML now contains full content for SEO');
console.log('[REPLACE-PRERENDERED] ✓ React will hydrate on client-side for SPA functionality');
