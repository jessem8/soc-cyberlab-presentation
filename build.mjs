import { readFile, writeFile } from 'node:fs/promises';

let html = await readFile('source/original.html', 'utf8');
const css = await readFile('source/presentation.css', 'utf8');
const js = await readFile('source/presentation.js', 'utf8');
function replaceOnce(before, after) {
  if (html.split(before).length !== 2) throw new Error(`Expected exactly one match: ${before.slice(0, 80)}`);
  html = html.replace(before, () => after);
}
replaceOnce('decision:null,paused:!1,speed:1,epoch:0', 'decision:null,paused:!0,speed:1,epoch:0');
replaceOnce('origin:t.os?t.origin:t.at,at:0,decision:null,paused:!1', 'origin:t.os?t.origin:t.at,at:0,decision:null,paused:!0');
replaceOnce('}));function die(){', '}));window.__socRuntime={store:Dl,position:rr,events:dy,status:GA,clock:Ou,offset:Y0};function die(){');
replaceOnce('const W=V=>{document.querySelector("dialog[open]")||["INPUT","SELECT","TEXTAREA"]', 'const W=V=>{document.body.classList.contains("soutenance")||document.querySelector("dialog[open]")||["INPUT","SELECT","TEXTAREA"]');
replaceOnce('D.useEffect(()=>die(),[]),D.useEffect', 'D.useEffect(()=>die(),[]),D.useEffect(()=>{window.__socRuntime.view={free:_,flat:m,unavailable:y,setFree:E,setFlat:v};window.dispatchEvent(new Event("soc-view"))},[_,m,y]),D.useEffect');
replaceOnce('E=(y.os?RP[y.os]:S_)[b].focus,A=Math.min(i.width/16.5,i.height/9.55)', 'E=document.body.classList.contains("soutenance")&&(y.os||b===0)?"wide":(y.os?RP[y.os]:S_)[b].focus,A=Math.min(i.width/16.5,i.height/9.55)*(document.body.classList.contains("soutenance")?.82:1)');
replaceOnce('re=.5+G*7%8*.24;y(ae,re/2-.51', 're=.3+G*7%8*.092;y(ae,re/2-.51');
replaceOnce('p:[4.6,.12,4.32]', 'p:[5.1,1.65,3.75]');
replaceOnce('function O0e(t){const e=D.useRef(null),n=Dl(a=>(a.m.os?RP[a.m.os]:S_)[rr(a.m).i].focus),i=M0e.filter(a=>a.node!==n);if(n!=="city"&&n!=="wide")', 'function O0e(t){const e=D.useRef(null),os=Dl(a=>a.m.os),n=Dl(a=>(a.m.os?RP[a.m.os]:S_)[rr(a.m).i].focus),i=os?[...M0e]:M0e.filter(a=>a.node!==n);if(os){const host=os==="Windows"?"win1":"linux",[x,y,z]=ds[host];i.push({node:host,label:os==="Windows"?"Cible · WIN-PC01":"Cible · UBUNTU-SRV01",color:"#ff8c9b",p:[x,y+1.75,z]});}if(!os&&n!=="city"&&n!=="wide")');
replaceOnce('t.os&&e===18&&(d("Bilan"),L(!1),P(!1))', 't.os&&e===18&&(document.body.classList.contains("soutenance")||d("Bilan"),L(!1),P(!1))');
replaceOnce('style:{background:l}}),o]},a))', 'style:{background:l}}),o]},o))');
replaceOnce('C=S==="internet"&&t.os?"#ff6476":S==="soar"', 'target=t.os==="Windows"?"win1":t.os==="Linux"?"linux":null,C=S===target?"#ff8c9b":S==="internet"&&t.os?"#ff6476":S==="soar"');
replaceOnce('?"Source bloquée":"203.0.113.50":Tc[S][0]', '?"Source bloquée":"203.0.113.50":S===target?(t.os==="Windows"?"WIN-PC01":"UBUNTU-SRV01"):Tc[S][0]');

const sceneStart=html.indexOf('const Lx="#35e3eb"');
const sceneEnd=html.indexOf('function Cc(',sceneStart);
if (sceneStart<0 || sceneEnd<0) throw new Error('Could not locate the 3D scene and 2D plan');
const sceneSwatches={
  '#22211e':['#101e30','#0b192c','#182638','#132638'],
  '#302e29':['#16283b','#162536','#162b40','#142536','#203347'],
  '#3c3933':['#2e4359','#2b4055','#294055','#223648','#37404b','#48384c'],
  '#50483b':['#355068','#354d61','#3b5771','#34506c','#405166','#415267','#405669'],
  '#625c51':['#465e71','#475e71','#526777','#536c7b','#475c6e','#42546a','#45526c','#48687e'],
  '#827967':['#527893','#658091','#658194','#657e90','#506779','#526b96','#477e89','#537a88'],
  '#a69a82':['#899fae','#899cae','#8597a1','#8096a8','#708395','#6875a0','#6793a3','#528caa'],
  '#c8bfae':['#a5b2ba','#9aafbc','#9eb0ba','#a2c0d5','#beced1','#9eafc8'],
  '#efe7d5':['#35e3eb','#6ae7ea','#43bfc8','#81c8d2','#60d9d0','#dbe9ef','#e5f2ff','#efe5ff','#dcecf2'],
  '#fff0d5':['#b5e4ff','#80a6ff'],
  '#f6c66b':['#a291ff','#ad93ff','#a092f7','#ffb964','#78bbff','#d6a7ff','#c593ff','#b393ff','#ffb95f'],
  '#ffdf9c':['#6ac9ff','#9fbcff','#6f9dc1','#baabff','#969dff','#79eddb'],
  '#faf3e3':['#57efe1','#34daca','#61daef'],
  '#ff826d':['#ff6376','#ff6476','#ff6378','#ff526d','#ff6877','#ff535f','#ff6171','#ff8c9b'],
  '#98d8ad':['#62e8b4','#50f4b6','#55e3ba','#61f3c5']
};
const sceneColors=new Map(Object.entries(sceneSwatches).flatMap(([swatch, originals])=>originals.map(original=>[original,swatch])));
const scene=html.slice(sceneStart,sceneEnd).replace(/#[\da-f]{6}\b/gi,original=>sceneColors.get(original)??original);
html=html.slice(0,sceneStart)+scene+html.slice(sceneEnd);

replaceOnce('</head>', `<style id="presentation-refinement">${css}</style></head>`);
replaceOnce('</body>', `<script>${js.replaceAll('</script', '<\\/script')}</script></body>`);
await writeFile('index.html', html, 'utf8');
console.log(`Built presentation: ${Buffer.byteLength(html)} bytes`);
