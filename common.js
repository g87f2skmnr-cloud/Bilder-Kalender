const $=s=>document.querySelector(s);
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').replace(/\s/g,'')),c=>c.charCodeAt(0));
const getKey=raw=>crypto.subtle.importKey('raw',unb64(raw),'AES-GCM',false,['encrypt','decrypt']);
async function enc(key,data){const iv=crypto.getRandomValues(new Uint8Array(12));
 const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,data));
 const o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);return o}
async function dec(key,u){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12)))}
const monthName=m=>new Date(m+'-15').toLocaleDateString('de-DE',{month:'long',year:'numeric'});
const thisMonth=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const keyFromHash=h=>(h.match(/k=([\w-]+)/)||[])[1];
