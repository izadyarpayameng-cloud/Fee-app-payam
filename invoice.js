(()=>{const G=id=>document.getElementById(id);let unlocked=false;const head={};
const box=document.createElement('div');
box.innerHTML=`<div class="btns"><button type="button" id="ib">🧾 صورتحساب</button></div><div class="panel cf" id="ip" hidden>
<label><input type="checkbox" id="iw"> صورتحساب با سربرگ (رمزدار)</label><label><input type="checkbox" id="io" checked> صورتحساب بدون سربرگ</label>
<div id="lock" hidden><label for="pw">رمز</label><input id="pw" type="password" autocomplete="off"><div class="btns"><button type="button" id="un">باز کردن</button></div></div>
<div id="mine" hidden><label for="f4">تصویر سربرگ A4</label><input id="f4" type="file" accept="image/*"><label for="f5">تصویر سربرگ A5</label><input id="f5" type="file" accept="image/*">
<label for="top">فاصله متن از بالای سربرگ</label><select id="top">${[18,20,22,24,28].map(v=>`<option value="${v}"${v==22?' selected':''}>${v.toLocaleString('fa-IR')}٪</option>`).join('')}</select></div>
<label for="who">متقاضی یا مرجع ارجاع</label><input id="who"><label for="no">شماره پرونده</label><input id="no">
<div class="btns"><button type="button" id="s5">خلاصه A5</button><button type="button" id="s4">با جزئیات A4</button></div><div id="msg" role="status"></div></div>`;
document.querySelector('footer').before(box);
const say=t=>G('msg').textContent=t,get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
function load(k){const d=get('head'+k);if(d){const i=new Image();i.src=d;head[k]=i}}
function mode(){const w=G('iw').checked;G('lock').hidden=!w||unlocked;G('mine').hidden=!w||!unlocked;say(w&&!unlocked?(get('pin')?'رمز را وارد کنید.':'بار اول: یک رمز تازه بسازید (حداقل ۴ حرف).'):'')}
G('ib').onclick=()=>G('ip').hidden=!G('ip').hidden;
G('iw').onchange=()=>{G('io').checked=!G('iw').checked;mode()};G('io').onchange=()=>{G('iw').checked=!G('io').checked;mode()};
G('un').onclick=async()=>{const v=G('pw').value;if(v.length<4)return say('رمز حداقل ۴ حرف است.');
const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))].join(',');
if(get('pin')&&get('pin')!==h)return say('رمز اشتباه است.');localStorage.setItem('pin',h);unlocked=window.unlocked=true;G('pw').value='';load(4);load(5);mode()};
for(const k of [4,5])G('f'+k).onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,1240/i.width);c.width=i.width*r;c.height=i.height*r;c.getContext('2d').drawImage(i,0,0,c.width,c.height);
try{localStorage.setItem('head'+k,c.toDataURL('image/jpeg',.85));load(k);say('سربرگ ذخیره شد.')}catch(x){say('حافظه کافی نیست. تصویر کوچک‌تر بدهید.')}URL.revokeObjectURL(i.src)};i.src=URL.createObjectURL(f)};
function number(){const p={};new Intl.DateTimeFormat('en-US-u-ca-persian',{year:'numeric',month:'2-digit'}).formatToParts(new Date()).forEach(q=>p[q.type]=q.value);
const key=JSON.stringify([p.year,window.INV,G('who').value,G('no').value]);let num=get('lastNum');
if(!num||get('lastKey')!==key){const old=get('lastNum')?.startsWith(p.year)?get('seq'):0,n=+(get('seq'+p.year)??old)+1;num=p.year+p.month.padStart(2,'0')+String(n).padStart(5,'0');localStorage.setItem('seq'+p.year,n);localStorage.setItem('lastNum',num);localStorage.setItem('lastKey',key)}
return num.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}
function draw(k,own,num){const W=k==4?1240:874,H=k==4?1754:1240,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
x.fillStyle='#fff';x.fillRect(0,0,W,H);if(own)x.drawImage(head[k],0,0,W,H);x.fillStyle='#111';x.strokeStyle='#666';x.direction='rtl';x.textBaseline='middle';
const m=W*.08,f=k==4?26:24,lh=f*1.9;let y=H*(own?+G('top').value/100:.07);
const put=(t,a,px,b,max)=>{x.font=`${b?'700':'400'} ${px}px Vazirmatn,Tahoma,sans-serif`;x.textAlign=a;x.fillText(t,a==='right'?W-m:a==='left'?m:W/2,y,max||W-2*m)};
const today=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
if(own){x.font=`${f}px Vazirmatn,Tahoma,sans-serif`;x.textAlign='center';x.fillText(today,W*.134,H*(k==4?.122:.117));x.fillText(num,W*.134,H*(k==4?.092:.088))}else{put('تاریخ: '+today,'left',f);y+=lh}put('صورتحساب حق‌الزحمه کارشناسی','center',f*1.4,1);y+=lh*1.4;
const v=window.INV;for(const t of [G('who').value&&'متقاضی / مرجع: '+G('who').value,G('no').value&&'شماره پرونده: '+G('no').value,'موضوع: '+v.title,'تعرفه سال: '+v.year])if(t){put(t,'right',f);y+=lh}
y+=lh*.4;const rows=k==4?v.rows:[['شرح','مبلغ (ریال)'],['دستمزد هر کارشناس',v.one],['مأموریت هر کارشناس',v.trip],['تعداد کارشناس',v.p],['جمع کل',v.all]];
const cols=k==4?[.3,.42,.28]:[.6,.4],rh=Math.min(lh,(H*(own?.82:.95)-y-lh*3.2)/rows.length),tf=Math.min(f*.9,rh*.58);
rows.forEach((r,i)=>{let right=W-m;r.forEach((t,j)=>{const w=(W-2*m)*cols[j];x.strokeRect(right-w,y-rh/2,w,rh);x.font=`${!i||i==rows.length-1?'700':'400'} ${tf}px Vazirmatn,Tahoma,sans-serif`;x.textAlign='center';x.fillText(t,right-w/2,y,w-12);right-=w});y+=rh});
y+=lh*.6;put('جمع کل: '+v.all+' ریال ('+v.toman+' تومان)','right',f,1);y+=lh*2;
put(own?'مهر و امضای کارشناس':'نام و امضای کارشناس:','right',f);
return c}
function pdf(c,k){const [pw,ph]=k==4?[595,842]:[420,595],jpg=atob(c.toDataURL('image/jpeg',.92).split(',')[1]),ct=`q ${pw} 0 0 ${ph} 0 0 cm /I Do Q`;
const obj=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>',`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pw} ${ph}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>`,
`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n${jpg}\nendstream`,`<</Length ${ct.length}>>\nstream\n${ct}\nendstream`];
let s='%PDF-1.4\n';const at=obj.map((o,i)=>{const p=s.length;s+=`${i+1} 0 obj\n${o}\nendobj\n`;return p});const xr=s.length;
s+=`xref\n0 6\n0000000000 65535 f \n${at.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
return new Blob([Uint8Array.from(s,ch=>ch.charCodeAt(0))],{type:'application/pdf'})}
function make(k){if(!window.INV)return say('اول عدد را وارد و محاسبه کنید.');const own=G('iw').checked;
if(own&&!unlocked)return say('اول رمز را وارد کنید.');if(own&&!head[k]?.complete)return say(`اول تصویر سربرگ A${k} را انتخاب کنید.`);
const num=own?number():'',name=`soorathesab-${own?num.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))+'-':''}A${k}.pdf`,file=new File([pdf(draw(k,own,num),k)],name,{type:'application/pdf'});
window.archive({id:own?name:name+Date.now(),name,own,blob:file,time:Date.now(),label:`${own?num:'بدون سربرگ'} | A${k} | ${new Intl.DateTimeFormat('fa-IR-u-ca-persian').format(new Date())} | ${window.INV.all} ریال`});window.saveFile(file);
say(own?'PDF ساخته شد. شماره: '+num:'PDF ساخته شد.')}
G('s5').onclick=()=>make(5);G('s4').onclick=()=>make(4)})();
;(()=>{const G=id=>document.getElementById(id);
const db=()=>new Promise((ok,no)=>{const q=indexedDB.open('inv',1);q.onupgradeneeded=()=>q.result.createObjectStore('f',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const run=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('f',mode),q=fn(t.objectStore('f'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
const box=document.createElement('div');
box.innerHTML='<div class="btns"><button type="button" id="ab">📁 بایگانی صورتحساب‌ها</button></div><div class="panel" id="ap" hidden></div>';
document.querySelector('footer').before(box);
window.saveFile=(file)=>{if(navigator.canShare?.({files:[file]}))navigator.share({files:[file]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click()}};
let urls=[];
async function list(){const p=G('ap');try{const all=(await run('readonly',s=>s.getAll())).filter(r=>!r.own||window.unlocked).sort((a,b)=>b.time-a.time);
urls.forEach(u=>URL.revokeObjectURL(u));urls=[];p.textContent=all.length?'':'فایلی نیست. صورتحساب‌های سربرگ‌دار بعد از ورود رمز دیده می‌شوند.';
for(const r of all){const d=document.createElement('div');d.className='doc';d.style.flexWrap='wrap';const t=document.createElement('span');t.textContent=r.label;
const u=URL.createObjectURL(r.blob);urls.push(u);const s=document.createElement('span');
s.innerHTML=`<a href="${u}" target="_blank">مطالعه</a> | <a href="#">ذخیره</a> | <a href="#">حذف</a>`;const[,save,del]=s.children;
save.onclick=e=>{e.preventDefault();window.saveFile(new File([r.blob],r.name,{type:'application/pdf'}))};
del.onclick=async e=>{e.preventDefault();if(confirm('این فایل حذف شود؟')){await run('readwrite',o=>o.delete(r.id));list()}};d.append(t,s);p.append(d)}}
catch(e){p.textContent='حافظه برنامه در دسترس نیست. فایل را در Files ذخیره کنید.'}}
window.archive=async(rec)=>{try{navigator.storage?.persist?.();await run('readwrite',s=>s.put(rec));list()}catch(e){G('msg').textContent='در بایگانی ذخیره نشد. فایل را در Files ذخیره کنید.'}};
G('ab').onclick=()=>{G('ap').hidden=!G('ap').hidden;list()}})();
