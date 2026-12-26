// Developer-only workflow. Node.js 18+; no third-party libraries needed.
// Run from the repository root. Input folder is private/ (ignored by Git).
import fs from 'node:fs';
import path from 'node:path';
import {randomBytes,createCipheriv,createDecipheriv} from 'node:crypto';
const root=process.cwd(), priv=path.join(root,'private'), out=path.join(root,'data','private'), keyFile=path.join(priv,'access-codes.json');
if(!fs.existsSync(priv))throw Error('Missing private/ input folder. Extract the developer-only bundle here, or create private/learners and private/reports.');
fs.mkdirSync(out,{recursive:true});
const keys=fs.existsSync(keyFile)?JSON.parse(fs.readFileSync(keyFile,'utf8')):{};
function readJson(filepath){return JSON.parse(fs.readFileSync(filepath,'utf8'))}
function days(dir){return fs.existsSync(dir)?fs.readdirSync(dir).filter(x=>/^Day\d+\.json$/.test(x)).map(x=>readJson(path.join(dir,x))).sort((a,b)=>a.day-b.day):[]}
function vault(id,data) {
  if(!keys[id])keys[id]=id+'.'+randomBytes(16).toString('base64url');
  if(!new RegExp('^'+id+'\\.[A-Za-z0-9_-]{22}$').test(keys[id]))throw Error('Invalid existing access code for '+id);
  const key=Buffer.from(keys[id].split('.')[1],'base64url'),iv=randomBytes(12),aad=Buffer.from('ABLE:v1:'+id);
  const cipher=createCipheriv('aes-128-gcm',key,iv);cipher.setAAD(aad);
  const payload=Buffer.concat([cipher.update(JSON.stringify(data),'utf8'),cipher.final(),cipher.getAuthTag()]);
  const envelope={version:1,id,algorithm:'AES-128-GCM',iv:iv.toString('base64url'),ciphertext:payload.toString('base64url')};
  const decipher=createDecipheriv('aes-128-gcm',key,iv);decipher.setAAD(aad);decipher.setAuthTag(payload.subarray(-16));
  const check=Buffer.concat([decipher.update(payload.subarray(0,-16)),decipher.final()]).toString('utf8');
  if(check!==JSON.stringify(data))throw Error('Encryption verification failed');
  fs.writeFileSync(path.join(out,id+'.json'),JSON.stringify(envelope,null,2)+'\n');
  console.log('Encrypted '+id+' — '+(data.days||data.reports).length+' day(s)');
}
const dir=path.join(priv,'learners');
if(fs.existsSync(dir))for(const id of fs.readdirSync(dir).filter(x=>/^L\d{2,5}$/.test(x))){
  const records=days(path.join(dir,id));
  if(!records.length)continue;
  if(records.some(x=>x.version!==1||x.learnerId!==id||!Array.isArray(x.items)||!Number.isInteger(x.day)||x.day<1||x.day>20))throw Error('Invalid learner JSON for '+id);
  vault(id,{version:1,type:'learner-vault',id,days:records});
}
const reports=days(path.join(priv,'reports'));
if(reports.length){
  if(reports.some(x=>x.type!=='teacher-report'||!Number.isInteger(x.day)))throw Error('Invalid teacher report');
  vault('T01',{version:1,type:'teacher-vault',id:'T01',reports});
}
fs.writeFileSync(keyFile,JSON.stringify(keys,null,2)+'\n',{mode:0o600});
console.log('Done. Keep private/ and access-codes.json entirely out of Git. Share one code privately with its intended recipient.');
