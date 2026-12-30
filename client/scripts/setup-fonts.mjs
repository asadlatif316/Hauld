import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

const directory = new URL('../src/assets/fonts/satoshi/', import.meta.url);

const file = new URL('Satoshi-Variable.woff2', directory);

const isWoff2 = (buffer) => buffer?.subarray(0, 4).toString('ascii') === 'wOF2';

const existing = await readFile(file).catch((error) => {
  if (error.code === 'ENOENT') return null;
  throw error;
});

if (!isWoff2(existing)) {
  const response = await fetch(
    'https://cdn.fontshare.com/wf/NWBQYJIM7GCZ5XWD7D26ARB3VDY55ZRT/K63EV2KZIGKLE7RANQ2U42S6SVHU5RJ7/X6XYTKIVDUW7GZTZPZNN4EUM5KH54KHF.woff2',
  );

  if (!response.ok) {
    throw new Error('Font download failed');
  }

  const font = Buffer.from(await response.arrayBuffer());

  if (!isWoff2(font)) {
    throw new Error('Invalid WOFF2 font file');
  }

  await mkdir(directory, { recursive: true });
  await writeFile(file, font);
}

console.log('Satoshi font is ready.');
