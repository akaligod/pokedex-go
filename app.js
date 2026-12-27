const $=i=>document.getElementById(i),m=$('m'),d=$('d');
const PV='https://raw.githubusercontent.com/pvpoke/pvpoke/master/src/data/',SD='https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/';
const esc=s=>String(s??'').replace(/<\/?[a-z][^>]*>/gi,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=(k,v)=>{try{return JSON.parse(localStorage.getItem('go-'+k))??v}catch(e){return v}},keep=(k,v)=>{try{localStorage.setItem('go-'+k,JSON.stringify(v))}catch(e){}};
const cache={},get=u=>cache[u]??=fetch(u).then(r=>{if(!r.ok)throw r.status;return r.json()}).catch(e=>{delete cache[u];throw e});
const C={normal:'#a8a878',fire:'#ff6a2b',water:'#3d9bff',electric:'#ffd21f',grass:'#53c94b',ice:'#7fe3ee',fighting:'#d0402f',poison:'#b04fc0',ground:'#d9a84e',flying:'#96a8ff',psychic:'#ff4f8b',bug:'#a6c417',rock:'#b8a040',ghost:'#7b62b8',dragon:'#6f45ff',dark:'#7a6155',steel:'#a8bccf',fairy:'#ff99d6'};
/* attacking type: [strong against, weak against, barely affects] */
const X={normal:['','rock steel','ghost'],fire:['grass ice bug steel','fire water rock dragon',''],water:['fire ground rock','water grass dragon',''],electric:['water flying','electric grass dragon','ground'],grass:['water ground rock','fire grass poison flying bug dragon steel',''],ice:['grass ground flying dragon','fire water ice steel',''],fighting:['normal ice rock dark steel','poison flying psychic bug fairy','ghost'],poison:['grass fairy','poison ground rock ghost','steel'],ground:['fire electric poison rock steel','grass bug','flying'],flying:['grass fighting bug','electric rock steel',''],psychic:['fighting poison','psychic steel','dark'],bug:['grass psychic dark','fire fighting poison flying ghost steel fairy',''],rock:['fire ice flying bug','fighting ground steel',''],ghost:['psychic ghost','dark','normal'],dragon:['dragon','steel','fairy'],dark:['psychic ghost','fighting dark fairy',''],steel:['ice rock fairy','fire water electric steel',''],fairy:['fighting dragon dark','fire poison steel','']};
const mult=(a,ts)=>ts.reduce((r,t)=>{const[s,w,n]=X[a];return r*(s.split(' ').includes(t)?1.6:w.split(' ').includes(t)?.625:n.split(' ').includes(t)?.390625:1)},1);
const icon=t=>C[t]?`<img class="ti" alt="" src="https://raw.githubusercontent.com/akaligod/Pokedex/main/types/Pokemon_Type_Icon_${t[0].toUpperCase()+t.slice(1)}.png">`:'';
const chip=t=>{t=String(t).toLowerCase();return`<span class="t" style="--t:${C[t]||'#8995a3'}">${icon(t)}${esc(t)}</span>`};
const shine='<i class="sh" title="Can be shiny">✨</i>';
const tint=ts=>{const c=ts.map(t=>C[String(t).toLowerCase()]).filter(Boolean);return c.length?`style="--c:${c[0]};--d:${c[c.length-1]}"`:''};
const PARADOX=[984,985,986,987,988,989,990,991,992,993,994,995,1005,1006,1009,1010,1020,1021,1022,1023];
const holo=p=>{const g=p.tags||[];return g.includes('mythical')?'holo myth':g.includes('legendary')?'holo leg':g.includes('ultrabeast')?'holo ultra':PARADOX.includes(p.dex)?'holo para':PSEUDO.includes(p.dex)?'holo pseudo':''};
/* same framed, scrolling card as Pokédex Ultra */
const show=(el,html,p)=>{const c=p?types(p).map(t=>C[t]):[];el.className=p?holo(p):'';el.style.setProperty('--c',c[0]||'#b98a24');el.style.setProperty('--d',c[c.length-1]||'#b98a24');el.innerHTML=`<div class="card">${html}</div>`;if(!el.open)el.showModal();el.firstChild.scrollTop=0};
let F={};
const art=p=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${F[p.speciesId.replace(/_shadow$/,'').replace(/_/g,'-').replace(/-(alol|galari|hisui|palde)an/,(x,a)=>'-'+{alol:'alola',galari:'galar',hisui:'hisui',palde:'paldea'}[a])]||p.dex}.png`;
const PSEUDO=[149,248,373,376,445,635,706,784,887,998];
const aura=p=>{if(!p)return'';const g=p.tags||[],k=/_shadow$/.test(p.speciesId)?'shadow':['mythical','legendary','ultrabeast','mega'].find(x=>g.includes(x))||(PSEUDO.includes(p.dex)&&'pseudo');return k?'a a-'+k:''};
const lookup=n=>{n=String(n).toLowerCase().replace(/^shadow /,'').replace(/^(alolan|galarian|hisuian|paldean) (.+)$/,'$2 ($1)');return P.find(p=>p.speciesName.toLowerCase()===n)};
const weak=ts=>ts.length?Object.keys(X).filter(a=>mult(a,ts)>1).map(chip).join(''):'';
/* one picture tile for any Pokémon named in live data */
const tile=(x,note='')=>{const p=lookup(x.name),ts=x.types?.map(t=>t.name||t)||(p?types(p):[]),tag=p?'button':'div';return`<${tag} class="c ${aura(p)}" ${tint(ts)}${p?` data-id="${p.speciesId}"`:''}>${pic(x.image||(p&&art(p)))}<b>${esc(x.name)}</b>${x.canBeShiny?shine:''}<br>${ts.map(chip).join('')}${ts.length?`<span class="w">Weak to<br>${weak(ts)}</span>`:''}${note?`<small>${note}</small>`:''}</${tag}>`};

const CPM={20:.5974,25:.667934,40:.7903,50:.8403};
const cp=(p,l,a=15,b=15,c=15)=>Math.max(10,Math.floor((p.baseStats.atk+a)*Math.sqrt((p.baseStats.def+b)*(p.baseStats.hp+c))*CPM[l]**2/10));
let P=[],M={},tab='dex',limit=60,sub='',unrel=false;const mine=load('mine',{});
const types=p=>p.types.filter(t=>t!=='none');
const card=(p,extra='')=>`<button class="c ${aura(p)}" ${tint(types(p))} data-id="${p.speciesId}"><img alt="" crossorigin="anonymous" loading="lazy" src="${art(p)}"><b>${esc(p.speciesName)}</b><br>${types(p).map(chip).join('')}<br><small>${extra||'Max CP '+cp(p,50)}</small></button>`;
/* best raid moveset of a species against given defending types */
function attack(p,def,only){let best={s:0};for(const f of p.fastMoves||[])for(const c of p.chargedMoves||[]){const a=M[f],b=M[c];if(!a||!b||(only&&(a.type!==only||b.type!==only)))continue;
const v=x=>x.power*(types(p).includes(x.type)?1.2:1)*(def?mult(x.type,def):1),n=b.energy/Math.max(1,a.energyGain),dps=(v(a)*n+v(b))/(n*a.cooldown/1000+2),s=dps*(p.baseStats.atk+15)*Math.pow((p.baseStats.def+15)*(p.baseStats.hp+15),.25);if(s>best.s)best={s,a,b}}return best}
const best=(def,only,n=12)=>P.filter(p=>(unrel||p.released!==false)&&!/_xs$/.test(p.speciesId)).map(p=>({p,...attack(p,def,only)})).map(x=>(/_shadow$/.test(x.p.speciesId)&&(x.s*=1.15),x)).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,n);
const counters=list=>`<div class="grid">${list.map((x,i)=>card(x.p,`#${i+1} ${esc(x.a.name)} + ${esc(x.b.name)}`)).join('')}</div>`;
const tabs={dex:'Pokédex',raids:'Raids',pvp:'PvP',tiers:'Tiers',events:'Events',more:'More'};
const BALL={1500:'great',2500:'ultra',10000:'master'};
const pick=(list,cur)=>`<div class="row">${list.map(([k,n])=>`<button data-sub="${k}" class="${k===cur?'on':''}${C[k]?' ty':''}"${C[k]?` style="--t:${C[k]}"`:''}>${icon(k)}${BALL[k]?`<img class="ball" alt="" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${BALL[k]}-ball.png">`:''}${n}</button>`).join('')}</div>`;
const rows=(a,f)=>`<div class="grid">${a.map(f).join('')}</div>`,pic=x=>x?`<img alt="" src="${esc(x)}">`:'';
const find=n=>P.find(p=>p.speciesName.toLowerCase()===n.toLowerCase());
const NEWS=[["Cards", "dragon", "Every Pokémon now has the Pokédex Ultra card, border, glow and shine. Rare Pokémon get a rarity glow."], ["Types", "fire", "Type labels look like buttons, with icons and glowing type colors. Tier buttons match."], ["PvP", "water", "Great, Ultra and Master League show their Poké Balls."], ["Raids", "electric", "Cleaner cards, bigger pictures and the shiny mark in the top-right corner."], ["Fix", "grass", "Removed stray code around research tasks."]];
let turn=0;
async function draw(){const t=++turn,q=$('q').value.trim().toLowerCase(),set=h=>{if(t===turn)m.innerHTML=h};
$('nav').innerHTML=Object.entries(tabs).map(([k,n])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${n}</button>`).join('');
try{if(tab==='dex'){const f=sub||'all',l=P.filter(p=>!/_shadow$/.test(p.speciesId)&&(unrel||p.released!==false)&&(!q||p.speciesName.toLowerCase().includes(q)||String(p.dex)===q)&&(f==='all'||(f==='missing'?!mine[p.speciesId]?.caught:mine[p.speciesId]?.[f])));
const n=k=>Object.values(mine).filter(v=>v[k]).length;
set(pick([['all','All'],['missing','Missing'],['caught','Caught'],['shiny','Shiny'],['hundo','Hundo']],f)+`<p>${n('caught')} caught · ${n('shiny')} shiny · ${n('hundo')} hundo · <label class="k"><input type="checkbox" id="un"${unrel?' checked':''}>Unreleased</label></p>`+rows(l.slice(0,limit),p=>card(p))+(l.length>limit?'<div class="row"><button data-more="1">Show more</button></div>':''))}
else if(tab==='pvp'){const k=sub||'1500';set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+'<p>Loading…</p>');const r=await get(PV+`rankings/all/overall/rankings-${k}.json`);
set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+rows(r.map((x,i)=>({x,i,p:P.find(p=>p.speciesId===x.speciesId)})).filter(o=>o.p&&(!q||o.x.speciesName.toLowerCase().includes(q))).slice(0,60),o=>card(o.p,`#${o.i+1} · ${o.x.score}<br>${o.x.moveset.map(v=>esc(M[v]?.name||v)).join(', ')}`)))}
else if(tab==='tiers'){const k=sub||'dragon';set(`<h2>Raid attackers by type</h2>${pick(Object.keys(X).map(x=>[x,x[0].toUpperCase()+x.slice(1)]),k)}<label class="k"><input type="checkbox" id="un"${unrel?' checked':''}>Include unreleased</label><p><small>Estimated from stats and moves at equal level.</small></p>`+counters(best(null,k,24)))}
else if(tab==='raids'){set('Loading…');const r=await get(SD+'raids.min.json');set([...new Set(r.map(x=>x.tier))].map(tr=>`<h2>${esc(tr)}</h2>`+rows(r.filter(x=>x.tier===tr),x=>`<button class="c ${aura(lookup(x.name))}" ${tint(x.types.map(y=>y.name))} data-boss="${esc(x.types.map(y=>y.name).join(' '))}" data-name="${esc(x.name)}">${lookup(x.name)?pic(art(lookup(x.name))):pic(x.image).replace('<img','<img class="big"')}<b>${esc(x.name)}</b><br>${x.types.map(y=>chip(y.name)).join('')}<br><span class="w">Weak to<br>${weak(x.types.map(y=>y.name))}</span><small>100%: ${x.combatPower?.normal?.max??'?'} / ${x.combatPower?.boosted?.max??'?'}</small>${x.canBeShiny?shine:''}</button>`)).join(''))}
else if(tab==='events'){set('Loading…');const r=await get(SD+'events.min.json'),now=Date.now();
EV=r.filter(e=>!e.end||new Date(e.end)>now).sort((a,b)=>new Date(a.start)-new Date(b.start));
const part=(n,on)=>{const h=EV.map((e,i)=>(!e.start||new Date(e.start)<=now)===on?`<button class="ev" data-ev="${i}">${pic(e.image)}<span><b>${esc(e.name)}</b><small>${esc(e.heading)}</small><em>${left(e)}</em></span></button>`:'').join('');return h&&`<h2>${n}</h2><div class="evs">${h}</div>`};
set(part('Happening now',true)+part('Coming up',false)||'No current events. Check back later.')}
else{const k=sub||'research',head=pick([['research','Research'],['eggs','Eggs'],['rocket','Rocket'],['backup','Backup'],['news','What’s new']],k);set(head+'Loading…');
if(k==='news')return set(head+NEWS.map(([t,c,s])=>`<div class="box">${`<span class="t" style="--t:${C[c]}">${icon(c)}${t}</span>`}<p>${s}</p></div>`).join(''));
if(k==='backup')return set(head+'<p>Your checklist stays on this device.</p><div class="row"><button data-exp="1">Back up</button><button data-imp="1">Restore</button></div>');
if(k==='research'){const r=await get(SD+'research.min.json');set(head+r.map(x=>`<div class="box"><b>${esc(x.text)}</b><div class="row">${(x.rewards||[]).map(w=>tile(w)).join('')}</div></div>`).join(''))}
else if(k==='eggs'){const r=await get(SD+'eggs.min.json');set(head+[...new Set(r.map(x=>x.eggType))].map(e=>`<h2>${esc(e)}</h2>`+rows(r.filter(x=>x.eggType===e),x=>tile(x))).join(''))}
else{const r=await get(SD+'rocketLineups.min.json');set(head+r.map(g=>`<div class="box"><h2>${esc(g.name)}</h2><small>${esc(g.title)}</small> ${g.type?chip(g.type):''}${[g.firstPokemon,g.secondPokemon,g.thirdPokemon].map((l,i)=>`<h3>Pokémon ${i+1}</h3>`+rows(l||[],x=>tile(x,x.isEncounter?'Can be caught':''))).join('')}</div>`).join(''))}}}
catch(e){set('Couldn’t load this data. Check your connection and try again.')}}
let EV=[];
const when=s=>s?new Date(s).toLocaleString([],{weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):'To be announced';
const left=e=>{const on=!e.start||new Date(e.start)<=Date.now(),t=on?e.end:e.start;if(!t)return'Time to be announced';const h=Math.max(1,Math.round((new Date(t)-Date.now())/36e5));return(on?'Ends in ':'Starts in ')+(h<48?h+' h':Math.round(h/24)+' days')};
function openEvent(e){const x=e.extraData||{},s=x.spotlight,c=x.communityday,b=x.raidbattles,list=(n,a)=>a?.length?`<h3>${n}</h3>`+rows(a,v=>tile(v)):'';
d.onchange=null;show(d,`<div class="row"><button data-close="1">Close</button></div>${e.image?`<img class="hero" alt="" src="${esc(e.image)}">`:''}<h2>${esc(e.name)}</h2><div class="box">${esc(e.heading)}<br>Starts: ${when(e.start)}<br>Ends: ${when(e.end)}</div>
${s?list('Featured Pokémon',s.list?.length?s.list:[s])+`<div class="box"><b>Bonus:</b> ${esc(s.bonus)}</div>`:''}${list('Raid bosses',b?.bosses)}${list('Wild spawns',c?.spawns)}${list('Shiny chances',c?.shinies||b?.shinies)}
${c?.bonuses?.length?'<h3>Bonuses</h3>'+c.bonuses.map(v=>`<div class="box bonus">${pic(v.image)}${esc(v.text)}</div>`).join(''):''}
${x.generic?.hasFieldResearchTasks?'<div class="box">Has event field research.</div>':''}
${/^https:/.test(e.link)?`<p><a href="${esc(e.link)}" target="_blank" rel="noopener">Read the full event details</a></p>`:''}`)}
function openCard(p){const own=mine[p.speciesId]||{},ts=types(p),eff=f=>Object.keys(X).map(a=>[a,mult(a,ts)]).filter(([,v])=>f(v)).map(([a])=>chip(a)).join('')||'None',mv=l=>(l||[]).map(i=>M[i]?`${chip(M[i].type)} ${esc(M[i].name)}`:esc(i)).join('<br>'),opt=[...Array(16).keys()].reverse().map(i=>`<option>${i}</option>`).join('');
show(d,`<div class="row"><button data-close="1">Close</button></div><div class="c ${aura(p)}" ${tint(types(p))}><img alt="" src="${art(p)}"><h2>#${p.dex} ${esc(p.speciesName)}</h2>${ts.map(chip).join('')}</div>
<div class="box">${['caught','shiny','hundo','shadow'].map(k=>`<label class="k"><input type="checkbox" data-own="${k}"${own[k]?' checked':''}>${k[0].toUpperCase()+k.slice(1)}</label>`).join('')}</div>
<div class="box">Attack ${p.baseStats.atk} · Defense ${p.baseStats.def} · Stamina ${p.baseStats.hp}<br><b>100% CP:</b> research ${cp(p,20)} · weather ${cp(p,25)} · L40 ${cp(p,40)} · L50 ${cp(p,50)}</div>
<div class="box"><b>Weak to</b><br>${eff(v=>v>1)}<br><b>Resists</b><br>${eff(v=>v<1)}</div>
<div class="box"><b>Fast moves</b><br>${mv(p.fastMoves)}<br><b>Charged moves</b><br>${mv(p.chargedMoves)}</div>
<div class="box"><b>CP and IV calculator</b><div class="row"><select id="lv">${[20,25,40,50].map(l=>`<option value="${l}">Level ${l}</option>`)}</select><select id="ia">${opt}</select><select id="ib">${opt}</select><select id="ic">${opt}</select></div><small>Level, attack, defense, stamina</small><p id="out"></p></div>
<h3>Best raid counters</h3>${counters(best(ts,null,6))}`,p);
const calc=()=>{$('out').textContent=`CP ${cp(p,$('lv').value,+$('ia').value,+$('ib').value,+$('ic').value)} · IV ${Math.round((+$('ia').value+ +$('ib').value+ +$('ic').value)/45*100)}%`};calc();
d.onchange=e=>{const k=e.target.dataset.own;if(!k)return calc();const o=mine[p.speciesId]||={};e.target.checked?o[k]=1:delete o[k];keep('mine',mine)}}
function boss(name,ts){const t=ts.toLowerCase().split(' ');d.onchange=null;show(d,`<div class="row"><button data-close="1">Close</button></div><h2>Counters for ${esc(name)}</h2>${t.map(chip).join('')}<p><small>Estimate from stats and moves.</small></p>${counters(best(t,null,12))}`)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
if(s.tab){tab=s.tab;sub='';limit=60;draw()}else if(s.sub){sub=s.sub;draw()}else if(s.more){limit+=60;draw()}else if(s.id)openCard(P.find(p=>p.speciesId===s.id));else if(s.boss!==undefined)boss(s.name,s.boss);else if(s.ev)openEvent(EV[s.ev]);else if(s.close)b.closest('dialog').close();
else if(s.exp){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(mine)]));a.download='pokedex-go-backup.json';a.click()}
else if(s.imp){const i=document.createElement('input');i.type='file';i.onchange=async()=>{try{const v=JSON.parse(await i.files[0].text());if(!v||typeof v!=='object'||Array.isArray(v))throw 0;if(confirm('Replace your checklist with this backup?')){keep('mine',v);location.reload()}}catch(x){alert('That is not a backup file.')}};i.click()}});
document.addEventListener('change',e=>{if(e.target.id==='un'){unrel=e.target.checked;draw()}});
$('q').oninput=()=>{limit=60;if(tab!=='pvp')tab='dex';draw()};
/* long press: quick view */
const qv=document.body.appendChild(document.createElement('dialog'));let hold,held=false,at;
const stop=()=>clearTimeout(hold);
document.addEventListener('pointerdown',e=>{held=false;stop();const b=e.target.closest('[data-id]');if(!b)return;at=[e.clientX,e.clientY];hold=setTimeout(()=>{const p=P.find(p=>p.speciesId===b.dataset.id);if(!p)return;held=true;show(qv,`<div class="c ${aura(p)}" ${tint(types(p))}><img alt="" src="${art(p)}"><h2>#${p.dex} ${esc(p.speciesName)}</h2>${types(p).map(chip).join('')}<p>Weak to<br>${weak(types(p))}</p><p>Max CP ${cp(p,50)}</p></div><div class="row"><button data-close="1">Close</button></div>`,p)},450)});
document.addEventListener('pointermove',e=>{if(at&&Math.hypot(e.clientX-at[0],e.clientY-at[1])>10)stop()});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,stop));
document.addEventListener('click',e=>{if(held){held=false;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('keydown',()=>held=false);
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input'))e.preventDefault()});
document.addEventListener('dragstart',e=>e.preventDefault());
fetch('https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/pokemon.csv').then(r=>r.ok?r.text():'').then(t=>{t.split('\n').forEach(l=>{const[i,n]=l.split(',');F[n]=i});if(P.length)draw()}).catch(()=>{});
get(PV+'gamemaster.json').then(g=>{P=g.pokemon.sort((a,b)=>a.dex-b.dex);g.moves.forEach(x=>M[x.moveId]=x);draw()}).catch(()=>m.textContent='Couldn’t load the game data. Connect to the internet and reload.');
