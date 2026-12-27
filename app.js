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
const show=(el,html,p)=>{el.oninput=null;const c=p?types(p).map(t=>C[t]):[];el.className=p?holo(p):'';el.style.setProperty('--c',c[0]||'#b98a24');el.style.setProperty('--d',c[c.length-1]||'#b98a24');el.innerHTML=`<div class="card">${html}</div>`;if(!el.open)el.showModal();el.firstChild.scrollTop=0};
let F={};
const art=p=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${F[p.speciesId.replace(/_shadow$/,'').replace(/_/g,'-').replace(/-(alol|galari|hisui|palde)an/,(x,a)=>'-'+{alol:'alola',galari:'galar',hisui:'hisui',palde:'paldea'}[a])]||p.dex}.png`;
const PSEUDO=[149,248,373,376,445,635,706,784,887,998];
const aura=p=>{if(!p)return'';const g=p.tags||[],k=/_shadow$/.test(p.speciesId)?'shadow':['mythical','legendary','ultrabeast','mega'].find(x=>g.includes(x))||(PSEUDO.includes(p.dex)&&'pseudo');return k?'a a-'+k:''};
const lookup=n=>{n=String(n).toLowerCase().replace(/^shadow /,'').replace(/ wearing .*$/,'').replace(/^(mega|primal) (.+?)( [xy])?$/,(s,k,n,v='')=>`${n} (${k}${v})`).replace(/^(alolan|galarian|hisuian|paldean) (.+)$/,'$2 ($1)');return P.find(p=>p.speciesName.toLowerCase()===n)};
const weak=ts=>ts.length?Object.keys(X).filter(a=>mult(a,ts)>1).map(chip).join(''):'';
/* one picture tile for any Pokémon named in live data */
const tile=(x,note='')=>{const p=lookup(x.name),ts=x.types?.map(t=>t.name||t)||(p?types(p):[]),tag=p?'button':'div';return`<${tag} class="c ${aura(p)}" ${tint(ts)}${p?` data-id="${p.speciesId}"`:''}>${pic(x.image||(p&&art(p)))}<b>${esc(x.name)}</b>${x.canBeShiny?shine:''}<br><span class="ts">${ts.map(chip).join('')}</span>${ts.length?`<span class="w">Weak to<br>${weak(ts)}</span>`:''}${note?`<small>${note}</small>`:''}</${tag}>`};

const CPM={15:.51739395,20:.5974,25:.667934,40:.7903,50:.8403};
const cp=(p,l,a=15,b=15,c=15)=>Math.max(10,Math.floor((p.baseStats.atk+a)*Math.sqrt((p.baseStats.def+b)*(p.baseStats.hp+c))*CPM[l]**2/10));
let P=[],M={},tab='dex',limit=60,sub='',unrel=false;const mine=load('mine',{});
const types=p=>p.types.filter(t=>t!=='none');
const card=(p,extra='')=>`<button class="c ${aura(p)}" ${tint(types(p))} data-id="${p.speciesId}"><img alt="" crossorigin="anonymous" loading="lazy" src="${art(p)}"><b>${esc(p.speciesName)}</b><br><span class="ts">${types(p).map(chip).join('')}</span>${p.released===false?'<i class="un">Unreleased</i>':''}<br><small>${extra||'Max CP '+cp(p,50)}</small></button>`;
/* real raid move numbers from the game file; kept a week so the large file isn't fetched each visit */
let R={},pveOK=false;
const norm=s=>String(s).replace(/_FAST$/,'').replace(/_/g,'');
async function loadPve(){const old=load('pve',null);if(old){R=old.m;pveOK=true;if(Date.now()-old.t<6048e5)return}
try{const g=await(await fetch('https://raw.githubusercontent.com/PokeMiners/game_masters/master/latest/latest.json')).json(),o={};
for(const x of g){const s=x.data?.moveSettings,k=String(x.templateId).match(/^V\d+_MOVE_(.+)$/);if(s&&k)o[norm(k[1])]=[String(s.pokemonType).replace('POKEMON_TYPE_','').toLowerCase(),s.power||0,(s.durationMs||500)/1000,s.energyDelta||0]}
R=o;pveOK=true;keep('pve',{t:Date.now(),m:o});draw()}catch(e){}}
const mv=id=>{const v=R[norm(id)];return v&&{name:M[id]?.name||id,type:v[0],power:v[1],t:v[2],e:v[3]}};
/* best raid moveset of a species. o: def = boss types, only = one type, lv = CPM, bd = boss defence, wx = boosted types */
function attack(p,o){const sh=/_shadow$/.test(p.speciesId),cpm=o.cpm||.7903,A=(p.baseStats.atk+15)*cpm*(sh?1.2:1),D=(p.baseStats.def+15)*cpm*(sh?5/6:1),H=(p.baseStats.hp+15)*cpm;let best={s:0};
const hit=m=>Math.floor(.5*m.power*A/(o.bd||180)*(types(p).includes(m.type)?1.2:1)*(o.def?mult(m.type,o.def):1)*(o.wx?.includes(m.type)?1.2:1))+1;
for(const f of p.fastMoves||[])for(const c of p.chargedMoves||[]){const x=mv(f),y=mv(c);if(!x||!y||x.e<=0||(o.only&&(x.type!==o.only||y.type!==o.only)))continue;
const n=Math.max(1,-y.e/x.e),dps=(hit(x)*n+hit(y))/(n*x.t+y.t),s=dps*Math.pow(H*D/900,.25);if(s>best.s)best={s,dps,a:x,b:y}}return best}
const best=(def,only,n=12,o={},all=unrel)=>P.filter(p=>(all||p.released!==false)&&!/_xs$/.test(p.speciesId)).map(p=>({p,...attack(p,{...o,def,only})})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,n);
/* rank 1 PvP IVs: highest stat product that fits under the league cap */
const BASE=[.094,.166398,.215732,.25572,.29025,.321088,.349213,.375236,.399567,.4225,.443108,.462798,.481685,.499858,.517394,.534354,.550793,.566755,.582279,.5974,.612157,.626567,.640653,.654436,.667934,.681165,.694144,.706884,.719399,.7317,.737769,.743789,.749761,.755686,.761564,.767397,.773187,.778933,.784637,.7903,.7953,.8003,.8053,.8103,.8153,.8203,.8253,.8303,.8353,.8403];
const LV=BASE.flatMap((c,i)=>i<49?[[i+1,c],[i+1.5,Math.sqrt((c*c+BASE[i+1]**2)/2)]]:[[50,c]]);
const IVC={};
function ivs(p,cap){return IVC[p.speciesId+cap]??=(()=>{const B=p.baseStats,at=(i,x,y,z)=>Math.max(10,Math.floor((B.atk+x)*Math.sqrt((B.def+y)*(B.hp+z))*LV[i][1]**2/10));
if(cap>=10000)return{iv:'15/15/15',l:50,cp:at(LV.length-1,15,15,15)};let top={s:0};
for(let x=0;x<16;x++)for(let y=0;y<16;y++)for(let z=0;z<16;z++){let lo=0,hi=LV.length-1;if(at(0,x,y,z)>cap)continue;while(lo<hi){const m=lo+hi+1>>1;at(m,x,y,z)<=cap?lo=m:hi=m-1}
const c=LV[lo][1],s=(B.atk+x)*c*(B.def+y)*c*Math.floor((B.hp+z)*c);if(s>top.s)top={s,iv:`${x}/${y}/${z}`,l:LV[lo][0],cp:at(lo,x,y,z)}}return top})()}
const counters=list=>`<div class="grid">${list.map((x,i)=>card(x.p,`#${i+1} ${esc(x.a.name)} + ${esc(x.b.name)}`)).join('')}</div>`;
const tabs={dex:'Pokédex',raids:'Raids',pvp:'PvP',tiers:'Tiers',events:'Events',more:'More'};
const BALL={1500:'great',2500:'ultra',10000:'master'};
const pick=(list,cur)=>`<div class="row">${list.map(([k,n])=>`<button data-sub="${k}" class="${k===cur?'on':''}${C[k]?' ty':''}"${C[k]?` style="--t:${C[k]}"`:''}>${icon(k)}${BALL[k]?`<img class="ball" alt="" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${BALL[k]}-ball.png">`:''}${n}</button>`).join('')}</div>`;
const rows=(a,f)=>`<div class="grid">${a.map(f).join('')}</div>`,pic=x=>x?`<img alt="" src="${esc(x)}">`:'';
const find=n=>P.find(p=>p.speciesName.toLowerCase()===n.toLowerCase());
const NEWS=[['1.3.1','Layout fix',['Pictures are no longer cut off','Weakness icons are visible','Updates no longer mix old and new files']],
['1.3','Refined',['New portal art on square cards','Blue aura for legacy moves, red for fusion, form and Super Mega moves','Cleaner stats and a corrected 100% CP table','Tier list with defenders, grades, filters and sorting','Team Rocket shows one trainer per screen']],
['1.2','Raid planner',['Raid bosses open a planner: solo or duo verdict, suggested team, weather, friendship, Party Power, level and trainers','Raid tiers use the game’s real raid move data, unreleased Pokémon marked','PvP cards show rank 1 IVs, level and CP','Labelled IV calculator and new patch notes page','Costume pictures no longer cover names','Pokédex Ultra background on the app and cards']],
['1.1','New look',['Pokédex Ultra cards, borders and glow','Type labels with icons','Poké Ball league icons','Shiny mark in the top corner','Stray code removed from research tasks']],
['1.0','First release',['Pokédex, raids, PvP, tiers, events, research, eggs, Team Rocket and backup']]];
function patch(){const col=['#ffb300','#22e5ff','#2ee59d','#b266ff','#ff8a1f','#ff4f9a','#ff5252','#7c9cff'].sort(()=>Math.random()-.5),ball=i=>`<i class="pb b${i}" aria-hidden="true"></i>`;
d.onchange=null;show(d,`<div class="row"><button data-close="1">Close</button></div>${NEWS.map(([v,n,l],i)=>`<h2 class="ver" style="--v:${col[i%col.length]}"><span>Version ${v}${ball(1)}${ball(2)}${ball(3)}</span> <small>${n}</small></h2><div class="box"><ul>${l.map(s=>`<li>${s}</li>`).join('')}</ul></div>`).join('')}`)}
let turn=0;
async function draw(){const t=++turn,q=$('q').value.trim().toLowerCase(),set=h=>{if(t===turn)m.innerHTML=h};
$('nav').innerHTML=Object.entries(tabs).map(([k,n])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${n}</button>`).join('');
try{if(tab==='dex'){const f=sub||'all',l=P.filter(p=>!/_shadow$/.test(p.speciesId)&&(unrel||p.released!==false)&&(!q||p.speciesName.toLowerCase().includes(q)||String(p.dex)===q)&&(f==='all'||(f==='missing'?!mine[p.speciesId]?.caught:mine[p.speciesId]?.[f])));
const n=k=>Object.values(mine).filter(v=>v[k]).length;
set(pick([['all','All'],['missing','Missing'],['caught','Caught'],['shiny','Shiny'],['hundo','Hundo']],f)+`<p>${n('caught')} caught · ${n('shiny')} shiny · ${n('hundo')} hundo · <label class="k"><input type="checkbox" id="un"${unrel?' checked':''}>Unreleased</label></p>`+rows(l.slice(0,limit),p=>card(p))+(l.length>limit?'<div class="row"><button data-more="1">Show more</button></div>':''))}
else if(tab==='pvp'){const k=sub||'1500';set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+'<p>Loading…</p>');const r=await get(PV+`rankings/all/overall/rankings-${k}.json`);
set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+rows(r.map((x,i)=>({x,i,p:P.find(p=>p.speciesId===x.speciesId)})).filter(o=>o.p&&(!q||o.x.speciesName.toLowerCase().includes(q))).slice(0,60),o=>card(o.p,`#${o.i+1} · ${o.x.score}<br>${o.x.moveset.map(v=>esc(M[v]?.name||v)).join(', ')}<span class="iv">${(v=>`Rank 1 IV <b>${v.iv}</b><span>Atk / Def / Sta</span><br>Level ${v.l} · CP ${v.cp}`)(ivs(o.p,+k))}</span>`)))}
else if(tab==='tiers')tiers(set);
else if(tab==='raids'){set('Loading…');const r=await get(SD+'raids.min.json');RB=r;set([...new Set(r.map(x=>x.tier))].map(tr=>`<h2>${esc(tr)}</h2>`+rows(r.filter(x=>x.tier===tr),x=>`<button class="c ${aura(lookup(x.name))}" ${tint(x.types.map(y=>y.name))} data-i="${r.indexOf(x)}" data-boss="${esc(x.types.map(y=>y.name).join(' '))}" data-name="${esc(x.name)}">${lookup(x.name)&&!/ wearing /.test(x.name)?pic(art(lookup(x.name))):pic(x.image).replace('<img','<img class="big"')}<b>${esc(x.name)}</b><br><span class="ts">${x.types.map(y=>chip(y.name)).join('')}</span><br><span class="w">Weak to<br>${weak(x.types.map(y=>y.name))}</span><small>100%: ${x.combatPower?.normal?.max??'?'} / ${x.combatPower?.boosted?.max??'?'}</small>${x.canBeShiny?shine:''}</button>`)).join(''))}
else if(tab==='events'){set('Loading…');const r=await get(SD+'events.min.json'),now=Date.now();
EV=r.filter(e=>!e.end||new Date(e.end)>now).sort((a,b)=>new Date(a.start)-new Date(b.start));
const part=(n,on)=>{const h=EV.map((e,i)=>(!e.start||new Date(e.start)<=now)===on?`<button class="ev" data-ev="${i}">${pic(e.image)}<span><b>${esc(e.name)}</b><small>${esc(e.heading)}</small><em>${left(e)}</em></span></button>`:'').join('');return h&&`<h2>${n}</h2><div class="evs">${h}</div>`};
set(part('Happening now',true)+part('Coming up',false)||'No current events. Check back later.')}
else{const k=sub||'research',head=pick([['research','Research'],['eggs','Eggs'],['rocket','Rocket'],['backup','Backup'],['news','Patch notes']],k);set(head+'Loading…');
if(k==='news'){set(head+'<div class="row"><button data-notes="1">Open patch notes</button></div>');return patch()}
if(k==='backup')return set(head+'<p>Your checklist stays on this device.</p><div class="row"><button data-exp="1">Back up</button><button data-imp="1">Restore</button></div>');
if(k==='research'){const r=await get(SD+'research.min.json');set(head+r.map(x=>`<div class="box"><b>${esc(x.text)}</b><div class="row">${(x.rewards||[]).map(w=>tile(w)).join('')}</div></div>`).join(''))}
else if(k==='eggs'){const r=await get(SD+'eggs.min.json');set(head+[...new Set(r.map(x=>x.eggType))].map(e=>`<h2>${esc(e)}</h2>`+rows(r.filter(x=>x.eggType===e),x=>tile(x))).join(''))}
else{RK=await get(SD+'rocketLineups.min.json');rocket(head,set)}}}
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
const FUSE=['FREEZE_SHOCK','ICE_BURN','SUNSTEEL_STRIKE','MOONGEIST_BEAM','BEHEMOTH_BLADE','BEHEMOTH_BASH','DRAGON_ASCENT'];
function moveRow(p,i){const m=M[i],plus=(p.extraChargedMoves||[]).includes(i),k=plus||FUSE.includes(i)?'fus':[...(p.eliteMoves||[]),...(p.legacyMoves||[])].includes(i)?'leg':'';
return`<div class="mv ${k}">${m?chip(m.type):''}<span>${esc(m?.name||i)}${plus?' <small>Super Mega</small>':''}</span></div>`}
/* tier list */
const TF={mode:'atk',type:'',cat:'',sort:'score'};
const CATS=[['','All categories'],['mega','Mega / Primal'],['supermega','Super Mega'],['shadow','Shadow'],['legendary','Legendary'],['mythical','Mythical'],['unreleased','Unreleased only']];
const mname=i=>esc(M[i]?.name||i);
function tierRows(){const{mode,type,cat,sort}=TF,L=.7903;
let l=P.filter(p=>!/_xs$/.test(p.speciesId)&&(cat==='unreleased'?p.released===false:unrel||p.released!==false)
&&(!cat||cat==='unreleased'||(cat==='shadow'?/_shadow$/.test(p.speciesId):cat==='mega'?/_(mega|primal)/.test(p.speciesId):(p.tags||[]).includes(cat)))
&&(mode==='atk'||(!/_(mega|primal|shadow)/.test(p.speciesId)&&(!type||types(p).includes(type))))).map(p=>{
const o=attack(p,mode==='atk'&&type?{only:type}:{}),hp=Math.floor((p.baseStats.hp+15)*L),def=(p.baseStats.def+15)*L;
return{p,o,hp,dps:o.dps||0,bulk:hp*def,score:mode==='atk'?o.s:hp*def}}).filter(x=>x.o.s);
l.sort((a,b)=>b.score-a.score);const top=l[0]?.score||1;
l.forEach(x=>x.g=['S','A','B','C'].find((g,i)=>x.score>=top*[.92,.84,.76,.68][i])||'D');
if(sort!=='score')l.sort((a,b)=>b[sort]-a[sort]);return l}
function tiers(set){const sel=(id,list)=>`<select data-tf="${id}">${list.map(([v,n])=>`<option value="${v}"${TF[id]===v?' selected':''}>${n}</option>`).join('')}</select>`,l=tierRows();
set(`<h2>Tier list</h2><div class="flt">${sel('mode',[['atk','Attackers'],['def','Gym defenders']])}${sel('type',[['','All types'],...Object.keys(X).map(t=>[t,t[0].toUpperCase()+t.slice(1)])])}${sel('cat',CATS)}${sel('sort',[['score','Sort: tier'],['dps','Sort: damage'],['bulk','Sort: bulk'],['hp','Sort: HP']])}</div>
<label class="k"><input type="checkbox" id="un"${unrel?' checked':''}>Include unreleased</label>
<p><small>${pveOK?'Level 40, 15/15/15. Grades are this app’s calculation from the game’s data, relative to the top result. Defenders are ranked by bulk (HP × Defense). Super Mega moves have no published raid numbers, so they aren’t in the damage figure.':'Loading raid move data…'}</small></p>
${l.length?'':'<p>Nothing matches these filters.</p>'}${l.slice(0,limit).map(x=>`<button class="tr" data-id="${x.p.speciesId}"><span class="g">${x.g}</span><img alt="" loading="lazy" src="${art(x.p)}"><span><b>${esc(x.p.speciesName)}</b>${x.p.released===false?' <i class="un" style="display:inline">Unreleased</i>':''}<span>${types(x.p).map(icon).join('')}</span><small>Atk ${x.p.baseStats.atk} · Def ${x.p.baseStats.def} · HP ${x.hp} · DPS ${x.dps.toFixed(1)}</small><small>${x.o.a.name} + ${x.o.b.name}${(x.p.extraChargedMoves||[]).map(i=>` · Super Mega: ${mname(i)}`).join('')}</small></span></button>`).join('')}
${l.length>limit?'<button data-more="1">Show more</button>':''}`)}
document.addEventListener('change',e=>{const k=e.target.dataset?.tf;if(k){TF[k]=e.target.value;limit=60;draw()}});
/* Team Rocket: one trainer at a time */
let RK=[],rk=0;
const tname=g=>g.type?g.type[0].toUpperCase()+g.type.slice(1)+(RK.filter(t=>t.type===g.type).length>1?(/female/i.test(g.name)?' ♀':' ♂'):''):g.name.replace(/ ?Grunt/i,'');
function counterFor(list,used){const sc=new Map();for(const x of list){const ts=x.types?.map(t=>t.name||t)||(lookup(x.name)?types(lookup(x.name)):[]),l=best(ts.map(t=>t.toLowerCase()),null,40,{},false),top=l[0]?.s||1;for(const o of l){const c=sc.get(o.p)||{o,s:0};c.s+=o.s/top;sc.set(o.p,c)}}
return[...sc.values()].sort((a,b)=>b.s-a.s).map(c=>c.o).find(o=>!used.has(o.p.dex)&&!/_(mega|primal)/.test(o.p.speciesId))}
function rocket(head,set){const g=RK[rk],slots=[g.firstPokemon,g.secondPokemon,g.thirdPokemon],used=new Set();
const mini=x=>{const p=lookup(x.name),ts=x.types?.map(t=>t.name||t)||(p?types(p):[]);return`<button class="mini"${p?` data-id="${p.speciesId}"`:''}>${pic(x.image||(p&&art(p)))}${esc(x.name)}${x.isEncounter?' ●':''}<br>${weak(ts.map(t=>t.toLowerCase())).replace(/>[a-z]+<\/span>/gi,'></span>')}</button>`};
const team=pveOK?slots.map(l=>{const o=l?.length&&counterFor(l,used);if(o)used.add(o.p.dex);return o}):[];
set(head+`<div class="pickr">${RK.map((t,i)=>`<button data-r="${i}" class="${i===rk?'on':''}">${t.type?icon(t.type):''}${esc(tname(t))}</button>`).join('')}</div>
<h2>${esc(g.name)}</h2><div class="slots">${slots.map((l,i)=>`<div><h3>Slot ${i+1}</h3>${(l||[]).map(mini).join('')}</div>`).join('')}</div><small>● can be caught. Icons show weaknesses.</small>
<h3>Suggested counters</h3><div class="slots">${team.map((o,i)=>o?`<button class="mini" data-id="${o.p.speciesId}">${pic(art(o.p))}${esc(o.p.speciesName)}<br>${esc(o.a.name)} + ${esc(o.b.name)}</button>`:'<div></div>').join('')}</div>`)}
function openCard(p){const own=mine[p.speciesId]||{},ts=types(p),eff=f=>Object.keys(X).map(a=>[a,mult(a,ts)]).filter(([,v])=>f(v)).map(([a])=>chip(a)).join('')||'None',mv=l=>(l||[]).map(i=>moveRow(p,i)).join(''),opt=[...Array(16).keys()].reverse().map(i=>`<option>${i}</option>`).join('');
show(d,`<div class="row"><button data-close="1">Close</button></div><div class="c ${aura(p)}" ${tint(types(p))}><img alt="" src="${art(p)}"><h2>#${p.dex} ${esc(p.speciesName)}</h2>${ts.map(chip).join('')}</div>
<div class="box">${['caught','shiny','hundo','shadow'].map(k=>`<label class="k"><input type="checkbox" data-own="${k}"${own[k]?' checked':''}>${k[0].toUpperCase()+k.slice(1)}</label>`).join('')}</div>
<div class="box"><div class="stats"><div>Attack<b>${p.baseStats.atk}</b></div><div>Defense<b>${p.baseStats.def}</b></div><div>Stamina<b>${p.baseStats.hp}</b></div></div>
<table class="cp"><tr><td colspan="2"><b>100% CP (15/15/15)</b></td></tr>${[['Research reward (Lv 15)',15],['Raid catch (Lv 20)',20],['Raid, weather boost (Lv 25)',25],['Level 40',40],['Level 50',50]].map(([n,l])=>`<tr><td>${n}</td><td>${cp(p,l)}</td></tr>`).join('')}</table></div>
<div class="box"><b>Weak to</b><br>${eff(v=>v>1)}<br><b>Resists</b><br>${eff(v=>v<1)}</div>
<div class="box"><span class="mv leg key">Legacy / Elite TM</span><span class="mv fus key">Fusion, form or Super Mega</span><br><b>Fast moves</b>${mv(p.fastMoves)}<b>Charged moves</b>${mv(p.chargedMoves)}${mv(p.extraChargedMoves)}</div>
<div class="box"><b>CP and IV calculator</b><div class="ivg"><label>Level<select id="lv">${[20,25,40,50].map(l=>`<option value="${l}">${l}</option>`)}</select></label><label>Attack<select id="ia">${opt}</select></label><label>Defense<select id="ib">${opt}</select></label><label>Stamina<select id="ic">${opt}</select></label></div><p id="out"></p></div>
<h3>Best raid counters</h3>${counters(best(ts,null,6))}`,p);
const calc=()=>{$('out').textContent=`CP ${cp(p,$('lv').value,+$('ia').value,+$('ib').value,+$('ic').value)} · IV ${Math.round((+$('ia').value+ +$('ib').value+ +$('ic').value)/45*100)}%`};calc();
d.onchange=e=>{const k=e.target.dataset.own;if(!k)return calc();const o=mine[p.speciesId]||={};e.target.checked?o[k]=1:delete o[k];keep('mine',mine)}}
let RB=[];
const WX=[['None',[]],['Sunny',['grass','fire','ground']],['Rainy',['water','electric','bug']],['Partly cloudy',['normal','rock']],['Cloudy',['fairy','fighting','poison']],['Windy',['dragon','flying','psychic']],['Snow',['ice','steel']],['Fog',['dark','ghost']]];
const FR=[['None',1],['Good',1.03],['Great',1.05],['Ultra',1.07],['Best',1.1]];
function boss(x){const t=x.types.map(y=>y.name.toLowerCase()),p=lookup(x.name),n=x.tier.toLowerCase(),mega=/mega|primal/.test(n),five=/5|elite|legendary/.test(n);
const[hp,cpm,sec]=mega?[p?.tags?.includes('legendary')?22500:9000,.79,300]:five?[15000,.79,300]:/3/.test(n)?[3600,.73,180]:[600,.5974,180];
const rng=(id,l,min,max,v,step=1)=>`<label>${l}: <b id="${id}v">${v}</b><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`,sel=(id,l,list)=>`<label>${l}<select id="${id}">${list.map((o,i)=>`<option value="${i}">${o[0]}</option>`).join('')}</select></label>`;
d.onchange=null;show(d,`<div class="row"><button data-close="1">Close</button></div><h2>${esc(x.name)}</h2>${t.map(chip).join('')}
<div class="box">${esc(x.tier)} · Boss HP ${hp} · ${sec} s<br>Boss CP ${p?Math.floor((p.baseStats.atk+15)*Math.sqrt((p.baseStats.def+15)*hp)/10):'?'}<br>100% catch CP ${x.combatPower?.normal?.max??'?'} · weather ${x.combatPower?.boosted?.max??'?'}<br>Shiny: ${x.canBeShiny?'possible ✨':'not listed'}<br>Weak to<br>${weak(t)}</div>
<div class="box">${sel('wx','Weather',WX)}${sel('fr','Friendship',FR)}${sel('pp','Party Power',[['Off'],['2 in party'],['3 in party'],['4 in party']])}${rng('pl','Pokémon level',20,50,40,.5)}${rng('tr','Trainers',1,20,2)}</div><div id="res"></div>`);
const run=()=>{const wx=WX[$('wx').value][1],lv=+$('pl').value,cp_=LV.find(v=>v[0]===lv)[1],bd=((p?.baseStats.def||180)+15)*cpm;
let big=0;const team=best(t,null,60,{cpm:cp_,bd,wx},false).filter(o=>!(o.p.tags||[]).includes('mega')||!big++).slice(0,6);
if(!team.length){$('res').textContent='Raid move data is still loading. Close and open again.';return}
const dps=team.reduce((s,o)=>s+o.dps,0)/team.length*FR[$('fr').value][1]*[1,1.1,1.15,1.2][$('pp').value],one=dps*sec*.85,need=Math.max(1,Math.ceil(hp/one)),have=+$('tr').value;
$('plv').textContent=lv;$('trv').textContent=have;
$('res').innerHTML=`<div class="box verdict"><b>${need===1?'Can be soloed':need===2?'Can be duoed':`Needs about ${need} trainers`}</b><br>With ${have}: ${one*have>=hp?`win in about ${Math.ceil(hp/(dps*.85*have))} s`:'not enough damage in time'}<br><small>Estimate. Dodging, lag, faints and boss moves can change it.</small></div><h3>Suggested team</h3>${counters(team)}`};
d.oninput=run;run()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
if(s.tab){tab=s.tab;sub='';limit=60;draw()}else if(s.sub){sub=s.sub;draw()}else if(s.more){limit+=60;draw()}else if(s.id)openCard(P.find(p=>p.speciesId===s.id));else if(s.r!==undefined){rk=+s.r;draw()}else if(s.boss!==undefined)boss(RB[s.i]);else if(s.notes)patch();else if(s.ev)openEvent(EV[s.ev]);else if(s.close)b.closest('dialog').close();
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
loadPve();
get(PV+'gamemaster.json').then(g=>{P=g.pokemon.sort((a,b)=>a.dex-b.dex);g.moves.forEach(x=>M[x.moveId]=x);draw()}).catch(()=>m.textContent='Couldn’t load the game data. Connect to the internet and reload.');
