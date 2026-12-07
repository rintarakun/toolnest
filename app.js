let fav=ls.get('fav',[]),rec=ls.get('rec',[]),cat='all',Q='';
const V=$('#v'),tn=x=>x[3][L],icons=()=>window.lucide&&lucide.createIcons();
function tf(id){fav=fav.includes(id)?fav.filter(i=>i!=id):[id,...fav];ls.set('fav',fav);route()}
function card(x){const a=document.createElement('a');a.className='card';a.href='#/'+x[0];a.innerHTML='<i data-lucide="'+x[2]+'"></i><span></span>';$('span',a).textContent=tn(x);
const s=btn('',e=>{e.preventDefault();e.stopPropagation();tf(x[0])},'star'+(fav.includes(x[0])?' on':''));s.innerHTML='<i data-lucide="star"></i>';s.setAttribute('aria-label','Favorite');a.append(s);return a}
function sec(title,list){if(!list.length)return;const s=document.createElement('section');s.innerHTML='<h2></h2><div class="grid"></div>';$('h2',s).textContent=title;$('.grid',s).append(...list.map(card));V.append(s)}
function home(){
const q=Q.toLowerCase(),byId=l=>l.map(i=>TL.find(x=>x[0]==i)).filter(Boolean);
document.title='TOOLNEST — '+t('all');
if(!q)V.innerHTML=`<div class="hero"><h1>${t('hero')}</h1><p>${t('sub')}</p></div>`;
if(!q&&cat=='all'){sec(t('favs'),byId(fav));sec(t('recent'),byId(rec));sec(t('popular'),TL.filter(x=>x[5]))}
const all=TL.filter(x=>(!q||x[3].some(n=>n.toLowerCase().includes(q)))&&(cat=='all'||x[1]==cat));
sec(t('all'),all);
if(!all.length){const d=document.createElement('div');d.className='empty';d.textContent=t('none');V.append(d)}
}
function tool(x){
document.title=tn(x)+' — TOOLNEST';
const s=document.createElement('section');s.innerHTML=`<a href="#/" class="back">← ${t('back')}</a><h1></h1><div class="panel" id="p"></div>`;$('h1',s).textContent=tn(x);V.append(s);
try{x[4]($('#p',s))}catch(e){toast(e.message,1)}
rec=[x[0],...rec.filter(i=>i!=x[0])].slice(0,6);ls.set('rec',rec);
}
function nav(){
const on=!location.hash.slice(2);
$('#nav').replaceChildren(...['all',...Object.keys(C)].map(k=>{const b=btn(k=='all'?t('all'):C[k][L],()=>{cat=k;Q='';$('#q').value='';location.hash='#/';route();document.body.classList.remove('open')},'navb'+(k==cat&&on?' on':''));const i=document.createElement('i');i.dataset.lucide=k=='all'?'layout-grid':C[k][3];b.prepend(i);return b}));
}
function route(){
CL.splice(0).forEach(f=>f());
document.documentElement.lang=['en','uz','ru'][L];
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
$('#q').placeholder=t('search');
V.replaceChildren();
const x=TL.find(y=>y[0]==location.hash.slice(2));
x?tool(x):home();nav();icons();
}
addEventListener('hashchange',()=>{document.body.classList.remove('open');route()});
$('#q').oninput=e=>{Q=e.target.value.trim();location.hash.length>2?location.hash='#/':route()};
$('#lg').value=L;$('#lg').onchange=e=>{L=+e.target.value;ls.set('lang',L);route()};
$('#mb').onclick=()=>document.body.classList.toggle('open');
addEventListener('keydown',e=>{const ty=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
if(e.key=='/'&&!ty){e.preventDefault();$('#q').focus()}else if(e.key=='Escape'){document.activeElement.blur();document.body.classList.remove('open');if(location.hash.length>2)location.hash='#/'}});
route();
