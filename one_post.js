
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const norm=s=>s.replace(/[\s  ]/g,'');
const vis=sel=>[...document.querySelectorAll(sel)].filter(e=>e.offsetParent);
const P = window.__P || (window.__P = await (await fetch('https://raw.githubusercontent.com/trongnguyenh/vfd-teaser-tmp/main/posts.json?'+Date.now())).json());
const p = P[N-1];
const [y,m,d]=p.date.split('-').map(Number);
const label=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]+' '+d+', '+y;
const D=document.querySelector('ytd-backstage-post-dialog-renderer');
if(!D) throw 'no composer';
D.querySelector("button[aria-label='Add an image']").click(); await sl(2000);
const inp=D.querySelector("input[type='file']");
const b=await (await fetch('https://raw.githubusercontent.com/trongnguyenh/vfd-teaser-tmp/main/'+p.image)).blob();
if(b.size<50000) throw 'bad image '+b.size;
const dt=new DataTransfer(); dt.items.add(new File([b],p.image,{type:'image/jpeg'})); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
let ready=false;
for(let i=0;i<40;i++){ await sl(1000); const pb=vis("ytd-backstage-post-dialog-renderer button[aria-label='Post']").find(x=>!x.disabled&&x.getAttribute('aria-disabled')!=='true'); if(pb){ready=true;break;} }
const box=D.querySelector('#contenteditable-root'); box.focus(); await sl(300);
document.execCommand('insertText', false, p.caption); await sl(1500);
if(norm(box.innerText).length < norm(p.caption).length-5) throw 'caption not inserted';
for(let i=0;i<30&&!ready;i++){ await sl(1000); ready=!!vis("ytd-backstage-post-dialog-renderer button[aria-label='Post']").find(x=>!x.disabled&&x.getAttribute('aria-disabled')!=='true'); }
if(!ready) throw 'image upload not finished';
const am=vis("ytd-backstage-post-dialog-renderer button[aria-label='Action menu']").filter(x=>!x.disabled&&x.getAttribute('aria-disabled')!=='true');
am[am.length-1].click(); await sl(1500);
vis('ytd-menu-service-item-renderer').find(e=>/Schedule post/.test(e.innerText)).click(); await sl(2000);
const PK=vis('ytd-date-time-picker-renderer')[0];
// date
PK.querySelector('#date-picker').click(); await sl(1200);
const tb=vis('input#textbox').find(e=>/\d{4}/.test(e.value))||vis('input#textbox').pop();
tb.focus(); tb.value=label; tb.dispatchEvent(new Event('input',{bubbles:true}));
tb.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true})); await sl(1000);
document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',keyCode:27,bubbles:true})); await sl(800);
// time
PK.querySelector('#time-picker').click(); await sl(1500);
const o=vis('tp-yt-paper-item[role=option]').find(e=>norm(e.textContent)==='12:00PM');
o.scrollIntoView({block:'center'}); await sl(300); o.click(); await sl(1200);
const summary=[...PK.querySelectorAll('#date-picker, #time-picker')].map(e=>e.innerText.replace(/\s+/g,' ').trim()).join(' / ');
const good = norm(summary)===norm(label+'/12:00 PM') && /GMT-0600/.test(PK.innerText);
let done=false;
if(good && GO){
  vis("button[aria-label='Schedule']")[0].click();
  for(let i=0;i<25;i++){await sl(1000); if(/Your post has been scheduled|Post scheduled/i.test(document.body.innerText)){done=true;break;}}
}
return `#${N} ${p.date} picker=[${summary}] good=${good} scheduled=${done}`;
