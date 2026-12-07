import fs from 'fs';
import { execSync } from 'child_process';

const args = process.argv.slice(2);
const bookFlagIdx = args.indexOf('--book');
const targetSlug = bookFlagIdx !== -1 && args[bookFlagIdx + 1] ? args[bookFlagIdx + 1] : 'the-fuse';
const draftPath = args.find((a, i) => !a.startsWith('--') && (bookFlagIdx === -1 || i !== bookFlagIdx + 1)) || 'draft.txt';
if (!fs.existsSync(draftPath)) {
  console.error(`❌ Missing ${draftPath}. Paste your chapter from ChatGPT into ${draftPath} and run again.`);
  process.exit(1);
}

const raw = fs
  .readFileSync(draftPath, 'utf8')
  .replace(/<\/?USER_REQUEST>/g, '')
  .replace(/<ADDITIONAL_METADATA>[\s\S]*?<\/ADDITIONAL_METADATA>/g, '');
const lines = raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean);

const titleLine = lines.find(l => /^(Chapter|Night|Session)\s+[IVXLC0-9]+\s+—/i.test(l) || /^(Prologue|Epilogue)\b/i.test(l));
if (!titleLine) {
  console.error('❌ Could not find a title line like "Chapter VII — ..." or "Night I — ..."');
  process.exit(1);
}

const partLine = lines.find(l => /^Part\s+[IVXLC]+\s+—/i.test(l)) || 'Part II';
const partShort = partLine.split('—')[0].trim();
const draftLine = lines.find(l => /^First Draft/i.test(l)) || 'First Draft v1.0';

const descIdx = lines.findIndex(l => /^Description for RQL Press/i.test(l));
const customDesc = descIdx !== -1 && lines[descIdx + 1] ? lines[descIdx + 1] : null;

const skip = new Set(['THE FUSE', 'Its beginning is an identity, not a boundary.', 'FIRST DRAFT · EDITION I', titleLine, draftLine]);
const paras = lines.filter((l, i) => !skip.has(l) && (descIdx === -1 || (i !== descIdx && i !== descIdx + 1)));

const booksPath = 'src/data/books.ts';
let books = fs.readFileSync(booksPath, 'utf8');
const nums = [...books.matchAll(/number:\s*(\d+)/g)].map(m => Number(m[1]));
const nextNum = (nums.length ? Math.max(...nums) : 0) + 1;

const esc = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
const tsParas = paras.map(p => `          '${esc(p)}'`).join(',\n');

const block = [
  '      {',
  `        number: ${nextNum},`,
  `        title: '${esc(titleLine)}',`,
  '        paragraphs: [',
  tsParas + ',',
  '        ],',
  '      },'
].join('\n');

const nl = books.includes('\r\n') ? '\r\n' : '\n';
const marker = `    ],${nl}  },`;
const idx = books.lastIndexOf(marker);
if (idx === -1) throw new Error('Could not find insertion point in books.ts');
books = books.slice(0, idx) + block + nl + books.slice(idx);
fs.writeFileSync(booksPath, books, 'utf8');

const libPath = 'src/pages/Library.tsx';
let lib = fs.readFileSync(libPath, 'utf8');
const now = new Date();
const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const timeStr = now.toTimeString().slice(0, 5) + ' IST';
const descText = customDesc || `${partShort} · ${draftLine}`;
const metaLine = `  ${nextNum}: { desc: '${esc(descText)}', date: '${dateStr} · ${timeStr}' },`;
lib = lib.replace(/(\r?\n\s*\d+:\s*\{[^\r\n]+\},\r?\n\})/, (m, g1) => g1.replace(/\r?\n\}$/, `${nl}${metaLine}${nl}}`));
fs.writeFileSync(libPath, lib, 'utf8');

console.log(`✅ Added "${titleLine}" (number: ${nextNum}, ${paras.length} paragraphs)`);
execSync('npm run build', { stdio: 'inherit' });
execSync(`git add src/data/books.ts src/pages/Library.tsx && git commit -m "feat: add ${titleLine.replace(/"/g, '')}" && git push origin master`, { stdio: 'inherit' });
console.log('🚀 Pushed to GitHub! Cloudflare will deploy to press.rehanquantlab.com shortly.');
