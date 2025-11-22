import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, '../client/public/prerendered');
const targetDir = path.join(__dirname, '../dist/public/prerendered');

console.log('[COPY-PRERENDER] Copying prerendered files...');
console.log('[COPY-PRERENDER] Source:', sourceDir);
console.log('[COPY-PRERENDER] Target:', targetDir);

if (!fs.existsSync(sourceDir)) {
  console.error('[COPY-PRERENDER] ERROR: Source directory does not exist!');
  console.error('[COPY-PRERENDER] Run "pnpm run prerender" first to generate files.');
  process.exit(1);
}

// Create target directory
fs.mkdirSync(targetDir, { recursive: true });

// Copy all files recursively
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
    console.log(`[COPY-PRERENDER] Copied: ${path.relative(targetDir, dest)} (${size} KB)`);
  }
}

copyRecursive(sourceDir, targetDir);

const fileCount = fs.readdirSync(targetDir).length;
console.log(`[COPY-PRERENDER] ✓ Copied ${fileCount} items to dist/public/prerendered/`);
