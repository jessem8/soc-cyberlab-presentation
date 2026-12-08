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
replaceOnce('}));function die(){', '}));window.__socRuntime={store:Dl,position:rr,events:dy,clock:Ou,offset:Y0};function die(){');
replaceOnce('D.useEffect(()=>die(),[]),D.useEffect', 'D.useEffect(()=>die(),[]),D.useEffect(()=>{window.__socRuntime.view={free:_,flat:m,unavailable:y,setFree:E,setFlat:v};window.dispatchEvent(new Event("soc-view"))},[_,m,y]),D.useEffect');
replaceOnce('E=(y.os?RP[y.os]:S_)[b].focus,A=Math.min(i.width/16.5,i.height/9.55)', 'E=document.body.classList.contains("soutenance")&&(y.os||b===0)?"wide":(y.os?RP[y.os]:S_)[b].focus,A=Math.min(i.width/16.5,i.height/9.55)*(document.body.classList.contains("soutenance")?.82:1)');
replaceOnce('re=.5+G*7%8*.24;y(ae,re/2-.51', 're=.3+G*7%8*.092;y(ae,re/2-.51');
replaceOnce('p:[4.6,.12,4.32]', 'p:[5.1,1.65,3.75]');
replaceOnce('function O0e(t){const e=D.useRef(null),n=Dl(a=>(a.m.os?RP[a.m.os]:S_)[rr(a.m).i].focus),i=M0e.filter(a=>a.node!==n);if(n!=="city"&&n!=="wide")', 'function O0e(t){const e=D.useRef(null),os=Dl(a=>a.m.os),n=Dl(a=>(a.m.os?RP[a.m.os]:S_)[rr(a.m).i].focus),i=os?[...M0e]:M0e.filter(a=>a.node!==n);if(os){const host=os==="Windows"?"win1":"linux",[x,y,z]=ds[host];i.push({node:host,label:os==="Windows"?"Cible · WIN-PC01":"Cible · UBUNTU-SRV01",color:"#ff8c9b",p:[x,y+1.75,z]});}if(!os&&n!=="city"&&n!=="wide")');
replaceOnce('t.os&&e===18&&(d("Bilan"),L(!1),P(!1))', 't.os&&e===18&&(document.body.classList.contains("soutenance")||d("Bilan"),L(!1),P(!1))');
replaceOnce('</head>', `<style id="presentation-refinement">${css}</style></head>`);
replaceOnce('</body>', `<script>${js.replaceAll('</script', '<\\/script')}</script></body>`);
await writeFile('index.html', html, 'utf8');
console.log(`Built presentation: ${Buffer.byteLength(html)} bytes`);
