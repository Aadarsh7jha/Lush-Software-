import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Ensure we are working relative to project root
process.chdir(projectRoot);

console.log('Project root:', projectRoot);

// Step 1: Ensure sharp is installed
try {
  console.log('Checking for sharp package...');
  await import('sharp');
  console.log('sharp is already installed.');
} catch (e) {
  console.log('sharp is not installed. Installing sharp locally (temporary)...');
  execSync('npm install --no-save sharp', { stdio: 'inherit' });
}

// Dynamically import sharp after ensuring it's installed
const { default: sharp } = await import('sharp');

const pngPath = path.join(projectRoot, 'public/favicon.png');
if (!fs.existsSync(pngPath)) {
  console.error('Error: public/favicon.png not found!');
  process.exit(1);
}

const sizes = [48, 96, 144, 192];

console.log('Generating PNG favicons...');
for (const size of sizes) {
  const outputPath = path.join(projectRoot, `public/favicon-${size}x${size}.png`);
  await sharp(pngPath)
    .resize(size, size)
    .png()
    .toFile(outputPath);
  console.log(`Generated: public/favicon-${size}x${size}.png`);
}

console.log('Generating favicon.ico...');
// ICO file structure containing a single 48x48 PNG
const png48Buffer = await sharp(pngPath)
  .resize(48, 48)
  .png()
  .toBuffer();

const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0);     // Reserved (must be 0)
icoHeader.writeUInt16LE(1, 2);     // Image type (1 = ICO)
icoHeader.writeUInt16LE(1, 4);     // Number of images (1)

// Directory entry
icoHeader.writeUInt8(48, 6);       // Width (48px)
icoHeader.writeUInt8(48, 7);       // Height (48px)
icoHeader.writeUInt8(0, 8);        // Color count (0 for >= 8bpp)
icoHeader.writeUInt8(0, 9);        // Reserved
icoHeader.writeUInt16LE(1, 10);    // Color planes (1)
icoHeader.writeUInt16LE(32, 12);   // Bits per pixel (32)
icoHeader.writeUInt32LE(png48Buffer.length, 14); // Image data size in bytes
icoHeader.writeUInt32LE(22, 18);   // Offset of image data from beginning of file (22 bytes header)

const icoBuffer = Buffer.concat([icoHeader, png48Buffer]);
fs.writeFileSync(path.join(projectRoot, 'public/favicon.ico'), icoBuffer);
console.log('Generated: public/favicon.ico');

console.log('All favicon assets generated successfully!');
