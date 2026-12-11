import { readFile } from 'node:fs/promises';
const report = JSON.parse(await readFile(process.argv[2],'utf8'));
if (report.runtimeError) throw new Error(report.runtimeError.message);
const categories = Object.fromEntries(Object.entries(report.categories).map(([k,v])=>[k,v.score]));
const metrics = Object.fromEntries(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','first-contentful-paint','speed-index'].map(k=>[k,report.audits[k]?.numericValue ?? null]));
console.log(JSON.stringify({version:report.lighthouseVersion,formFactor:report.configSettings.formFactor,categories,metrics}));
