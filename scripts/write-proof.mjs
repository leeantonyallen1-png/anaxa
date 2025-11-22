import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetFile = path.join(__dirname, '../dist/public/ssg-proof.txt');
const prerenderDir = path.join(__dirname, '../dist/public/prerendered');

console.log('[WRITE-PROOF] Writing ssg-proof.txt...');

// Verify prerendered files exist
if (!fs.existsSync(prerenderDir)) {
  console.error('[WRITE-PROOF] ERROR: dist/public/prerendered/ does not exist!');
  process.exit(1);
}

const fileCount = fs.readdirSync(prerenderDir).length;
if (fileCount === 0) {
  console.error('[WRITE-PROOF] ERROR: No files in dist/public/prerendered/!');
  process.exit(1);
}

const timestamp = new Date().toISOString();
const content = `SSG_PROOF ${timestamp}\nGenerated ${fileCount} prerendered files\n`;

fs.writeFileSync(targetFile, content);

console.log(`[WRITE-PROOF] ✓ Written: ${targetFile}`);
console.log(`[WRITE-PROOF] Content: ${content.trim()}`);
