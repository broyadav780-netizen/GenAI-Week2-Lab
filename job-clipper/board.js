const ST=['Saved','Applied','Interview','Result'],$=i=>document.getElementById(i),FL=['role','company','link','deadline'];let jobs=[];
const save=()=>chrome.storage.local.set({jobs});
async function load(){jobs=(await chrome.storage.local.get('jobs')).jobs||[];draw()}
function draw(){const q=$('q').value.toLowerCase();$('b').innerHTML='';
ST.forEach(s=>{const col=document.createElement('div');col.className='col';const h=document.createElement('h3');h.textContent=s;col.append(h);
col.ondragover=e=>e.preventDefault();col.ondrop=e=>{const j=jobs.find(x=>x.id==e.dataTransfer.getData('t'));if(j){j.status=s;save();draw()}};
jobs.filter(j=>j.status==s&&JSON.stringify(j).toLowerCase().includes(q)).forEach(j=>{const c=document.createElement('div');c.className='card';c.draggable=true;c.ondragstart=e=>e.dataTransfer.setData('t',j.id);
const b=document.createElement('b');b.textContent=j.role;const d=document.createElement('div');d.textContent=j.company+(j.deadline?' · due '+j.deadline:'');
const a=document.createElement('a');a.href=j.link;a.target='_blank';a.textContent='Open';
const e=document.createElement('button');e.textContent='Edit';e.onclick=()=>{FL.forEach(f=>{const v=prompt(f,j[f]);if(v!==null)j[f]=v});save();draw()};
const x=document.createElement('button');x.textContent='Delete';x.onclick=()=>{jobs=jobs.filter(k=>k!==j);save();draw()};
c.append(b,d,a,' ',e,x);col.append(c)});$('b').append(col)})}
$('csv').onclick=()=>{const q=v=>'"'+String(v||'').replace(/"/g,'""')+'"';
const t='\ufeff'+[[...FL,'status'].join(',')].concat(jobs.map(j=>[...FL,'status'].map(f=>q(j[f])).join(','))).join('\n');
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='jobs.csv';a.click()};
load();
