const $=i=>document.getElementById(i),hex=c=>'#'+c.match(/[\d.]+/g).slice(0,3).map(n=>Math.round(n).toString(16).padStart(2,'0')).join('');
let cur={colors:[],fonts:[]};
async function cp(text){try{await navigator.clipboard.writeText(text);$('message').textContent='Copied to clipboard.'}catch(error){$('message').textContent='Copy unavailable. Check clipboard access for this extension.';console.error('Swatchling clipboard copy failed.',error)}}
function show(){$('cols').innerHTML='';cur.colors.forEach(h=>{const d=document.createElement('button');d.type='button';d.className='sw';d.setAttribute('aria-label',`Copy color ${h}`);d.style.background=h;d.textContent=h;d.onclick=()=>cp(h);$('cols').append(d)});
$('fonts').innerHTML='';cur.fonts.forEach(f=>{const d=document.createElement('button');d.type='button';d.className='f';const[n,w,s]=f.split('|');d.setAttribute('aria-label',`Copy font declaration for ${n}`);d.textContent=`${n} · ${w} · ${s}`;d.onclick=()=>cp(`font-family:'${n}';font-weight:${w};font-size:${s};`);$('fonts').append(d)})}
const css=k=>':root{\n'+k.colors.map((c,i)=>`  --color-${i+1}: ${c};`).join('\n')+'\n'+k.fonts.map((f,i)=>{const[n,w,s]=f.split('|');return`  --font-${i+1}: '${n}'; --font-${i+1}-weight: ${w}; --font-${i+1}-size: ${s};`}).join('\n')+'\n}';
async function kits(){const{kits={}}=await chrome.storage.local.get('kits');$('kits').innerHTML='<b>Saved kits</b><br>';
for(const n in kits){const b=document.createElement('button');b.textContent=n;b.onclick=()=>{cur=kits[n];show()};$('kits').append(b)}}
$('sv').onclick=async()=>{const n=$('name').value.trim();if(!n)return;const{kits={}}=await chrome.storage.local.get('kits');kits[n]=cur;await chrome.storage.local.set({kits});kits&&location.reload()};
$('exp').onclick=()=>cp(css(cur));
chrome.tabs.query({active:true,currentWindow:true},async([tab])=>{try{const[{result}]=await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>{const col={},fo={};
[...new Set([document.documentElement,document.body,...document.querySelectorAll('body *')])].forEach(e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return;const cs=getComputedStyle(e);if(cs.visibility=='hidden'||cs.display=='none')return;
const a=Math.min(r.width*r.height,1e6),tl=(e.innerText||'').length;
[['backgroundColor',a],['color',tl*200]].forEach(([p,w])=>{const v=cs[p];if(v&&!/, 0\)$|transparent/.test(v))col[v]=(col[v]||0)+w});
if(tl){const k=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim()+'|'+cs.fontWeight+'|'+cs.fontSize;fo[k]=(fo[k]||0)+tl}});
const top=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]);return{colors:top(col,8),fonts:top(fo,6)}}});
cur={colors:[...new Set(result.colors.map(hex))],fonts:result.fonts};show()}catch(e){$('cols').textContent='Cannot read this page (try a normal website).'}});
kits();
