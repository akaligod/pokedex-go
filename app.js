const $=i=>document.getElementById(i),m=$('m'),d=$('d');
const PV='https://raw.githubusercontent.com/pvpoke/pvpoke/master/src/data/',SD='https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=(k,v)=>{try{return JSON.parse(localStorage.getItem('go-'+k))??v}catch(e){return v}},keep=(k,v)=>{try{localStorage.setItem('go-'+k,JSON.stringify(v))}catch(e){}};
const cache={},get=u=>cache[u]??=fetch(u).then(r=>{if(!r.ok)throw r.status;return r.json()}).catch(e=>{delete cache[u];throw e});
const C={normal:'#9fa19f',fire:'#e62829',water:'#2980ef',electric:'#e0a800',grass:'#3fa129',ice:'#2fbfd0',fighting:'#ff8000',poison:'#9141cb',ground:'#915121',flying:'#5f97d0',psychic:'#ef4179',bug:'#91a119',rock:'#afa981',ghost:'#704170',dragon:'#5060e1',dark:'#624d4e',steel:'#60a1b8',fairy:'#ef70ef'};
/* attacking type: [strong against, weak against, barely affects] */
const X={normal:['','rock steel','ghost'],fire:['grass ice bug steel','fire water rock dragon',''],water:['fire ground rock','water grass dragon',''],electric:['water flying','electric grass dragon','ground'],grass:['water ground rock','fire grass poison flying bug dragon steel',''],ice:['grass ground flying dragon','fire water ice steel',''],fighting:['normal ice rock dark steel','poison flying psychic bug fairy','ghost'],poison:['grass fairy','poison ground rock ghost','steel'],ground:['fire electric poison rock steel','grass bug','flying'],flying:['grass fighting bug','electric rock steel',''],psychic:['fighting poison','psychic steel','dark'],bug:['grass psychic dark','fire fighting poison flying ghost steel fairy',''],rock:['fire ice flying bug','fighting ground steel',''],ghost:['psychic ghost','dark','normal'],dragon:['dragon','steel','fairy'],dark:['psychic ghost','fighting dark fairy',''],steel:['ice rock fairy','fire water electric steel',''],fairy:['fighting dragon dark','fire poison steel','']};
const mult=(a,ts)=>ts.reduce((r,t)=>{const[s,w,n]=X[a];return r*(s.split(' ').includes(t)?1.6:w.split(' ').includes(t)?.625:n.split(' ').includes(t)?.390625:1)},1);
const chip=t=>`<span class="t" style="background:${C[t]||'#555'}">${esc(t)}</span>`;
const art=p=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.dex}.png`;
const CPM={20:.5974,25:.667934,40:.7903,50:.8403};
const cp=(p,l,a=15,b=15,c=15)=>Math.max(10,Math.floor((p.baseStats.atk+a)*Math.sqrt((p.baseStats.def+b)*(p.baseStats.hp+c))*CPM[l]**2/10));
let P=[],M={},tab='dex',limit=60,sub='',unrel=false;const mine=load('mine',{});
const types=p=>p.types.filter(t=>t!=='none');
const card=(p,extra='')=>`<button class="c" data-id="${p.speciesId}"><img alt="" loading="lazy" src="${art(p)}"><b>${esc(p.speciesName)}</b><br>${types(p).map(chip).join('')}<br><small>${extra||'Max CP '+cp(p,50)}</small></button>`;
/* best raid moveset of a species against given defending types */
function attack(p,def,only){let best={s:0};for(const f of p.fastMoves||[])for(const c of p.chargedMoves||[]){const a=M[f],b=M[c];if(!a||!b||(only&&(a.type!==only||b.type!==only)))continue;
const v=x=>x.power*(types(p).includes(x.type)?1.2:1)*(def?mult(x.type,def):1),n=b.energy/Math.max(1,a.energyGain),dps=(v(a)*n+v(b))/(n*a.cooldown/1000+2),s=dps*(p.baseStats.atk+15)*Math.pow((p.baseStats.def+15)*(p.baseStats.hp+15),.25);if(s>best.s)best={s,a,b}}return best}
const best=(def,only,n=12)=>P.filter(p=>(unrel||p.released!==false)&&!/_shadow$|_xs$/.test(p.speciesId)).map(p=>({p,...attack(p,def,only)})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,n);
const counters=list=>`<div class="grid">${list.map((x,i)=>card(x.p,`#${i+1} ${esc(x.a.name)} + ${esc(x.b.name)}`)).join('')}</div>`;
const tabs={dex:'Pokédex',raids:'Raids',pvp:'PvP',tiers:'Tiers',events:'Events',more:'More'};
const pick=(list,cur)=>`<div class="row">${list.map(([k,n])=>`<button data-sub="${k}" class="${k===cur?'on':''}">${n}</button>`).join('')}</div>`;
const rows=(a,f)=>`<div class="grid">${a.map(f).join('')}</div>`,pic=x=>x?`<img alt="" src="${esc(x)}">`:'';
const find=n=>P.find(p=>p.speciesName.toLowerCase()===n.toLowerCase());
let turn=0;
async function draw(){const t=++turn,q=$('q').value.trim().toLowerCase(),set=h=>{if(t===turn)m.innerHTML=h};
$('nav').innerHTML=Object.entries(tabs).map(([k,n])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${n}</button>`).join('');
try{if(tab==='dex'){const f=sub||'all',l=P.filter(p=>!/_shadow$/.test(p.speciesId)&&(unrel||p.released!==false)&&(!q||p.speciesName.toLowerCase().includes(q)||String(p.dex)===q)&&(f==='all'||(f==='missing'?!mine[p.speciesId]?.caught:mine[p.speciesId]?.[f])));
const n=k=>Object.values(mine).filter(v=>v[k]).length;
set(pick([['all','All'],['missing','Missing'],['caught','Caught'],['shiny','Shiny'],['hundo','Hundo']],f)+`<p>${n('caught')} caught · ${n('shiny')} shiny · ${n('hundo')} hundo · <label class="k"><input type="checkbox" id="un"${unrel?' checked':''}>Unreleased</label></p>`+rows(l.slice(0,limit),p=>card(p))+(l.length>limit?'<div class="row"><button data-more="1">Show more</button></div>':''))}
else if(tab==='pvp'){const k=sub||'1500';set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+'<p>Loading…</p>');const r=await get(PV+`rankings/all/overall/rankings-${k}.json`);
set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+rows(r.map((x,i)=>({x,i,p:P.find(p=>p.speciesId===x.speciesId)})).filter(o=>o.p&&(!q||o.x.speciesName.toLowerCase().includes(q))).slice(0,60),o=>card(o.p,`#${o.i+1} · ${o.x.score}<br>${o.x.moveset.map(v=>esc(M[v]?.name||v)).join(', ')}`)))}
else if(tab==='tiers'){const k=sub||'dragon';set(`<h2>Raid attackers by type</h2>${pick(Object.keys(X).map(x=>[x,x[0].toUpperCase()+x.slice(1)]),k)}<label class="k"><input type="checkbox" id="un"${unrel?' checked':''}>Include unreleased</label><p><small>Estimated from stats and moves at equal level.</small></p>`+counters(best(null,k,24)))}
else if(tab==='raids'){set('Loading…');const r=await get(SD+'raids.min.json');set([...new Set(r.map(x=>x.tier))].map(tr=>`<h2>${esc(tr)}</h2>`+rows(r.filter(x=>x.tier===tr),x=>`<button class="c" data-boss="${esc(x.types.map(y=>y.name).join(' '))}" data-name="${esc(x.name)}">${pic(x.image)}<b>${esc(x.name)}</b><br>${x.types.map(y=>chip(y.name)).join('')}<br><small>100%: ${x.combatPower?.normal?.max??'?'} / ${x.combatPower?.boosted?.max??'?'}${x.canBeShiny?' · ✨':''}</small></button>`)).join(''))}
else if(tab==='events'){set('Loading…');const r=await get(SD+'events.min.json'),now=Date.now(),day=s=>s?new Date(s).toLocaleString([],{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):'?';
const l=r.filter(e=>!e.end||new Date(e.end)>now).sort((a,b)=>new Date(a.start)-new Date(b.start)),part=(n,a)=>a.length?`<h2>${n}</h2>`+a.map(e=>`<div class="box"><b>${esc(e.name)}</b><br><small>${esc(e.heading)} · ${day(e.start)} to ${day(e.end)}</small></div>`).join(''):'';
set(part('Happening now',l.filter(e=>new Date(e.start)<=now))+part('Coming up',l.filter(e=>new Date(e.start)>now))||'No current events in the saved data.')}
else{const k=sub||'research',head=pick([['research','Research'],['eggs','Eggs'],['rocket','Rocket'],['backup','Backup']],k);set(head+'Loading…');
if(k==='backup')return set(head+'<p>Your checklist stays on this device.</p><div class="row"><button data-exp="1">Back up</button><button data-imp="1">Restore</button></div>');
if(k==='research'){const r=await get(SD+'research.min.json');set(head+r.map(x=>`<div class="box"><b>${esc(x.text)}</b><div class="row">${(x.rewards||[]).map(w=>`<span class="c">${pic(w.image)}${esc(w.name)}${w.canBeShiny?' ✨':''}</span>`).join('')}</div></div>`).join(''))}
else if(k==='eggs'){const r=await get(SD+'eggs.min.json');set(head+[...new Set(r.map(x=>x.eggType))].map(e=>`<h2>${esc(e)}</h2>`+rows(r.filter(x=>x.eggType===e),x=>`<div class="c">${pic(x.image)}<b>${esc(x.name)}</b>${x.canBeShiny?' ✨':''}</div>`)).join(''))}
else{const r=await get('https://pokelitee.github.io/leak-duck/rocket_lineups.json');const tree=v=>Array.isArray(v)?v.map(tree).join(''):v&&typeof v==='object'?v.name?`<div class="box"><b>${esc(v.name)}</b>${Object.entries(v).filter(([,y])=>y&&typeof y==='object').map(([,y])=>tree(y)).join('')}</div>`:Object.entries(v).map(([a,y])=>typeof y==='object'?`<h3>${esc(a.replace(/_/g,' '))}</h3>${tree(y)}`:'').join(''):typeof v==='string'&&!/^http/.test(v)?`<span class="t" style="background:#333">${esc(v)}</span>`:'';set(head+tree(r))}}}
catch(e){set('Couldn’t load this data. Check your connection and try again.')}}
function openCard(p){const own=mine[p.speciesId]||{},ts=types(p),eff=f=>Object.keys(X).map(a=>[a,mult(a,ts)]).filter(([,v])=>f(v)).map(([a])=>chip(a)).join('')||'None',mv=l=>(l||[]).map(i=>M[i]?`${chip(M[i].type)} ${esc(M[i].name)}`:esc(i)).join('<br>'),opt=[...Array(16).keys()].reverse().map(i=>`<option>${i}</option>`).join('');
d.innerHTML=`<div class="row"><button data-close="1">Close</button></div><div class="c"><img alt="" src="${art(p)}"><h2>#${p.dex} ${esc(p.speciesName)}</h2>${ts.map(chip).join('')}</div>
<div class="box">${['caught','shiny','hundo','shadow'].map(k=>`<label class="k"><input type="checkbox" data-own="${k}"${own[k]?' checked':''}>${k[0].toUpperCase()+k.slice(1)}</label>`).join('')}</div>
<div class="box">Attack ${p.baseStats.atk} · Defense ${p.baseStats.def} · Stamina ${p.baseStats.hp}<br><b>100% CP:</b> research ${cp(p,20)} · weather ${cp(p,25)} · L40 ${cp(p,40)} · L50 ${cp(p,50)}</div>
<div class="box"><b>Weak to</b><br>${eff(v=>v>1)}<br><b>Resists</b><br>${eff(v=>v<1)}</div>
<div class="box"><b>Fast moves</b><br>${mv(p.fastMoves)}<br><b>Charged moves</b><br>${mv(p.chargedMoves)}</div>
<div class="box"><b>CP and IV calculator</b><div class="row"><select id="lv">${[20,25,40,50].map(l=>`<option value="${l}">Level ${l}</option>`)}</select><select id="ia">${opt}</select><select id="ib">${opt}</select><select id="ic">${opt}</select></div><small>Level, attack, defense, stamina</small><p id="out"></p></div>
<h3>Best raid counters</h3>${counters(best(ts,null,6))}`;
const calc=()=>{$('out').textContent=`CP ${cp(p,$('lv').value,+$('ia').value,+$('ib').value,+$('ic').value)} · IV ${Math.round((+$('ia').value+ +$('ib').value+ +$('ic').value)/45*100)}%`};calc();
d.onchange=e=>{const k=e.target.dataset.own;if(!k)return calc();const o=mine[p.speciesId]||={};e.target.checked?o[k]=1:delete o[k];keep('mine',mine)};if(!d.open)d.showModal();d.scrollTop=0}
function boss(name,ts){const t=ts.toLowerCase().split(' ');d.onchange=null;d.innerHTML=`<div class="row"><button data-close="1">Close</button></div><h2>Counters for ${esc(name)}</h2>${t.map(chip).join('')}<p><small>Estimate from stats and moves.</small></p>${counters(best(t,null,12))}`;d.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
if(s.tab){tab=s.tab;sub='';limit=60;draw()}else if(s.sub){sub=s.sub;draw()}else if(s.more){limit+=60;draw()}else if(s.id)openCard(P.find(p=>p.speciesId===s.id));else if(s.boss!==undefined)boss(s.name,s.boss);else if(s.close)d.close();
else if(s.exp){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(mine)]));a.download='pokedex-go-backup.json';a.click()}
else if(s.imp){const i=document.createElement('input');i.type='file';i.onchange=async()=>{try{const v=JSON.parse(await i.files[0].text());if(!v||typeof v!=='object'||Array.isArray(v))throw 0;if(confirm('Replace your checklist with this backup?')){keep('mine',v);location.reload()}}catch(x){alert('That is not a backup file.')}};i.click()}});
document.addEventListener('change',e=>{if(e.target.id==='un'){unrel=e.target.checked;draw()}});
$('q').oninput=()=>{limit=60;if(tab!=='pvp')tab='dex';draw()};
get(PV+'gamemaster.json').then(g=>{P=g.pokemon.sort((a,b)=>a.dex-b.dex);g.moves.forEach(x=>M[x.moveId]=x);draw()}).catch(()=>m.textContent='Couldn’t load the game data. Connect to the internet and reload.');
