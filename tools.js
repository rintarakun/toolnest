const $=(s,e=document)=>e.querySelector(s),CL=[];
function btn(l,f,c){const b=document.createElement('button');b.textContent=l;b.className=c||'btn';b.onclick=f;return b}
function toast(m,err){const d=document.createElement('div');d.className='toast'+(err?' err':'');d.textContent=m;$('#ts').append(d);setTimeout(()=>d.remove(),2600)}
async function copy(s){if(!s)return toast(t('bad'),1);try{await navigator.clipboard.writeText(s);toast(t('copied'))}catch{toast(t('bad'),1)}}
function save(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
const dl=(s,n)=>s?save(new Blob([s],{type:'text/plain'}),n):toast(t('bad'),1);
const kb=n=>(n/1024).toFixed(1)+' KB',pad=n=>String(n).padStart(2,'0');
function h2r(h){h=h.replace('#','');if(h.length==3)h=[...h].map(c=>c+c).join('');if(!/^[0-9a-f]{6}$/i.test(h))throw Error(t('bad'));return[0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function hsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=M==r?((g-b)/d)%6:M==g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}return[Math.round(h),Math.round(s*100),Math.round(l*100)]}
const hx=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return'#'+[f(0),f(8),f(4)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const cstr=h=>{const r=h2r(h),[a,b,c]=hsl(r);return`HEX: ${h.toUpperCase()}\nRGB: rgb(${r.join(', ')})\nHSL: hsl(${a}, ${b}%, ${c}%)`};

function io(el,acts,live){
el.innerHTML=`<div class="grid2"><textarea id="i" placeholder="${t('in')}"></textarea><textarea id="o" readonly placeholder="${t('out')}"></textarea></div><div class="row" id="b"></div>`;
const i=$('#i',el),o=$('#o',el),b=$('#b',el);
const run=f=>{try{o.value=f(i.value)}catch(e){o.value='';toast(e.message||t('bad'),1)}};
acts.forEach(([l,f])=>b.append(btn(l,()=>{if(!i.value.trim())return toast(t('bad'),1);run(f)})));
b.append(btn(t('copy'),()=>copy(o.value),'btn ghost'),btn(t('dl'),()=>dl(o.value,'toolnest.txt'),'btn ghost'),btn(t('clear'),()=>{i.value=o.value=''},'btn ghost'));
if(live)i.oninput=()=>run(live);
}
const stats=s=>{const w=s.trim()?s.trim().split(/\s+/).length:0;return`${t('words')}: ${w}\n${t('chars')}: ${s.length}\n${t('sents')}: ${(s.match(/[^.!?]+[.!?]*/g)||[]).filter(x=>x.trim()).length}\n${t('paras')}: ${s.split(/\n\s*\n/).filter(x=>x.trim()).length}`};
const b64e=s=>btoa(Array.from(new TextEncoder().encode(s),c=>String.fromCharCode(c)).join(''));
const b64d=s=>{try{return new TextDecoder().decode(Uint8Array.from(atob(s.trim()),c=>c.charCodeAt(0)))}catch{throw Error(t('bad'))}};

function img(el,m){
const q=m=='c'||m=='v',rs=m=='r';
el.innerHTML=`<input type="file" id="f" accept="image/*"><div class="row">${m!='p'?'<select id="fm"><option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option><option value="image/png">PNG</option></select>':''}${q?`<label>${t('quality')} <input type="range" id="q" min="10" max="100" value="75"></label>`:''}${rs?`<label>${t('width')} <input type="number" id="w" min="1" max="10000"></label><label>${t('height')} <input type="number" id="h" min="1" max="10000"></label>`:''}</div><div class="row" id="b"></div><p id="inf"></p><img id="pv" alt="">`;
let im=null,out=null,u1=null,u2=null;
const f=$('#f',el),inf=$('#inf',el),pv=$('#pv',el),w=$('#w',el),h=$('#h',el),fm=$('#fm',el),qq=$('#q',el);
CL.push(()=>{u1&&URL.revokeObjectURL(u1);u2&&URL.revokeObjectURL(u2)});
f.onchange=()=>{const file=f.files[0];if(!file)return;if(!file.type.startsWith('image/'))return toast(t('bad'),1);
u1&&URL.revokeObjectURL(u1);u1=URL.createObjectURL(file);const i=new Image();
i.onload=()=>{im=i;i.sz=file.size;if(w){w.value=i.naturalWidth;h.value=i.naturalHeight}pv.src=u1;out=null;inf.textContent=`${i.naturalWidth}×${i.naturalHeight} · ${kb(file.size)}`};
i.onerror=()=>toast(t('bad'),1);i.src=u1};
if(rs){w.oninput=()=>{if(im)h.value=Math.round(w.value*im.naturalHeight/im.naturalWidth)};h.oninput=()=>{if(im)w.value=Math.round(h.value*im.naturalWidth/im.naturalHeight)}}
if(m=='p')return;
const go=()=>{if(!im)return toast(t('noimg'),1);const W=rs?+w.value:im.naturalWidth,H=rs?+h.value:im.naturalHeight;
if(!(W>0&&H>0&&W<=10000&&H<=10000))return toast(t('bad'),1);
const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),ty=fm.value;
if(ty=='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,W,H)}x.drawImage(im,0,0,W,H);inf.textContent='…';
c.toBlob(b=>{if(!b)return toast(t('bad'),1);if(b.type!=ty)toast('→ '+b.type.split('/')[1].toUpperCase());out=b;u2&&URL.revokeObjectURL(u2);u2=URL.createObjectURL(b);pv.src=u2;inf.textContent=`${W}×${H} · ${kb(im.sz)} → ${kb(b.size)}`},ty,qq?qq.value/100:undefined)};
$('#b',el).append(btn(t('apply'),go),btn(t('dl'),()=>out?save(out,'toolnest.'+out.type.split('/')[1].replace('jpeg','jpg')):toast(t('noimg'),1),'btn ghost'));
}
function cpick(el){
el.innerHTML='<input type="color" id="c" value="#7c5cff"><div id="sw" class="sw"></div><pre id="o"></pre><div class="row" id="b"></div>';
const c=$('#c',el),up=()=>{$('#sw',el).style.background=c.value;const s=cstr(c.value);$('#o',el).textContent=s;$('#b',el).replaceChildren(...s.split('\n').map(l=>btn(l.split(': ')[1],()=>copy(l.split(': ')[1]),'btn ghost')))};c.oninput=up;up();
}
function pal(el){
el.innerHTML=`<div class="row"><input type="color" id="c" value="#7c5cff"></div><div class="pal" id="p"></div><div class="row" id="b"></div>`;
const c=$('#c',el),up=()=>{const[a,s,l]=hsl(h2r(c.value));$('#p',el).replaceChildren(...[0,30,60,180,210].map(d=>{const x=hx((a+d)%360,Math.max(s,40),Math.min(Math.max(l,35),65)),e=btn(x.toUpperCase(),()=>copy(x),'sq');e.style.background=x;return e}))};
c.oninput=up;$('#b',el).append(btn(t('random'),()=>{c.value=hx(Math.random()*360|0,70,55);up()}));up();
}
function grad(el){
el.innerHTML=`<div class="row"><input type="color" id="a" value="#7c5cff"><input type="color" id="b2" value="#3b82f6"><input type="range" id="d" min="0" max="360" value="135"><span id="dv"></span></div><div class="sw" id="sw"></div><pre id="o"></pre><div class="row" id="b"></div>`;
const a=$('#a',el),b=$('#b2',el),d=$('#d',el),up=()=>{const s=`background: linear-gradient(${d.value}deg, ${a.value}, ${b.value});`;$('#sw',el).style.cssText=s;$('#o',el).textContent=s;$('#dv',el).textContent=d.value+'°'};
[a,b,d].forEach(x=>x.oninput=up);$('#b',el).append(btn(t('copy'),()=>copy($('#o',el).textContent)),btn(t('dl'),()=>dl($('#o',el).textContent,'gradient.css'),'btn ghost'));up();
}
function pomo(el){
let m=0,len=[25,5],left=1500,iv=null,end=0;
el.innerHTML='<div class="pill" id="md"></div><div class="big" id="d"></div><div class="row" id="b"></div>';
const d=$('#d',el),show=()=>{d.textContent=`${pad(left/60|0)}:${pad(left%60)}`;$('#md',el).textContent=t(m?'brk':'focus')},st=()=>{clearInterval(iv);iv=null};
CL.push(st);
$('#b',el).append(btn(t('start'),()=>{if(iv)return;end=Date.now()+left*1000;iv=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));show();if(!left){st();toast(t('done'));m=1-m;left=len[m]*60;show()}},250)}),btn(t('stop'),st,'btn ghost'),btn(t('reset'),()=>{st();m=0;left=1500;show()},'btn ghost'));show();
}
function sw(el){
el.innerHTML='<div class="big" id="d">00:00.00</div><div class="row" id="b"></div>';
let s=0,acc=0,iv=null;const d=$('#d',el),f=ms=>`${pad(ms/60000|0)}:${pad(ms/1000%60|0)}.${pad(ms/10%100|0)}`,tick=()=>d.textContent=f(acc+performance.now()-s),stop=()=>{if(iv){acc+=performance.now()-s;clearInterval(iv);iv=null}};
CL.push(()=>clearInterval(iv));
$('#b',el).append(btn(t('start'),()=>{if(!iv){s=performance.now();iv=setInterval(tick,30)}}),btn(t('stop'),stop,'btn ghost'),btn(t('reset'),()=>{stop();acc=0;d.textContent=f(0)},'btn ghost'));
}
function unit(el){
const U={length:{m:1,km:1000,cm:.01,mm:.001,mi:1609.344,ft:.3048,in:.0254},mass:{kg:1,g:.001,mg:1e-6,lb:.45359237,oz:.028349523}};
el.innerHTML='<div class="row"><select id="k"></select></div><div class="row"><input type="number" id="v" value="1" step="any"><select id="a"></select><span>→</span><select id="z"></select></div><pre id="o"></pre>';
const k=$('#k',el),v=$('#v',el),a=$('#a',el),z=$('#z',el),o=$('#o',el);
const opts=(s,l,i)=>{s.innerHTML=l.map((x,j)=>`<option${j==i?' selected':''}>${x}</option>`).join('')};
const calc=()=>{const n=parseFloat(v.value);if(isNaN(n))return o.textContent=t('bad');const u=U[k.value];o.textContent=`${n} ${a.value} = ${+(n*u[a.value]/u[z.value]).toPrecision(10)} ${z.value}`};
const fill=()=>{const l=Object.keys(U[k.value]);opts(a,l,0);opts(z,l,1);calc()};
k.innerHTML=Object.keys(U).map(x=>`<option value="${x}">${t(x)}</option>`).join('');
k.onchange=fill;[v,a,z].forEach(x=>x.oninput=calc);fill();
}
// id, category, icon, names[en,uz,ru], render, popular
const TL=[
['imgc','image','minimize-2',["Image Compressor","Rasmni siqish","Сжатие изображений"],e=>img(e,'c'),1],
['imgr','image','maximize',["Image Resizer","Rasm o'lchamini o'zgartirish","Изменение размера"],e=>img(e,'r')],
['imgv','image','refresh-cw',["Image Converter","Rasm konverteri","Конвертер изображений"],e=>img(e,'v')],
['imgp','image','image',["Image Preview","Rasmni ko'rish","Просмотр изображения"],e=>img(e,'p')],
['words','text','file-text',["Word Counter","So'z hisoblagich","Счётчик слов"],e=>io(e,[],stats),1],
['case','text','case-sensitive',["Case Converter","Registr o'zgartirgich","Смена регистра"],e=>io(e,[['UPPER',s=>s.toUpperCase()],['lower',s=>s.toLowerCase()],['Title Case',s=>s.toLowerCase().replace(/(^|\s)\S/g,x=>x.toUpperCase())]])],
['clean','text','eraser',["Text Cleaner","Matn tozalagich","Очистка текста"],e=>io(e,[[t('apply'),s=>s.split('\n').map(x=>x.replace(/[ \t]+/g,' ').trim()).filter(Boolean).join('\n')]])],
['dedup','text','layers',["Duplicate Remover","Takrorlarni o'chirish","Удаление дублей"],e=>io(e,[[t('apply'),s=>[...new Set(s.split('\n'))].join('\n')]])],
['rev','text','arrow-left-right',["Text Reverser","Matnni teskarilash","Реверс текста"],e=>io(e,[[t('apply'),s=>[...s].reverse().join('')]])],
['jfmt','dev','braces',["JSON Formatter","JSON formatlash","Форматирование JSON"],e=>io(e,[[t('fmt'),s=>JSON.stringify(JSON.parse(s),null,2)],[t('min'),s=>JSON.stringify(JSON.parse(s))]]),1],
['jval','dev','check-circle',["JSON Validator","JSON tekshirgich","Валидатор JSON"],e=>io(e,[[t('apply'),s=>{try{JSON.parse(s);return'✓ '+t('valid')}catch(x){return'✗ '+x.message}}]])],
['b64','dev','binary',["Base64 Encoder / Decoder","Base64 kodlash","Base64 кодирование"],e=>io(e,[[t('enc'),b64e],[t('dec'),b64d]]),1],
['url','dev','link',["URL Encoder / Decoder","URL kodlash","Кодирование URL"],e=>io(e,[[t('enc'),encodeURIComponent],[t('dec'),s=>{try{return decodeURIComponent(s)}catch{throw Error(t('bad'))}}]])],
['hex','design','hash',["HEX to RGB","HEX → RGB","HEX → RGB"],e=>io(e,[],s=>s.trim()?cstr(s.trim().startsWith('#')?s.trim():'#'+s.trim()):'')],
['cpick','design','pipette',["Color Picker","Rang tanlash","Выбор цвета"],cpick,1],
['grad','design','blend',["Gradient Generator","Gradient generatori","Генератор градиентов"],grad],
['pal','design','palette',["Palette Generator","Palitra generatori","Генератор палитр"],pal],
['pomo','prod','timer',["Pomodoro Timer","Pomodoro taymeri","Таймер Помодоро"],pomo,1],
['sw','prod','watch',["Stopwatch","Sekundomer","Секундомер"],sw],
['unit','prod','ruler',["Unit Converter","Birlik konverteri","Конвертер единиц"],unit]
];
