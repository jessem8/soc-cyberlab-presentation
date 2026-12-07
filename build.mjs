import { readFile, writeFile } from 'node:fs/promises';

let html = await readFile('source/original.html', 'utf8');
const css = await readFile('source/presentation.css', 'utf8');
const js = await readFile('source/presentation.js', 'utf8');
function replaceOnce(before, after) {
  if (html.split(before).length !== 2) throw new Error(`Expected exactly one match: ${before.slice(0, 80)}`);
  html = html.replace(before, after);
}
replaceOnce('decision:null,paused:!1,speed:1,epoch:0', 'decision:null,paused:!0,speed:1,epoch:0');
replaceOnce('origin:t.os?t.origin:t.at,at:0,decision:null,paused:!1', 'origin:t.os?t.origin:t.at,at:0,decision:null,paused:!0');
replaceOnce('m:{...nI},stepwise:!1,setStepwise', 'm:{...nI},stepwise:!0,setStepwise');
replaceOnce('({stepwise:!1,m:{...nI,epoch:e.m.epoch+1}})', '({stepwise:!0,m:{...nI,epoch:e.m.epoch+1}})');
replaceOnce('}));function die(){', '}));window.__socRuntime={store:Dl,position:rr};function die(){');
replaceOnce('RP={Windows:Ib("Windows",null),Linux:Ib("Linux",null)};', 'RP={Windows:Ib("Windows",null),Linux:Ib("Linux",null)};Object.values(RP).forEach(a=>a.forEach(s=>s.focus="wide"));');
replaceOnce('t.os&&e===18&&(d("Bilan"),L(!1),P(!1))', 't.os&&e===18&&(document.body.classList.contains("soutenance")||d("Bilan"),L(!1),P(!1))');
replaceOnce('</head>', `<style id="presentation-refinement">${css}</style></head>`);
replaceOnce('</body>', `<script>${js.replaceAll('</script', '<\\/script')}</script></body>`);
await writeFile('index.html', html, 'utf8');
console.log(`Built presentation: ${Buffer.byteLength(html)} bytes`);
