const check=async()=>{const{jobs=[],notified={}}=await chrome.storage.local.get(['jobs','notified']);const now=Date.now();
for(const j of jobs){if(!j.deadline||j.status!='Saved'||notified[j.id])continue;const d=new Date(j.deadline).getTime()-now;
if(d<2*864e5&&d>-864e5){notified[j.id]=1;chrome.notifications.create('j'+j.id,{type:'basic',iconUrl:'icon.png',title:'Deadline soon',message:`${j.role} · ${j.company} · ${j.deadline}`})}}
await chrome.storage.local.set({notified})};
chrome.runtime.onInstalled.addListener(()=>chrome.alarms.create('chk',{periodInMinutes:60}));
chrome.runtime.onStartup.addListener(check);chrome.alarms.onAlarm.addListener(check);
