const $=id=>document.getElementById(id);
const status=message=>{$('msg').textContent=message};
const readPosting=()=>{
 const postings=[];
 const visit=value=>{if(Array.isArray(value)){value.forEach(visit);return}if(!value||typeof value!=='object')return;if(value['@type']==='JobPosting'||(Array.isArray(value['@type'])&&value['@type'].includes('JobPosting')))postings.push(value);if(value['@graph'])visit(value['@graph']);for(const [k,v] of Object.entries(value))if(k!=='@graph'&&v&&typeof v==='object')visit(v)};
 document.querySelectorAll('script[type="application/ld+json"]').forEach(s=>{try{visit(JSON.parse(s.textContent))}catch{}});
 const j=postings[0],meta=document.querySelector('meta[property="og:site_name"]');return {role:j?.title||'',company:j?.hiringOrganization?.name||'',deadline:(j?.validThrough||'').slice(0,10),site:meta?.content||''}
};
chrome.tabs.query({active:true,currentWindow:true},async([tab])=>{
 if(!tab){status('Enter the job details manually.');return}
 $('link').value=tab.url||'';$('role').value=tab.title||'';
 try{const [{result}]=await chrome.scripting.executeScript({target:{tabId:tab.id},func:readPosting});if(result.role)$('role').value=result.role;if(result.company||result.site)$('company').value=result.company||result.site;if(result.deadline)$('deadline').value=result.deadline;status(result.role||result.company?'Details detected. Please review them.':'No structured job data found. Complete the fields manually.');}
 catch{status('This page blocks automatic detection. Complete the fields manually.');}
});
$('save').onclick=async()=>{const role=$('role').value.trim(),link=$('link').value.trim();if(!role){status('Add a role before saving.');$('role').focus();return}const{jobs=[]}=await chrome.storage.local.get('jobs');jobs.push({id:Date.now(),role,company:$('company').value.trim(),link,deadline:$('deadline').value,status:'Saved'});await chrome.storage.local.set({jobs});status('Saved to your local board.')};
$('open').onclick=()=>chrome.tabs.create({url:chrome.runtime.getURL('board.html')});
