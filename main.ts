import { copyFileSync as copyFile, mkdirSync as makeDir } from 'node:fs';
import { join as pathJoin } from 'node:path';
import { fileURLToPath as fileLocation } from 'node:url';

const projectRoot = fileLocation(new URL('.', import.meta.url));
const picture = pathJoin(projectRoot, 'cartoon', 'entry.png');
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destination = pathJoin(outputRoot, 'entry.png');

makeDir(outputRoot, { recursive: true });
copyFile(picture, destination);
console.log(`entry.png written to ${destination}`);
