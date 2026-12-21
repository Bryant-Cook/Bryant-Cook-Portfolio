// scripts/resume-pdf.mjs
// Prints dist/resume-print/ to public/Bryant-Cook-Resume.pdf with headless Chrome.
// Run it with `npm run resume`, which builds the site first.
import { createServer } from 'node:http';
import { readFile, copyFile, stat } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const dist = resolve('dist');
const output = resolve('public/Bryant-Cook-Resume.pdf');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
].filter(Boolean);
const chrome = chromeCandidates.find((path) => existsSync(path));
if (!chrome) {
  console.error('Chrome was not found. Set CHROME_PATH to the Chrome executable and run again.');
  process.exit(1);
}

// Serve dist/ so the absolute font path in the page resolves.
const server = createServer(async (req, res) => {
  let path = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if ((await stat(path)).isDirectory()) path = join(path, 'index.html');
    res.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'application/octet-stream' });
    res.end(await readFile(path));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const url = `http://127.0.0.1:${server.address().port}/resume-print/`;

// Async on purpose: a sync call would block this process's server, and Chrome would wait forever.
try {
  await promisify(execFile)(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--generate-pdf-document-outline',
    '--virtual-time-budget=5000',
    `--print-to-pdf=${output}`,
    url,
  ], { timeout: 60000 });
} finally {
  server.close();
}

await copyFile(output, join(dist, 'Bryant-Cook-Resume.pdf'));
console.log(`Wrote ${output}`);
