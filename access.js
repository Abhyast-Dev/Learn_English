/* Static encrypted JSON access. Codes are never sent to the host. */
window.openABLEVault=async function(code,kind){
  if(!window.isSecureContext||!window.crypto?.subtle)throw Error('Open this website over HTTPS or localhost.');
  const m=String(code).trim().match(/^([LT][0-9]{2,5})\.([A-Za-z0-9_-]{22})$/);
  const prefix=kind==='teacher'?'T':'L';if(!m||!m[1].startsWith(prefix))throw Error('Check your access code and try again.');
  const id=m[1],secret=m[2];const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));
  const r=await fetch('data/private/'+id+'.json',{cache:'no-store'});if(!r.ok)throw Error('The access code could not be opened.');
  const f=await r.json();if(f.version!==1||f.algorithm!=='AES-128-GCM'||f.id!==id)throw Error('Invalid report.');
  try{
    const key=await crypto.subtle.importKey('raw',decode(secret),{name:'AES-GCM'},false,['decrypt']);
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(f.iv),additionalData:new TextEncoder().encode('ABLE:v1:'+id),tagLength:128},key,decode(f.ciphertext));
    const data=JSON.parse(new TextDecoder().decode(plain));
    if(data.type!==kind+'-vault'||data.id!==id)throw Error();
    return data;
  }catch{throw Error('The access code could not be opened. Check it or ask your teacher.')}
}
