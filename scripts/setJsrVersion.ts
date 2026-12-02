import { readFile, writeFile } from 'node:fs/promises';

const [version] = process.argv.slice(2);

if (!version) {
    throw new Error('Expected a version argument');
}

const manifestUrl = new URL('../jsr.json', import.meta.url);
const manifest = JSON.parse(await readFile(manifestUrl, 'utf8')) as {
    version: string;
};
manifest.version = version;
await writeFile(manifestUrl, `${JSON.stringify(manifest, null, 2)}\n`);
