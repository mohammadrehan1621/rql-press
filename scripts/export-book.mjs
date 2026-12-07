import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import zlib from 'zlib';

const slugArg = process.argv[2] || 'the-fuse';
const outDir = path.resolve('exports');
fs.mkdirSync(outDir, { recursive: true });

const booksSrc = fs.readFileSync(path.resolve('src/data/books.ts'), 'utf8');
const jsSrc = booksSrc
  .replace(/export interface[\s\S]*?\n\}\r?\n/g, '')
  .replace(/export const BOOKS:\s*Book\[\]\s*=/, 'export const BOOKS =');

const tmpMod = path.join(outDir, '.books.tmp.mjs');
fs.writeFileSync(tmpMod, jsSrc, 'utf8');
const { BOOKS } = await import(`file://${tmpMod.replace(/\\/g, '/')}`);
fs.unlinkSync(tmpMod);

const book = BOOKS.find(b => b.slug === slugArg);
if (!book) {
  console.error(`❌ Book "${slugArg}" not found. Available: ${BOOKS.map(b => b.slug).join(', ')}`);
  process.exit(1);
}

const escHtml = s =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const formatPara = p => {
  const isSection = /^(Part |Night |Session |I+[\s.—]|End of Chapter|End of Part|END OF PART)/i.test(p);
  if (isSection) return `<p class="section-head">${escHtml(p)}</p>`;
  const dlg = p.match(/^([A-Z][A-Z0-9 _-]{1,24}):\s+([\s\S]+)$/);
  if (dlg) {
    return `<p class="dialogue"><span class="speaker">${escHtml(dlg[1])}:</span> ${escHtml(dlg[2])}</p>`;
  }
  return `<p>${escHtml(p)}</p>`;
};

// 1. Print-ready HTML (for reading & PDF)
const htmlChapters = book.chapters
  .map(
    ch => `
  <section class="chapter">
    <h2>${escHtml(ch.title)}</h2>
    ${ch.paragraphs.map(formatPara).join('\n    ')}
  </section>`
  )
  .join('\n');

const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escHtml(book.title)} — ${escHtml(book.author)}</title>
  <style>
    @page { size: A5; margin: 22mm 18mm; }
    body { font-family: Georgia, "Times New Roman", serif; color: #18181b; line-height: 1.75; max-width: 660px; margin: 0 auto; padding: 32px 20px; }
    .cover { text-align: center; padding: 90px 20px 60px; page-break-after: always; border-bottom: 1px solid #e4e4e7; }
    .cover h1 { font-size: 2.4rem; letter-spacing: 0.04em; margin-bottom: 0.5rem; }
    .cover .subtitle { font-style: italic; color: #52525b; margin-bottom: 2rem; }
    .cover .author { font-family: monospace; text-transform: uppercase; letter-spacing: 0.2em; font-size: 0.85rem; color: #9A7B3E; }
    .chapter { page-break-before: always; margin-bottom: 3rem; }
    h2 { font-size: 1.35rem; border-bottom: 1px solid #e4e4e7; padding-bottom: 0.5rem; margin-bottom: 1.5rem; }
    p { margin: 0 0 0.9rem; text-align: justify; }
    .section-head { text-align: center; font-family: monospace; font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase; color: #9A7B3E; margin: 1.8rem 0 0.9rem; }
    .speaker { font-family: monospace; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #9A7B3E; margin-right: 0.45rem; }
  </style>
</head>
<body>
  <div class="cover">
    <h1>${escHtml(book.title)}</h1>
    <p class="subtitle">${escHtml(book.subtitle || '')}</p>
    <p class="author">${escHtml(book.author)} · RQL Press</p>
  </div>
  ${htmlChapters}
</body>
</html>`;

const htmlPath = path.join(outDir, `${book.slug}.html`);
fs.writeFileSync(htmlPath, fullHtml, 'utf8');
console.log(`✅ HTML exported: exports/${book.slug}.html`);

// 2. Minimal pure-Node EPUB3 builder (stored/deflated ZIP)
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const { name, data, store } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const raw = Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf8');
    const comp = store ? raw : zlib.deflateRawSync(raw);
    const method = store ? 0 : 8;
    const crc = crc32(raw);

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(method, 8);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(comp.length, 18);
    lh.writeUInt32LE(raw.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);

    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(method, 10);
    cd.writeUInt32LE(crc, 16);
    cd.writeUInt32LE(comp.length, 20);
    cd.writeUInt32LE(raw.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt32LE(offset, 42);

    localParts.push(lh, nameBuf, comp);
    centralParts.push(cd, nameBuf);
    offset += lh.length + nameBuf.length + comp.length;
  }
  const cdSize = centralParts.reduce((a, b) => a + b.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cdSize, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...localParts, ...centralParts, eocd]);
}

const epubEntries = [
  { name: 'mimetype', data: 'application/epub+zip', store: true },
  {
    name: 'META-INF/container.xml',
    data: `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`,
  },
];

const manifestItems = [];
const spineItems = [];
const navLinks = [];

book.chapters.forEach((ch, idx) => {
  const id = `ch${idx + 1}`;
  const file = `${id}.xhtml`;
  manifestItems.push(`<item id="${id}" href="${file}" media-type="application/xhtml+xml"/>`);
  spineItems.push(`<itemref idref="${id}"/>`);
  navLinks.push(`<li><a href="${file}">${escHtml(ch.title)}</a></li>`);
  epubEntries.push({
    name: `OEBPS/${file}`,
    data: `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>${escHtml(ch.title)}</title></head>
<body>
  <h2>${escHtml(ch.title)}</h2>
  ${ch.paragraphs.map(formatPara).join('\n  ')}
</body>
</html>`,
  });
});

epubEntries.push({
  name: 'OEBPS/nav.xhtml',
  data: `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<head><title>Table of Contents</title></head>
<body>
  <nav epub:type="toc"><h1>${escHtml(book.title)}</h1><ol>${navLinks.join('')}</ol></nav>
</body>
</html>`,
});

epubEntries.push({
  name: 'OEBPS/content.opf',
  data: `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="uid">rql-press-${escHtml(book.slug)}</dc:identifier>
    <dc:title>${escHtml(book.title)}</dc:title>
    <dc:creator>${escHtml(book.author)}</dc:creator>
    <dc:language>en</dc:language>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    ${manifestItems.join('\n    ')}
  </manifest>
  <spine>${spineItems.join('')}</spine>
</package>`,
});

const epubPath = path.join(outDir, `${book.slug}.epub`);
fs.writeFileSync(epubPath, buildZip(epubEntries));
console.log(`✅ EPUB exported: exports/${book.slug}.epub`);

// 3. PDF via Edge or Chrome headless if available
const pdfPath = path.join(outDir, `${book.slug}.pdf`);
const browsers = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];
const browser = browsers.find(b => fs.existsSync(b));
if (browser) {
  execSync(`"${browser}" --headless --disable-gpu --print-to-pdf="${pdfPath}" "file:///${htmlPath.replace(/\\/g, '/')}"`, {
    stdio: 'ignore',
  });
  console.log(`✅ PDF exported: exports/${book.slug}.pdf`);
} else {
  console.log(`ℹ️  Headless Chrome/Edge not found; open exports/${book.slug}.html to print/save PDF.`);
}
