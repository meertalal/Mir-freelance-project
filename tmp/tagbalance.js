import fs from 'node:fs';
const [, , inputPath, outputPath] = process.argv;
if (!inputPath || !outputPath) {
  console.error("Usage: node tmp/tagbalance.js <input.tsx> <output.txt>");
  process.exit(1);
}
const source = fs.readFileSync(inputPath, 'utf8');
const tags = {};
const regex = /<\/?([A-Za-z0-9_]+)[^>]*\/?>/g;
let m;
while ((m = regex.exec(source)) !== null) {
  const name = m[1].toLowerCase();
  if (name === 'link' || name === 'img' || name === 'svg') continue;
  tags[name] = (tags[name] || 0) + (m[0].startsWith('</') ? -1 : 1);
}
const out = Object.entries(tags)
  .filter(([, v]) => v !== 0)
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([k, v]) => `${k}: ${v > 0 ? '+' : ''}${v}`)
  .join('\n');
fs.writeFileSync(outputPath, out);
