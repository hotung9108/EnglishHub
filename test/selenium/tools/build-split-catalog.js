import { readFile, writeFile } from 'node:fs/promises';
import { expandCatalog } from '../common/runner/variants.js';
const read = async file => JSON.parse(await readFile(new URL(file, import.meta.url), 'utf8'));
const catalog = expandCatalog(await read('../catalog/parent-cases.json'), await read('../catalog/split-plan.json'), await read('../catalog/additional-cases.json'));
await writeFile(new URL('../catalog/cases.json', import.meta.url), JSON.stringify(catalog, null, 2) + '\n');
console.log(`${catalog.parentTotal} original IDs -> ${catalog.total} independently reported IDs; no staging/Qase writes.`);
