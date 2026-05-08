const fs = require("fs");
const path = require("path");

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

function generateSvg(size) {
  const padding = size * 0.15;
  const heartSize = size - padding * 2;
  const cx = size / 2;
  const cy = size / 2;
  const scale = heartSize / 24;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#fdebd6"/>
      <stop offset="100%" style="stop-color:#fef7f0"/>
    </linearGradient>
    <linearGradient id="heart" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ec4899"/>
      <stop offset="100%" style="stop-color:#f43f5e"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="url(#bg)"/>
  <g transform="translate(${cx - (scale * 12)}, ${cy - (scale * 10)}) scale(${scale})">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="url(#heart)"/>
  </g>
</svg>`;
}

const iconsDir = path.join(__dirname, "..", "public", "icons");

sizes.forEach((size) => {
  const svg = generateSvg(size);
  const filename = `icon-${size}x${size}.svg`;
  fs.writeFileSync(path.join(iconsDir, filename), svg);
  console.log(`Generated ${filename}`);
});

// Also generate a favicon SVG
const faviconSvg = generateSvg(32);
fs.writeFileSync(path.join(__dirname, "..", "public", "favicon.svg"), faviconSvg);
console.log("Generated favicon.svg");

console.log("\nNote: For production, convert SVGs to PNGs using a tool like sharp or an online converter.");
console.log("For now, updating manifest to use SVG icons.");
