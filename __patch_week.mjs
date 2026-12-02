import fs from 'fs';
import { parseWeekFolder, deriveWeekLabel } from './lib/xlsxParser.js';

const folder = 'data/Week of Nov 16';
const outPath = 'generated/weeks/Week of Nov 16.json';
const label = deriveWeekLabel(folder);
const fresh = await parseWeekFolder(folder, label);

const existing = JSON.parse(fs.readFileSync(outPath, 'utf8'));
existing.catSales.outboundMetrics = fresh.catSales.outboundMetrics;
fs.writeFileSync(outPath, JSON.stringify(existing));
console.log('patched outboundMetrics only for', label);
