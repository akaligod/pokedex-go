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
const art=p=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${F[p.speciesId.replace(/_shadow$/,'').replace(/(necrozma_(dawn|dusk))_(wings|mane)/,'$1').replace(/_/g,'-').replace(/-(alol|galari|hisui|palde)an/,(x,a)=>'-'+{alol:'alola',galari:'galar',hisui:'hisui',palde:'paldea'}[a])]||p.dex}.png`;
const PSEUDO=[149,248,373,376,445,635,706,784,887,998];
const aura=p=>{if(!p)return'';const g=p.tags||[],k=/_shadow$/.test(p.speciesId)?'shadow':['mythical','legendary','ultrabeast','mega'].find(x=>g.includes(x))||(PARADOX.includes(p.dex)&&'paradox')||(PSEUDO.includes(p.dex)&&'pseudo');return k?'a a-'+k:''};
const lookup=n=>{n=String(n).toLowerCase().replace(/^shadow /,'').replace(/ wearing .*$/,'').replace(/^(mega|primal) (.+?)( [xy])?$/,(s,k,n,v='')=>`${n} (${k}${v})`).replace(/^(alolan|galarian|hisuian|paldean) (.+)$/,'$2 ($1)');return P.find(p=>p.speciesName.toLowerCase()===n)};
const weak=ts=>ts.length?Object.keys(X).filter(a=>mult(a,ts)>1).map(chip).join(''):'';
/* one picture tile for any Pokémon named in live data */
const tile=(x,note='')=>{const p=lookup(x.name),ts=x.types?.map(t=>t.name||t)||(p?types(p):[]),tag=p?'button':'div';return`<${tag} class="c ${aura(p)}" ${tint(ts)}${p?` data-id="${p.speciesId}"`:''}>${pic(x.image||(p&&art(p)))}<b>${esc(x.name)}</b>${x.canBeShiny?shine:''}<br><span class="ts">${ts.map(chip).join('')}</span>${ts.length?`<span class="w">Weak to<br>${weak(ts)}</span>`:''}${note?`<small>${note}</small>`:''}</${tag}>`};

const CPM={};{const c=[.094,.16639787,.21573247,.25572005,.29024988,.3210876,.34921268,.3752356,.39956728,.4225,.44310755,.46279839,.48168495,.49985844,.51739395,.53435433,.55079269,.56675452,.5822789,.5974,.61215729,.62656713,.64065295,.65443563,.667934,.68116492,.69414365,.70688421,.71939909,.7317,.73776948,.74378943,.74976104,.75568551,.76156384,.76739717,.7731865,.77893275,.78463697,.7903];for(let l=41;l<=51;l++)c.push(.7903+(l-40)*.005);c.forEach((v,i)=>{CPM[i+1]=v;if(c[i+1])CPM[i+1.5]=Math.sqrt((v*v+c[i+1]**2)/2)})}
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
const BIG={'2.5':'✦ Large Update · New Features ✦','1.5':''};
const NEWS=[['2.8','Release check',['Every Pokémon and form checked for release status']],
['2.7','Always fresh',['Every raid tier updates from our own robot','Pokémon seen in the game are marked released automatically']],
['2.6','Up to date',['Raid bosses now follow the event calendar automatically','Fixed released and unreleased Pokémon','Reset filters button','Clearer Raid Hour date']],
['2.5','Trainer tools',['Menu and filters now open with a button','Copy a search string for any raid boss','Today screen with raids, events and Raid Hour','Best counters from your own collection','Wishlist for the Pokémon you are hunting','Unreleased moved into the drop-down']],
['2.2','Data check',['3D buttons and a slimmer menu','Compare with full cards, IVs, levels and a summary','Tier list explains each rank','Raid damage for Plus moves','Fixed Unreleased labels']],
['2.1','Battle data',['Battle stats on every Pokémon','Compare Pokémon side by side','Every level and a CP box in the calculator','New Pokédex filters and ordered raid tiers']],
['2.0','Hebrew',['The app is now available in Hebrew']],
['1.9','Mythicals',['Permanent Mythical research is searchable','Cleaner reward cards with a gold shiny mark']],
['1.8.1','Flicker fix',['Opened cards no longer use the effects that could flash black']],
['1.8','Pokédex Ultra glow',['Card auras, inner glow and shine matched to Pokédex Ultra']],
['1.7','Full details',['Events show their full details inside the app','Reward names and pictures, with Basic and Deluxe ranks','New Team Rocket cards']],
['1.6','Shine',['Holographic cards and a glow for every category, Paradox included','Missions laid out as cards with pictures','Tidier Research, Tiers, top menu and team search']],
['1.5','<span class="massive">✦ Massive Update ✦</span>',['My teams: your own Pokémon ranked on every raid boss','Research search, filters and auto-updated Missions','Move cards, long-press tier stats, themed drop-downs','New Pokédex filters, event refresh button','Black and gold cards, evenly sized Pokémon','Rocket icons for mixed grunts']],
['1.3.1','Layout fix',['Pictures are no longer cut off','Weakness icons are visible','Updates no longer mix old and new files']],
['1.3','Refined',['New portal art on square cards','Blue aura for legacy moves, red for fusion, form and Super Mega moves','Cleaner stats and a corrected 100% CP table','Tier list with defenders, grades, filters and sorting','Team Rocket shows one trainer per screen']],
['1.2','Raid planner',['Raid bosses open a planner: solo or duo verdict, suggested team, weather, friendship, Party Power, level and trainers','Raid tiers use the game’s real raid move data, unreleased Pokémon marked','PvP cards show rank 1 IVs, level and CP','Labelled IV calculator and new patch notes page','Costume pictures no longer cover names','Pokédex Ultra background on the app and cards']],
['1.1','New look',['Pokédex Ultra cards, borders and glow','Type labels with icons','Poké Ball league icons','Shiny mark in the top corner','Stray code removed from research tasks']],
['1.0','First release',['Pokédex, raids, PvP, tiers, events, research, eggs, Team Rocket and backup']]];
function patch(){const col=['#ffb300','#22e5ff','#2ee59d','#b266ff','#ff8a1f','#ff4f9a','#ff5252','#7c9cff'].sort(()=>Math.random()-.5),ball=i=>`<i class="pb b${i}" aria-hidden="true"></i>`;
d.onchange=null;show(d,`<div class="row"><button data-close="1">Close</button></div>${NEWS.map(([v,n,l],i)=>`<h2 class="ver" style="--v:${col[i%col.length]}"><span>Version ${v}${ball(1)}${ball(2)}${ball(3)}</span> <small>${n}</small>${BIG[v]?`<em class="big">${BIG[v]}</em>`:''}</h2><div class="box"><ul>${l.map(s=>`<li>${s}</li>`).join('')}</ul></div>`).join('')}`)}
let turn=0;
async function draw(){const t=++turn,q=$('q').value.trim().toLowerCase(),set=h=>{if(t===turn)m.innerHTML=h};
$('nav').innerHTML=Object.entries(tabs).map(([k,n])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${n}</button>`).join('');
try{if(tab==='dex'){const f=sub||'all',l=P.filter(p=>!/_shadow$/.test(p.speciesId)&&(unrel||TF.dc==='unrel'||p.released!==false)&&(!q||p.speciesName.toLowerCase().includes(q)||String(p.dex)===q)&&(f==='all'||(f==='missing'?!mine[p.speciesId]?.caught:mine[p.speciesId]?.[f])));l.splice(0,l.length,...dexF([...l]));
const n=k=>Object.values(mine).filter(v=>v[k]).length;
set(pick([['all','All'],['missing','Missing'],['caught','Caught'],['shiny','Shiny'],['hundo','Hundo']],f)+`<p>${n('caught')} caught · ${n('shiny')} shiny · ${n('hundo')} hundo · <label class="k"><input type="checkbox" id="un"${unrel?' checked':''}>Unreleased</label></p>`+dexBar()+rows(l.slice(0,limit),p=>card(p))+(l.length>limit?'<div class="row"><button data-more="1">Show more</button></div>':''))}
else if(tab==='pvp'){const k=sub||'1500';set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+'<p>Loading…</p>');const r=await get(PV+`rankings/all/overall/rankings-${k}.json`);
set(pick([['1500','Great'],['2500','Ultra'],['10000','Master']],k)+rows(r.map((x,i)=>({x,i,p:P.find(p=>p.speciesId===x.speciesId)})).filter(o=>o.p&&(!q||o.x.speciesName.toLowerCase().includes(q))).slice(0,60),o=>card(o.p,`#${o.i+1} · ${o.x.score}<br>${o.x.moveset.map(v=>esc(M[v]?.name||v)).join(', ')}<span class="iv">${(v=>`Rank 1 IV <b>${v.iv}</b><span>Atk / Def / Sta</span><br>Level ${v.l} · CP ${v.cp}`)(ivs(o.p,+k))}</span>`)))}
else if(tab==='tiers')tiers(set);
else if(tab==='raids'){set('Loading…');const r=await liveRaids(await raidFeed());RB=r;set([...new Set(r.map(x=>x.tier))].sort((a,b)=>tierRank(a)-tierRank(b)).map(tr=>`<h2>${esc(tr)}</h2>`+rows(r.filter(x=>x.tier===tr),x=>`<button class="c ${aura(lookup(x.name))}" ${tint(x.types.map(y=>y.name))} data-i="${r.indexOf(x)}" data-boss="${esc(x.types.map(y=>y.name).join(' '))}" data-name="${esc(x.name)}">${lookup(x.name)&&!/ wearing /.test(x.name)?pic(art(lookup(x.name))):pic(x.image).replace('<img','<img class="big"')}<b>${esc(x.name)}</b><br><span class="ts">${x.types.map(y=>chip(y.name)).join('')}</span><br><span class="w">Weak to<br>${weak(x.types.map(y=>y.name))}</span><small>100%: ${x.combatPower?.normal?.max??'?'} / ${x.combatPower?.boosted?.max??'?'}</small>${x.canBeShiny?shine:''}</button>`)).join(''))}
else if(tab==='events'){set('Loading…');const r=await (await fetch(SD+'events.min.json?'+Date.now(),{cache:'no-store'})).json(),now=Date.now();
EV=r.filter(e=>!e.end||new Date(e.end)>now).sort((a,b)=>new Date(a.start)-new Date(b.start));
const part=(n,on)=>{const h=EV.map((e,i)=>(!e.start||new Date(e.start)<=now)===on?`<button class="ev" data-ev="${i}">${pic(e.image)}<span><b>${esc(e.name)}</b><small>${esc(e.heading)}</small><em>${left(e)}</em></span></button>`:'').join('');return h&&`<h2 class="eh">${n}${on?'<button data-fresh="1">⟳ Refresh</button>':''}</h2>${on?`<small>Updated ${new Date().toLocaleTimeString()}</small>`:''}<div class="evs">${h}</div>`};
set(part('Happening now',true)+part('Coming up',false)||'No current events. Check back later.')}
else{const k=sub||'research',head=pick([['research','Research'],['eggs','Eggs'],['rocket','Rocket'],['team','My teams'],['backup','Backup'],['news','Patch notes']],k);set(head+'Loading…');
if(k==='news'){set(head+'<div class="row"><button data-notes="1">Open patch notes</button></div>');return patch()}
if(k==='backup')return set(head+'<p>Your checklist stays on this device.</p><div class="row"><button data-exp="1">Back up</button><button data-imp="1">Restore</button></div>');
if(k==='research')await research(head,set)
else if(k==='team')teams(head,set)
else if(k==='eggs'){const r=await get(SD+'eggs.min.json');set(head+[...new Set(r.map(x=>x.eggType))].map(e=>`<h2>${esc(e)}</h2>`+rows(r.filter(x=>x.eggType===e),x=>tile(x))).join(''))}
else{RK=await get(SD+'rocketLineups.min.json');rocket(head,set)}}}
catch(e){console.error(e);set('Couldn’t load this data. Check your connection and try again.<div class="row"><button onclick="location.reload()">Try again</button></div>')}}
let EV=[];
const when=s=>s?new Date(s).toLocaleString([],{weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):'To be announced';
const left=e=>{const on=!e.start||new Date(e.start)<=Date.now(),t=on?e.end:e.start;if(!t)return'Time to be announced';const h=Math.max(1,Math.round((new Date(t)-Date.now())/36e5));return(on?'Ends in ':'Starts in ')+(h<48?h+' h':Math.round(h/24)+' days')};
async function eventMore(e){MS??=await fetch('missions.json?'+Date.now()).then(r=>r.ok?r.json():null).catch(()=>null);const el=$('evx');if(!el)return;const pg=MS?.pages?.[e.link];
el.innerHTML=(pg?pg.map(([t,l])=>`<details class="box" open><summary>${esc(t)}</summary>${mission(l)}</details>`).join(''):'<p>Full details are not collected yet.</p>')+(e.link?`<a href="${esc(e.link)}" target="_blank" rel="noopener">Source: Leek Duck</a>`:'')}
function openEvent(e){setTimeout(()=>{$('d').querySelector('h2')?.parentNode.insertAdjacentHTML('beforeend','<div id="evx">Loading details…</div>');eventMore(e)});const x=e.extraData||{},s=x.spotlight,c=x.communityday,b=x.raidbattles,list=(n,a)=>a?.length?`<h3>${n}</h3>`+rows(a,v=>tile(v)):'';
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
${l.length?'':'<p>Nothing matches these filters.</p>'}${l.slice(0,limit).map(x=>`<button class="tr ${aura(x.p)}" data-g="${x.g}" data-id="${x.p.speciesId}"><span class="g">${x.g}</span><img alt="" loading="lazy" src="${art(x.p)}"><span><b>${esc(x.p.speciesName)}</b>${x.p.released===false?' <i class="un" style="display:inline">Unreleased</i>':''}<span>${types(x.p).map(icon).join('')}</span><small>Atk ${x.p.baseStats.atk} · Def ${x.p.baseStats.def} · HP ${x.hp} · DPS ${x.dps.toFixed(1)}</small><small>${x.o.a.name} + ${x.o.b.name}${(x.p.extraChargedMoves||[]).map(i=>` · Super Mega: ${mname(i)}`).join('')}</small></span></button>`).join('')}
${l.length>limit?'<button data-more="1">Show more</button>':''}`)}
document.addEventListener('change',e=>{const k=e.target.dataset?.tf;if(k){TF[k]=e.target.value;limit=60;draw()}});
/* Team Rocket: one trainer at a time */
let RK=[],rk=0;
const tname=g=>g.type?g.type[0].toUpperCase()+g.type.slice(1)+(RK.filter(t=>t.type===g.type).length>1?(/female/i.test(g.name)?' ♀':' ♂'):''):g.name.replace(/ ?Grunt/i,'');
function counterFor(list,used){const sc=new Map();for(const x of list){const ts=x.types?.map(t=>t.name||t)||(lookup(x.name)?types(lookup(x.name)):[]),l=best(ts.map(t=>t.toLowerCase()),null,40,{},false),top=l[0]?.s||1;for(const o of l){const c=sc.get(o.p)||{o,s:0};c.s+=o.s/top;sc.set(o.p,c)}}
return[...sc.values()].sort((a,b)=>b.s-a.s).map(c=>c.o).find(o=>!used.has(o.p.dex)&&!/_(mega|primal)/.test(o.p.speciesId))}
function rocket(head,set){const g=RK[rk],slots=[g.firstPokemon,g.secondPokemon,g.thirdPokemon],used=new Set();
const card=(p,name,img,ts,note)=>`<button class="c ${aura(p)}" ${tint(ts)}${p?` data-id="${p.speciesId}"`:''}>${pic((p&&art(p))||img)}<b>${esc(name)}</b><span class="ts">${ts.map(chip).join('')}</span><span class="w">Weak to ${weak(ts)}</span><small>${note}</small></button>`;
const foe=x=>{const p=lookup(x.name),ts=(x.types?.map(t=>t.name||t)||(p?types(p):[])).map(t=>t.toLowerCase());return card(p,x.name,x.image,ts,x.isEncounter?'Can be caught':'')};
const team=pveOK?slots.map(l=>{const o=l?.length&&counterFor(l,used);if(o)used.add(o.p.dex);return o}):[];
set(head+`<div class="pickr">${RK.map((t,i)=>`<button data-r="${i}" class="${i===rk?'on':''}">${t.type?icon(t.type):/grunt/i.test(t.name)?'<span class="mix">Mixed</span>':''}${esc(tname(t))}</button>`).join('')}</div>
<h2>${g.type?icon(g.type)+' ':''}${esc(g.name)}</h2>${slots.map((l,i)=>`<h3>Slot ${i+1}</h3><div class="grid rk">${(l||[]).map(foe).join('')}</div>`).join('')}
<h3>Suggested counters</h3><div class="grid rk">${team.map((o,i)=>o?card(o.p,o.p.speciesName,'',types(o.p),`Slot ${i+1}: ${esc(o.a.name)} + ${esc(o.b.name)}`):'').join('')||'<p>Counters appear once move data has loaded.</p>'}</div>`)}
function openCard(p){const own=mine[p.speciesId]||{},ts=types(p),eff=f=>Object.keys(X).map(a=>[a,mult(a,ts)]).filter(([,v])=>f(v)).map(([a])=>chip(a)).join('')||'None',mv=l=>(l||[]).map(i=>moveRow(p,i)).join(''),opt=[...Array(16).keys()].reverse().map(i=>`<option>${i}</option>`).join('');
show(d,`<div class="row"><button data-close="1">Close</button></div><div class="c ${aura(p)}" ${tint(types(p))}><img alt="" src="${art(p)}"><h2>#${p.dex} ${esc(p.speciesName)}</h2>${ts.map(chip).join('')}</div>
<div class="box">${['caught','shiny','hundo','shadow'].map(k=>`<label class="k"><input type="checkbox" data-own="${k}"${own[k]?' checked':''}>${k[0].toUpperCase()+k.slice(1)}</label>`).join('')}</div>
<div class="box"><div class="stats"><div>Attack<b>${p.baseStats.atk}</b></div><div>Defense<b>${p.baseStats.def}</b></div><div>Stamina<b>${p.baseStats.hp}</b></div></div>
<table class="cp"><tr><td colspan="2"><b>100% CP (15/15/15)</b></td></tr>${[['Research reward (Lv 15)',15],['Raid catch (Lv 20)',20],['Raid, weather boost (Lv 25)',25],['Level 40',40],['Level 50',50]].map(([n,l])=>`<tr><td>${n}</td><td>${cp(p,l)}</td></tr>`).join('')}</table></div>
<div class="box"><b>Battle stats</b>${stats(p)||"<p>No move data for this Pokémon yet.</p>"}</div>
<div class="box"><button data-cmp="${p.speciesId}">Add to Compare</button></div>
<div class="box"><b>Weak to</b><br>${eff(v=>v>1)}<br><b>Resists</b><br>${eff(v=>v<1)}</div>
<div class="box"><span class="mv leg key">Legacy / Elite TM</span><span class="mv fus key">Fusion, form or Super Mega</span><br><b>Fast moves</b>${mv(p.fastMoves)}<b>Charged moves</b>${mv(p.chargedMoves)}${mv(p.extraChargedMoves)}</div>
<div class="box"><b>CP and IV calculator</b><div class="ivg"><label>Level<select id="lv">${Object.keys(CPM).map(Number).sort((a,b)=>a-b).map(l=>`<option value="${l}"${l===20?' selected':''}>${l}</option>`).join('')}</select></label><label>Your CP<input id="mycp" type="number" inputmode="numeric"></label><label>Attack<select id="ia">${opt}</select></label><label>Defense<select id="ib">${opt}</select></label><label>Stamina<select id="ic">${opt}</select></label></div><p id="out"></p></div>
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
$('res').innerHTML=`<div class="box verdict"><b>${need===1?'Can be soloed':need===2?'Can be duoed':`Needs about ${need} trainers`}</b><br>With ${have}: ${one*have>=hp?`win in about ${Math.ceil(hp/(dps*.85*have))} s`:'not enough damage in time'}<br><small>Estimate. Dodging, lag, faints and boss moves can change it.</small></div>${myBox(t,bd)}<h3>Best counters overall</h3>${counters(team)}`};
d.oninput=run;run()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
if(s.tab){tab=s.tab;sub='';limit=60;draw()}else if(s.sub){sub=s.sub;draw()}else if(s.more){limit+=60;draw()}else if(s.id)openCard(P.find(p=>p.speciesId===s.id));else if(s.r!==undefined){rk=+s.r;draw()}else if(s.boss!==undefined)boss(RB[s.i]);else if(s.notes)patch();else if(s.ev)openEvent(EV[s.ev]);else if(s.close)b.closest('dialog').close();
else if(s.exp){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...mine,_teams:TM})]));a.download='pokedex-go-backup.json';a.click()}
else if(s.imp){const i=document.createElement('input');i.type='file';i.onchange=async()=>{try{const v=JSON.parse(await i.files[0].text());if(!v||typeof v!=='object'||Array.isArray(v))throw 0;if(Array.isArray(v._teams)){keep('teams',v._teams);TM=v._teams}delete v._teams;if(confirm('Replace your checklist with this backup?')){keep('mine',v);location.reload()}}catch(x){alert('That is not a backup file.')}};i.click()}});
document.addEventListener('change',e=>{if(e.target.id==='un'){unrel=e.target.checked;draw()}});
$('q').oninput=()=>{limit=60;if(tab!=='pvp')tab='dex';draw()};
/* long press: quick view */
const qv=document.body.appendChild(document.createElement('dialog'));let hold,held=false,at;
const stop=()=>clearTimeout(hold);
document.addEventListener('pointerdown',e=>{held=false;stop();const b=e.target.closest('[data-id]');if(!b)return;at=[e.clientX,e.clientY];hold=setTimeout(()=>{const p=P.find(p=>p.speciesId===b.dataset.id);if(!p)return;held=true;show(qv,`<div class="c ${aura(p)}" ${tint(types(p))}><img alt="" src="${art(p)}"><h2>#${p.dex} ${esc(p.speciesName)}</h2>${types(p).map(chip).join('')}<p>Weak to<br>${weak(types(p))}</p><p>Max CP ${cp(p,50)}</p>${tab==='tiers'?stats(p):''}</div><div class="row"><button data-close="1">Close</button></div>`,p)},450)});
document.addEventListener('pointermove',e=>{if(at&&Math.hypot(e.clientX-at[0],e.clientY-at[1])>10)stop()});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,stop));
document.addEventListener('click',e=>{if(held){held=false;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('keydown',()=>held=false);
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input'))e.preventDefault()});
document.addEventListener('dragstart',e=>e.preventDefault());
fetch('https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/pokemon.csv').then(r=>r.ok?r.text():'').then(t=>{t.split('\n').forEach(l=>{const[i,n]=l.split(',');F[n]=i});if(P.length)draw()}).catch(()=>{});
loadPve();
get(PV+'gamemaster.json').then(g=>{P=g.pokemon.sort((a,b)=>a.dex-b.dex);fixReleased();markSeen();g.moves.forEach(x=>M[x.moveId]=x);draw()}).catch(()=>m.textContent='Couldn’t load the game data. Connect to the internet and reload.');

/* ===== v1.5 ===== */
/* every picture trimmed of empty space, so all Pokémon fill the same box */
const TRIM={};
function trim(img){const u=img.currentSrc||img.src;if(!img.closest('.c,.mini,.tr,.rw')||u.startsWith('data:'))return;
(TRIM[u]??=new Promise(ok=>{const i=new Image();i.crossOrigin='anonymous';i.onerror=()=>ok(u);i.onload=()=>{try{const w=200,h=Math.round(200*i.height/i.width),c=document.createElement('canvas'),x=c.getContext('2d');c.width=w;c.height=h;x.drawImage(i,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;
for(let y=0;y<h;y++)for(let X=0;X<w;X++)if(d[(y*w+X)*4+3]>20){a=Math.min(a,X);e=Math.max(e,X);b=Math.min(b,y);f=Math.max(f,y)}
const o=document.createElement('canvas');o.width=e-a+1;o.height=f-b+1;o.getContext('2d').drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);ok(o.toDataURL())}catch(_){ok(u)}};i.src=u})).then(s=>{if(s!==u)img.src=s})}
document.addEventListener('load',e=>{if(e.target.tagName==='IMG')trim(e.target)},true);
/* themed drop-downs in place of the Android picker */
const pop=document.body.appendChild(document.createElement('dialog'));pop.id='pop';
function themed(){document.querySelectorAll('select[data-tf]:not([hidden])').forEach(s=>{s.hidden=true;const b=document.createElement('button');b.className='dd';const t=s.value,o=s.selectedOptions[0];b.innerHTML=(C[t]?icon(t):'')+esc(o?.text||'')+' ▾';if(C[t])b.style.borderColor=C[t];
b.onclick=()=>{pop.innerHTML=`<div class="opts">${[...s.options].map(o=>`<button data-v="${o.value}"${C[o.value]?` style="--t:${C[o.value]};border-color:var(--t);box-shadow:0 0 8px var(--t)"`:''}>${C[o.value]?icon(o.value):''}${esc(o.text)}</button>`).join('')}</div>`;pop.onclick=e=>{const x=e.target.closest('[data-v]');if(x){s.value=x.dataset.v;s.dispatchEvent(new Event('change',{bubbles:true}))}pop.close()};pop.showModal()};s.after(b)})}
const sel=(id,list)=>`<select data-tf="${id}">${list.map(([v,n])=>`<option value="${v}"${(TF[id]||'')===v?' selected':''}>${n}</option>`).join('')}</select>`;
const TYPES=()=>Object.keys(C).map(t=>[t,t[0].toUpperCase()+t.slice(1)]);
/* Pokédex filters */
const GEN=[0,151,251,386,493,649,721,809,905,1025];
const dexBar=()=>`<div class="flt">${sel('t1',[['','Type'],...TYPES()])}${sel('ma',mins('attack'))}${sel('md',mins('defense'))}${sel('ms',mins('stamina'))}${sel('gen',[['','All generations'],...GEN.slice(1).map((g,i)=>[String(i+1),'Generation '+(i+1)])])}${sel('dc',[['','All Pokémon'],['unrel','Unreleased'],['legendary','Legendary'],['mythical','Mythical'],['ultrabeast','Ultra Beast'],['mega','Mega / Primal']])}${sel('ds',[['','Sort: number'],['atk','Sort: attack'],['def','Sort: defense'],['hp','Sort: stamina'],['dps','Sort: DPS'],['edps','Sort: Effective DPS'],['tdo','Sort: TDO'],['dmg','Sort: move damage'],['spd','Sort: attack speed'],['name','Sort: name'],['cp','Sort: Max CP']])}</div>`;
function dexF(l){const{t1,t2,gen,dc,ds,ma,md,ms}=TF;l=l.filter(p=>(!t1||types(p).includes(t1))&&(!ma||p.baseStats.atk>=+ma)&&(!md||p.baseStats.def>=+md)&&(!ms||p.baseStats.hp>=+ms)&&(dc!=='unrel'||p.released===false)&&(!gen||p.dex>GEN[gen-1]&&p.dex<=GEN[gen])&&(!dc||dc==='unrel'||(dc==='mega'?/_(mega|primal)/.test(p.speciesId):(p.tags||[]).includes(dc))));
return ds==='name'?l.sort((a,b)=>a.speciesName.localeCompare(b.speciesName)):ds==='cp'?l.sort((a,b)=>cp(b,50)-cp(a,50)):SK[ds]?l.sort((a,b)=>SK[ds](b)-SK[ds](a)):l}
/* move cards */
let PVM={};
moveRow=(p,i)=>{const m=M[i],plus=(p.extraChargedMoves||[]).includes(i),k=plus||FUSE.includes(i)?'fus':[...(p.eliteMoves||[]),...(p.legacyMoves||[])].includes(i)?'leg':'';
return`<button class="mv ${k}" data-mv="${i}" data-of="${p.speciesId}">${m?chip(m.type):''}<span>${esc(m?.name||i)}${plus?' <small>Super Mega</small>':''}</span></button>`};
function moveCard(i,id){const m=M[i]||{},p=P.find(x=>x.speciesId===id),r=mv(i),fast=(p.fastMoves||[]).includes(i);
const plus=(p.extraChargedMoves||[]).includes(i),lv=plus?`<div class="box"><b>Damage by Mega Level</b><table class="cp">${[['Base',1],['High',1.1],['Max',1.2],['Super Max',1.3]].map(([n,x])=>`<tr><td>${n} ×${x}</td><td>Raid ${PLUS[m.name]?Math.round(PLUS[m.name]*x*10)/10:r?.power?Math.round(r.power*x):'?'} · PvP ${m.power?Math.round(m.power*x*10)/10:'?'}</td></tr>`).join('')}</table>${PLUS[m.name]||r?.power?'':'<small>Raid base damage is not published.</small>'}</div>`:'';
const how=i==='DRAGON_ASCENT'?'Use a Meteorite. It comes from Rayquaza research during events, or rarely from Mega Rayquaza raids. Not an Elite TM.':(p.extraChargedMoves||[]).includes(i)?'Super Mega Evolution move.':FUSE.includes(i)?'Comes from a fusion, form change or special item, not a normal TM.':(p.eliteMoves||[]).includes(i)?'Elite TM, or a limited event.':(p.legacyMoves||[]).includes(i)?'Legacy move: not available from a normal TM.':`Normal ${fast?'Fast':'Charged'} TM, catching or evolving.`;
const rows=a=>`<table class="cp">${a.map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>`;
pop.onclick=null;pop.innerHTML=`<h2>${esc(m.name||i)}</h2>${chip(m.type||'normal')}${lv}<div class="box"><b>Raids and gyms</b>${r&&r.power?rows([['Damage',r.power],['Duration',r.t+' s'],['Energy',(r.e>0?'+':'')+r.e],['DPS',(r.power/r.t).toFixed(1)]]):(PLUS[m.name]?'<br>See Damage by Mega Level.':'<br>No raid numbers published.')}<br><b>PvP</b>${rows([['Damage',m.power??'?'],['Energy',fast?'+'+(m.energyGain??'?'):'-'+(m.energy??'?')],...(fast?[['Turns',m.turns??(m.cooldown||0)/500]]:[]),...(m.buffApplyChance?[['Effect chance',Math.round(m.buffApplyChance*100)+'%'],['Stat change (Atk / Def)',(m.buffs||[]).join(' / ')+' '+(m.buffTarget==='self'?'user':'opponent')]]:[])])}<p><b>How to get it on ${esc(p.speciesName)}:</b> ${how}</p></div><button onclick="pop.close()">Close</button>`;pop.showModal()}
/* long press stats */
function stats(p){const o=attack(p,{}),L=.7903,hp=Math.floor((p.baseStats.hp+15)*L),def=(p.baseStats.def+15)*L*(/_shadow$/.test(p.speciesId)?5/6:1),tdo=o.dps*hp*def/900,er=Math.pow(o.dps**3*tdo,.25),ed=6*tdo/(6*tdo/o.dps+10);
return o.s?`<table class="cp">${[['DPS',o.dps.toFixed(2)],['TDO',tdo.toFixed(0)],['ER (rating)',er.toFixed(1)],['eDPS',ed.toFixed(1)],['Attack / Defense / HP',`${p.baseStats.atk} / ${p.baseStats.def} / ${hp}`],['Max CP (Lv 50)',cp(p,50)],['Best moves',o.a.name+' + '+o.b.name]].map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table><small>Calculated by this app: level 40, 15/15/15, boss defense 180. eDPS assumes six of these and a 10 s rejoin. Other sites use other formulas.</small>`:''}
/* team builder */
let TM=load('teams',[{n:'Team 1',l:[]}]),tc=0;const saveT=()=>keep('teams',TM);
const own=(e,def,bd)=>{const p=P.find(x=>x.speciesId===e.id);if(!p)return null;const q={...p,fastMoves:[e.f],chargedMoves:[e.c]};return{p,e,...attack(q,{def,bd,cpm:LV.find(v=>v[0]===e.lv)?.[1]})}};
const myTeam=(def,bd)=>TM.flatMap(t=>t.l.map(e=>({...own(e,def,bd),team:t.n}))).filter(x=>x.s).sort((a,b)=>b.s-a.s);
function myBox(def,bd){const l=myTeam(def,bd).slice(0,12);return`<h3>Your best team</h3>${l.length?l.map((x,i)=>`<div class="mv rw"><b>${i+1}</b>${pic(art(x.p))}<span>${esc(x.p.speciesName)}<small> Lv ${x.e.lv} · ${esc(x.team)}<br>${esc(x.a.name)} + ${esc(x.b.name)} · DPS ${x.dps.toFixed(1)}${i<6?' · in best 6':''}</small></span></div>`).join(''):'<p>Add your Pokémon under More → My teams.</p>'}`}
function teams(head,set){const t=TM[tc]||TM[tc=0],opt=(p,l)=>(l||[]).map(i=>`<option value="${i}">${esc(M[i]?.name||i)}</option>`).join('');
set(head+`<div class="pickr">${TM.map((x,i)=>`<button data-tm="${i}" class="${i===tc?'on':''}">${esc(x.n)}</button>`).join('')}<button data-ta="new">+ Team</button></div><div class="row"><button data-ta="ren">Rename</button><button data-ta="del">Delete</button></div>
<div class="box"><input id="ta" placeholder="Pokémon name" autocomplete="off"><div id="sg"></div><div id="tf"></div></div>
<p>${t.l.length} Pokémon</p>${t.l.map((e,i)=>{const p=P.find(x=>x.speciesId===e.id);return p?`<div class="mv rw">${pic(art(p))}<span>${esc(p.speciesName)}<small> Lv ${e.lv}<br>${esc(M[e.f]?.name||e.f)} + ${esc(M[e.c]?.name||e.c)}</small></span><button data-rm="${i}">✕</button></div>`:''}).join('')}`);
$('ta').oninput=()=>{suggest();const p=P.find(x=>x.speciesName.toLowerCase()===$('ta').value.trim().toLowerCase());$('tf').innerHTML=p?`<select id="ff">${opt(p,p.fastMoves)}</select><select id="fc">${opt(p,p.chargedMoves)}</select><label>Level <input id="fl" type="number" min="1" max="50" step=".5" value="40"></label><button data-add="${p.speciesId}">Add to team</button>`:''}}
/* research and missions */
let rq='',rt='',rm='field',RS=[],MS=null;
async function research(head,set){const bar=`<div class="row"><button data-rm2="field" class="${rm==='field'?'on':''}">Field Research</button><button data-rm2="mis" class="${rm==='mis'?'on':''}">Missions</button></div><input id="rq" placeholder="Search task or Pokémon" value="${esc(rq)}">`;
if(rm==='field'){RS=await get(SD+'research.min.json');set(head+bar+`<div class="pickr">${['','Catch','Throw','Battle','Spin','Evolve','Power'].map(k=>`<button data-rt="${k}" class="${rt===k?'on':''}">${k||'All'}</button>`).join('')}</div><div id="rl"></div>`)}
else{MS??=await fetch('missions.json?'+Date.now()).then(r=>r.ok?r.json():null).catch(()=>null);set(head+bar+(MS?.items?.length?`<small>Read from Leek Duck event pages. Updated ${new Date(MS.updated).toLocaleString()}.</small><div id="rl"></div>`:'<p>No missions file yet. It appears after the GitHub robot’s first run.</p>'))}
const list=()=>{const q=rq.toLowerCase(),el=$('rl');if(!el)return;el.innerHTML=rm==='field'?RS.filter(x=>(!rt||new RegExp(rt,'i').test(x.text))&&JSON.stringify([x.text,(x.rewards||[]).map(w=>w.name)]).toLowerCase().includes(q)).map(x=>`<details class="box"><summary>${esc(x.text)}<span class="rw">${(x.rewards||[]).slice(0,4).map(w=>pic(w.image)).join('')}</span></summary><div class="row">${(x.rewards||[]).map(w=>tile(w)).join('')}</div></details>`).join('')||'<p>No match.</p>':[...MS.items.filter(x=>JSON.stringify(x).toLowerCase().includes(q)).map(x=>`<details class="box"><summary>${esc(x.title)}<br><small>${esc(x.event)}</small></summary>${mission(x.lines)}<a href="${esc(x.link)}" target="_blank" rel="noopener">Source: Leek Duck</a></details>`),...PERM.filter(x=>JSON.stringify(x).toLowerCase().includes(q)).map(permCard)].join('')||'<p>No match.</p>'};
list();if($('rq'))$('rq').oninput=e=>{rq=e.target.value;list()}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
if(s.mv)moveCard(s.mv,s.of);else if(s.rm2){rm=s.rm2;draw()}else if(s.rt!==undefined){rt=s.rt;draw()}else if(s.tm){tc=+s.tm;draw()}
else if(s.ta){if(s.ta==='new'){TM.push({n:'Team '+(TM.length+1),l:[]});tc=TM.length-1}else if(s.ta==='ren'){const n=prompt('Team name',TM[tc].n);if(n)TM[tc].n=n.slice(0,20)}else if(confirm('Delete this team?')){TM.splice(tc,1);if(!TM.length)TM=[{n:'Team 1',l:[]}];tc=0}saveT();draw()}
else if(s.add){TM[tc].l.push({id:s.add,f:$('ff').value,c:$('fc').value,lv:+$('fl').value||40});saveT();draw()}else if(s.rm){TM[tc].l.splice(+s.rm,1);saveT();draw()}else if(s.fresh)draw()});
new MutationObserver(themed).observe(document.body,{childList:true,subtree:true});
/* coming back to Events fetches again */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tab==='events')draw()});

/* team name suggestions with pictures */
function suggest(){const q=$('ta').value.trim().toLowerCase(),el=$('sg');if(!el)return;const l=q?P.filter(p=>p.speciesName.toLowerCase().includes(q)):[];
el.innerHTML=l.some(p=>p.speciesName.toLowerCase()===q)?'':l.slice(0,8).map(p=>`<button class="sg ${aura(p)}" data-sg="${esc(p.speciesName)}">${pic(art(p))}<span>${esc(p.speciesName)}</span>${types(p).map(icon).join('')}</button>`).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(b){$('ta').value=b.dataset.sg;$('ta').oninput()}});
/* mission text laid out as steps, tasks and reward chips */
const ITEM=['Poké Ball','Great Ball','Ultra Ball','Lucky Egg','Rare Candy','Razz Berry','Pinap Berry','Nanab Berry'];
function tidy(lines){const out=[];let shiny=false;for(const l of lines){
if(typeof l!=='string'||!l.startsWith('IMG|')){out.push(l);continue}
const[,alt,src]=l.split('|');if(/^shiny/i.test(alt)){shiny=true;continue}
const m=alt.match(/^(?:pokemon icon |pm)(\d+)/i);if(!m){out.push(l);continue}
const p=P.find(p=>p.dex===+m[1]);if(p)out.push({dex:p,src})}
const res=[];for(let i=0;i<out.length;i++){const l=out[i];if(!l.dex){res.push(l);continue}
let j=i+1;const named=typeof out[j]==='string'&&lookup(out[j]);
if(!named)res.push({n:l.dex.speciesName,src:art(l.dex)})}
return{res,shiny:new Set(lines.flatMap((l,i)=>/^IMG\|shiny/i.test(l)?lines.slice(i+1,i+4):[]))}}
function mission(lines){const T=tidy(lines);lines=T.res;let h='',card=null,qty='',text='';
const tk=[];for(let i=0;i<lines.length;i++){const l=lines[i];if(typeof l!=='string'||!l.startsWith('IMG|')){tk.push(l);continue}
const[,alt,src]=l.split('|');let n=alt;while(typeof lines[i+1]==='string'&&(lines[i+1].toLowerCase().startsWith(alt.toLowerCase())||/^×/.test(lines[i+1]))){const x=lines[++i];n=/^×/.test(x)?n.replace(/ ×.*/,'')+' '+x:x}tk.push({n,src})}
lines=tk;
const flushT=()=>{if(text)h+=`<p>${esc(text)}</p>`;text=''},flushC=()=>{if(qty&&card)card.r.push(`<span class="rc">${esc(qty)}</span>`);qty='';if(card){const two=/^Rank/.test(card.t)&&card.r.length===2;h+=`<div class="tk"><b>${esc(card.t)}</b><div>${card.r.map((x,i)=>two?`<span class="trk${i}"><small>${i?'Deluxe':'Basic'}</small>${x}</span>`:x).join('')}</div></div>`}card=null},
chip=(n,img,id)=>{const sh=T.shiny.has(n),x=`<span class="rc${id?' mon':''}"${id?` data-id="${id}"`:''}>${img?`<img alt="" loading="lazy" src="${esc(img)}" onerror="this.remove()">`:''}${esc(n)}${qty?' '+esc(qty):''}${sh?'<i class="sh2" title="Can be shiny">✦</i>':''}</span>`;qty='';flushT();if(!card)card={t:'Rewards',r:[]};card.r.push(x)};
lines=lines.slice();for(let i=0;i+2<lines.length;i++)if(/^×/.test(lines[i])&&lines[i+2]===lines[i])lines.splice(i+2,1);
for(let i=0;i<lines.length;i++){const l=lines[i];
if(l.n){const p=lookup(l.n);chip(l.n,l.src,p&&p.speciesId);continue}
if(l==='RANK'){flushC();flushT();card={t:'Rank '+lines[++i],r:[]};continue}
if(/^(Detailed|Compact)$/.test(l))continue;
if(l==='STEP'){flushC();flushT();h+=`<h3>Step ${esc(lines[++i]||'')}</h3>`;continue}
if(/^×/.test(l)){if(qty&&card)card.r.push(`<span class="rc">${esc(qty)}</span>`);qty=l;continue}
if(/^rewards?$/i.test(l)){flushC();flushT();card={t:'Step rewards',r:[]};continue}
if(/^(rank|basic|deluxe)$/i.test(l)){flushC();flushT();continue}
if(/^\d{1,3}$/.test(l)){flushC();flushT();h+=`<h3>Rank ${l}</h3>`;continue}
if(/^\d+ PTS$/i.test(l)){chip(l);continue}
if(l.length<90&&/^(Catch|Make|Use|Spin|Win|Hatch|Send|Earn \d|Evolve|Power|Walk|Take|Transfer|Complete \d|Trade|Battle|Defeat|Purify|Explore)\b/.test(l)&&!/\.$/.test(l)){flushC();flushT();card={t:l,r:[]};continue}
const p=l.length<40&&lookup(l);if(p){chip(l,art(p),p.speciesId);continue}
const it=ITEM.find(n=>l===n||l===n+'s');if(it){chip(l,`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${it.toLowerCase().replace('é','e').replace(/ /g,'-')}.png`);continue}
if(qty){chip(l);continue}
flushC();if(text&&(/^[.,;)(]/.test(l)||(text.length>30&&!/[.!?:]$/.test(text))))text+=(/^[.,;)]/.test(l)?'':' ')+l;else{flushT();text=l}}
flushC();flushT();return`<div class="ms">${h}</div>`}

/* permanent research that no current event page lists */
const W='https://pokemongo.fandom.com/wiki/List_of_Special_Research_tasks';
const PERM=[['Mew','A Mythical Discovery','Level 15'],['Celebi','A Ripple in Time','Level 18'],['Meloetta','Finding Your Voice','Level 27'],['Shaymin','Grass and Gratitude','Level 24'],['Zygarde','From A to Zygarde','Level 7'],['Meltan',"Let's GO, Meltan",'After a medal, see the guide'],['Spiritomb','A Spooky Message','See the guide'],['Jirachi','Jirachi Special Research','See the guide'],['Victini','Victini Special Research','See the guide'],['Genesect','Genesect Special Research','See the guide']];
const permCard=([n,t,u])=>{const p=P.find(p=>p.speciesName===n)||P.find(p=>p.speciesName.startsWith(n+' '));return`<details class="box perm"><summary>${p?pic(art(p)):''}<span>${esc(t)}<small>${esc(n)}, permanent research</small></span></summary><p>Unlocks: ${esc(u)}</p>${p?`<button data-id="${p.speciesId}">View ${esc(n)}</button>`:''}<a href="${W}" target="_blank" rel="noopener">Tasks and rewards</a></details>`};

/* Hebrew: translates the app's own text on screen. Pokémon, move, event and mission text stays English. */
const HE=(()=>{const o={};`Pokédex=פוקידע|Raids=פשיטות|Tiers=דירוגים|Events=אירועים|More=עוד|All=הכול|Missing=חסרים|Caught=נתפסו|Shiny=שייני|Hundo=מושלם (100%)|Shadow=צל|Great=גדולה|Ultra=אולטרה|Master=מאסטר|Research=מחקר|Eggs=ביצים|Rocket=צוות רוקט|My teams=הקבוצות שלי|Backup=גיבוי|Patch notes=מה חדש|Field Research=מחקר שטח|Missions=משימות|Catch=תפיסה|Throw=זריקה|Battle=קרב|Spin=סיבוב|Evolve=התפתחות|Power=חיזוק|Search name or number=חיפוש לפי שם או מספר|Search task or Pokémon=חיפוש משימה או פוקימון|Pokémon name=שם הפוקימון|Unreleased=טרם שוחרר|Close=סגירה|Show more=הצגת עוד|Loading…=טוען…|Loading details…=טוען פרטים…|Weak to=חלש מול|Resists=עמיד מול|Level=רמה|Lv=רמה|⟳ Refresh=⟳ רענון|Open patch notes=פתיחת מה חדש|Your checklist stays on this device.=הרשימה שלך נשמרת במכשיר הזה.|Back up=גיבוי|Restore=שחזור|Full details are not collected yet.=הפרטים המלאים עדיין לא נאספו.|Source: Leek Duck=מקור: Leek Duck|Bonus:=בונוס:|Bonuses=בונוסים|Has event field research.=כולל מחקר שטח של האירוע.|Read the full event details=לפרטי האירוע המלאים|Tier list=טבלת דירוג|Include unreleased=כולל כאלה שטרם שוחררו|Nothing matches these filters.=אין תוצאות לסינון הזה.|Mixed=מעורב|Suggested counters=יריבים מומלצים|Counters appear once move data has loaded.=היריבים המומלצים יופיעו כשנתוני המהלכים ייטענו.|Attack=התקפה|Defense=הגנה|Stamina=סיבולת|100% CP (15/15/15)=CP ב־100% (15/15/15)|Research reward (Lv 15)=פרס מחקר (רמה 15)|Raid catch (Lv 20)=תפיסה מפשיטה (רמה 20)|Raid, weather boost (Lv 25)=פשיטה עם בונוס מזג אוויר (רמה 25)|Level 40=רמה 40|Level 50=רמה 50|Legacy / Elite TM=מהלך ישן / Elite TM|Fusion, form or Super Mega=איחוד, צורה או סופר מגה|Fast moves=מהלכים מהירים|Charged moves=מהלכים טעונים|CP and IV calculator=מחשבון CP ו־IV|Best raid counters=היריבים הטובים ביותר בפשיטה|Best counters overall=היריבים הטובים ביותר|Boss CP=CP של הבוס|100% catch CP=CP בתפיסה ב־100%|Max CP=CP מרבי|Your best team=הקבוצה הטובה ביותר שלך|+ Team=+ קבוצה|Rename=שינוי שם|Delete=מחיקה|Add to team=הוספה לקבוצה|Add your Pokémon under More → My teams.=אפשר להוסיף פוקימונים דרך עוד ← הקבוצות שלי.|No match.=אין תוצאות.|Tasks and rewards=משימות ופרסים|Rewards=פרסים|Step rewards=פרסי השלב|Basic=בסיסי|Deluxe=דלוקס|All categories=כל הקטגוריות|Mega / Primal=מגה / פריימל|Legendary=אגדי|Mythical=מיתי|Ultra Beast=אולטרה ביסט|Paradox=פרדוקס|Pseudo=פסאודו־אגדי|Unreleased only=רק כאלה שטרם שוחררו|Attackers=תוקפים|Gym defenders=מגיני מכון|All types=כל הסוגים|Sort: tier=מיון: דירוג|Sort: damage=מיון: נזק|Sort: bulk=מיון: עמידות|Sort: HP=מיון: HP|Sort: number=מיון: מספר|Sort: name=מיון: שם|Sort: Max CP=מיון: CP מרבי|Type 1=סוג 1|Type 2=סוג 2|All generations=כל הדורות|All Pokémon=כל הפוקימונים|Normal=רגיל|Fire=אש|Water=מים|Electric=חשמל|Grass=עשב|Ice=קרח|Fighting=לחימה|Poison=רעל|Ground=אדמה|Flying=מעופף|Psychic=על־חושי|Bug=חרק|Rock=סלע|Ghost=רוח רפאים|Dragon=דרקון|Dark=אופל|Steel=פלדה|Fairy=פיות|Can be caught=אפשר לתפוס|Mythicals=מיתיים|Flicker fix=תיקון הבהוב|Pokédex Ultra glow=הזוהר של Pokédex Ultra|Full details=כל הפרטים|Shine=ברק|Layout fix=תיקון תצוגה|Refined=ליטוש|Raid planner=מתכנן פשיטות|New look=מראה חדש|First release=גרסה ראשונה|Hebrew=עברית|✦ Massive Update ✦=✦ עדכון ענק ✦|The app is now available in Hebrew=האפליקציה זמינה עכשיו בעברית|Permanent Mythical research is searchable=אפשר לחפש מחקרים מיתיים קבועים|Cleaner reward cards with a gold shiny mark=כרטיסי פרסים נקיים יותר עם סימון שייני מוזהב|Opened cards no longer use the effects that could flash black=כרטיסים פתוחים כבר לא מהבהבים בשחור|Card auras, inner glow and shine matched to Pokédex Ultra=הילות, זוהר פנימי וברק כמו ב־Pokédex Ultra|Events show their full details inside the app=פרטי האירועים המלאים מוצגים בתוך האפליקציה|Reward names and pictures, with Basic and Deluxe ranks=שמות ותמונות של פרסים, עם דרגות בסיסי ודלוקס|New Team Rocket cards=כרטיסים חדשים לצוות רוקט|Holographic cards and a glow for every category, Paradox included=כרטיסים הולוגרפיים וזוהר לכל קטגוריה, כולל פרדוקס|Missions laid out as cards with pictures=משימות בכרטיסים עם תמונות|Tidier Research, Tiers, top menu and team search=מחקר, דירוגים, תפריט עליון וחיפוש קבוצה מסודרים יותר|My teams: your own Pokémon ranked on every raid boss=הקבוצות שלי: הפוקימונים שלך מדורגים מול כל בוס פשיטה|Research search, filters and auto-updated Missions=חיפוש וסינון במחקר ומשימות שמתעדכנות אוטומטית|Move cards, long-press tier stats, themed drop-downs=כרטיסי מהלכים, נתוני דירוג בלחיצה ארוכה ותפריטים מעוצבים|New Pokédex filters, event refresh button=מסננים חדשים בפוקידע וכפתור רענון לאירועים|Black and gold cards, evenly sized Pokémon=כרטיסים בשחור וזהב ופוקימונים בגודל אחיד|Rocket icons for mixed grunts=סמלים לחיילי רוקט מעורבים|Pictures are no longer cut off=התמונות כבר לא נחתכות|Weakness icons are visible=סמלי החולשות נראים|Updates no longer mix old and new files=עדכונים כבר לא מערבבים קבצים ישנים וחדשים|New portal art on square cards=ציור שער חדש על כרטיסים מרובעים|Blue aura for legacy moves, red for fusion, form and Super Mega moves=הילה כחולה למהלכים ישנים, אדומה למהלכי איחוד, צורה וסופר מגה|Cleaner stats and a corrected 100% CP table=נתונים נקיים יותר וטבלת CP מתוקנת ל־100%|Tier list with defenders, grades, filters and sorting=טבלת דירוג עם מגינים, ציונים, סינון ומיון|Team Rocket shows one trainer per screen=צוות רוקט מציג מאמן אחד בכל מסך|Raid bosses open a planner: solo or duo verdict, suggested team, weather, friendship, Party Power, level and trainers=לכל בוס יש מתכנן: לבד או בזוג, קבוצה מומלצת, מזג אוויר, חברות, Party Power, רמה ומאמנים|Raid tiers use the game’s real raid move data, unreleased Pokémon marked=הדירוגים משתמשים בנתוני הפשיטה האמיתיים של המשחק, ופוקימונים שטרם שוחררו מסומנים|PvP cards show rank 1 IVs, level and CP=כרטיסי PvP מציגים את ה־IV הטוב ביותר, רמה ו־CP|Labelled IV calculator and new patch notes page=מחשבון IV עם תוויות ועמוד מה חדש|Costume pictures no longer cover names=תמונות התחפושות כבר לא מסתירות שמות|Pokédex Ultra background on the app and cards=רקע Pokédex Ultra באפליקציה ובכרטיסים|Pokédex Ultra cards, borders and glow=כרטיסים, מסגרות וזוהר של Pokédex Ultra|Type labels with icons=תוויות סוג עם סמלים|Poké Ball league icons=סמלי כדורים לליגות|Shiny mark in the top corner=סימון שייני בפינה העליונה|Stray code removed from research tasks=הוסר קוד מיותר ממשימות המחקר|Pokédex, raids, PvP, tiers, events, research, eggs, Team Rocket and backup=פוקידע, פשיטות, PvP, דירוגים, אירועים, מחקר, ביצים, צוות רוקט וגיבוי|Team name=שם הקבוצה|Delete this team?=למחוק את הקבוצה?`.split('|').forEach(x=>{const i=x.indexOf('=');o[x.slice(0,i)]=x.slice(i+1)});return o})();
const HERX=[[/^Version (.+)$/,'גרסה $1'],[/^Max CP (\d+)$/,'CP מרבי $1'],[/^(\d+) caught · (\d+) shiny · (\d+) hundo ·$/,'$1 נתפסו · $2 שייני · $3 מושלמים ·'],[/^Slot (\d+)(: .*)?$/,'עמדה $1$2'],[/^Step (\d+)$/,'שלב $1'],[/^Rank (\d+)$/,'דרגה $1'],[/^Generation (\d+)$/,'דור $1'],[/^Updated (.+)$/,'עודכן $1'],[/^Starts: (.+)$/,'מתחיל: $1'],[/^Ends: (.+)$/,'מסתיים: $1'],[/^(\d+) Pokémon$/,'$1 פוקימונים'],[/^Unlocks: (.+)$/,'נפתח: $1']];
if(localStorage.getItem('go-lang')==='he'){
const tr=t=>{const k=t.trim();if(!k)return t;const a=k.endsWith(' ▾')?' ▾':'',c=a?k.slice(0,-2):k;let v=HE[c]||HE[c.charAt(0).toUpperCase()+c.slice(1)];if(!v)for(const[r,x]of HERX)if(r.test(c)){v=c.replace(r,x);break}return v?t.replace(k,v+a):t};
const walk=n=>{if(n.nodeType===3){if(!n.parentElement?.closest('.ms,script,style')){const v=tr(n.data);if(v!==n.data)n.data=v}return}if(n.nodeType!==1)return;if(n.placeholder&&HE[n.placeholder])n.placeholder=HE[n.placeholder];n.childNodes.forEach(walk)};
document.documentElement.lang='he';document.documentElement.dir='rtl';walk(document.body);
new MutationObserver(l=>l.forEach(m=>m.type==='characterData'?walk(m.target):m.addedNodes.forEach(walk))).observe(document.body,{childList:true,subtree:true,characterData:true});
for(const f of['prompt','confirm']){const w=window[f].bind(window);window[f]=(q,...a)=>w(HE[q]||q,...a)}}
{const b=document.createElement('button');b.id='lang';const he=document.documentElement.lang==='he';b.textContent=he?'English':'עברית';b.setAttribute('aria-label',he?'Switch to English':'מעבר לעברית');b.onclick=()=>{localStorage.setItem('go-lang',he?'en':'he');location.reload()};document.querySelector('header h1').appendChild(b)}

function tierRank(t){const n=parseInt((t.match(/\d+/)||[])[0])||0;return(/shadow/i.test(t)?20:0)+(/primal|elite|super|legendary mega/i.test(t)?6:/mega/i.test(t)?4:n||7)}
const mins=n=>[['','Any '+n],...[100,150,200,250,300].map(v=>[String(v),n[0].toUpperCase()+n.slice(1)+' '+v+'+'])];
const bulk=p=>{const o=attack(p,{}),tdo=o.dps*(p.baseStats.hp+15)*(p.baseStats.def+15)*.7903**2/900;return{dps:o.dps||0,tdo:tdo||0,edps:o.dps?6*tdo/(6*tdo/o.dps+10):0}};
const SK={atk:p=>p.baseStats.atk,def:p=>p.baseStats.def,hp:p=>p.baseStats.hp,dps:p=>bulk(p).dps,edps:p=>bulk(p).edps,tdo:p=>bulk(p).tdo,dmg:p=>Math.max(0,...(p.chargedMoves||[]).map(i=>M[i]?.power||0)),spd:p=>-Math.min(1e9,...(p.fastMoves||[]).map(i=>mv(i)?.t*1000||M[i]?.cooldown||1e9))};
/* CP to level */
document.addEventListener('input',e=>{if(e.target.id!=='mycp')return;const p=P.find(x=>x.speciesId===$('d').querySelector('[data-cmp]')?.dataset.cmp),v=+e.target.value;if(!p)return;
const l=Object.keys(CPM).map(Number).sort((a,b)=>a-b).find(l=>cp(p,l,+$('ia').value,+$('ib').value,+$('ic').value)===v);
if(l){$('lv').value=l;$('lv').dispatchEvent(new Event('change',{bubbles:true}));$('lv').oninput?.()}else if(v>9)$('out').textContent='No level gives that CP with these IVs.'});
/* compare */
const HEB=localStorage.getItem('go-lang')==='he',T=(en,he)=>HEB?he:en;
let CMP=[{},{}];
function calc2(x){const p=x.p,l=x.l,sh=/_shadow$/.test(p.speciesId),o=attack(p,{}),atk=(p.baseStats.atk+x.a)*CPM[l]*(sh?1.2:1),def=(p.baseStats.def+x.d)*CPM[l]*(sh?5/6:1),hp=Math.floor((p.baseStats.hp+x.h)*CPM[l]),dps=o.s?o.dps*(p.baseStats.atk+x.a)*CPM[l]/((p.baseStats.atk+15)*.7903):0,tdo=dps*hp*def/900;
return{cp:cp(p,l,x.a,x.d,x.h),atk:Math.round(atk),def:Math.round(def),hp,dps,edps:dps?6*tdo/(6*tdo/dps+10):0,tdo,bulk:Math.round(hp*def),moves:o.s?o.a.name+' + '+o.b.name:'—'}}
const ROWS=[['cp','CP'],['atk','Attack'],['def','Defense'],['hp','HP'],['bulk','Bulk'],['dps','DPS'],['edps','eDPS'],['tdo','TDO']],num=v=>v?(v%1?v.toFixed(1):v):'—';
function summary(L){if(L.length<2)return'';const by=k=>[...L].sort((a,b)=>b.s[k]-a.s[k]),lead=k=>{const[a,b]=by(k);return b.s[k]&&a.s[k]>b.s[k]?[a,Math.round((a.s[k]/b.s[k]-1)*100)]:null},line=(k,en,he)=>{const w=lead(k);return w?`<li><b>${esc(w[0].p.speciesName)}</b> ${T(en,he)} (+${w[1]}%)</li>`:''};
const best=lead('edps')||lead('bulk');return`<div class="box sum"><b>${T('Summary','סיכום')}</b>${best?`<p>${T('Better overall in raids','עדיף בסך הכול בפשיטות')}: <b>${esc(best[0].p.speciesName)}</b></p>`:''}<ul>${line('dps','hits harder (DPS)','פוגע חזק יותר (DPS)')}${line('bulk','is tankier','עמיד יותר')}${line('tdo','deals more damage before fainting (TDO)','גורם יותר נזק לפני שמתעלף (TDO)')}${line('cp','has more CP','בעל CP גבוה יותר')}</ul><small>${T('Against a neutral boss; a type advantage can change the result.','מול בוס ניטרלי; יתרון סוג יכול לשנות את התוצאה.')}</small></div>`}
function compare(){const L=CMP.filter(x=>x.p);L.forEach(x=>x.s=calc2(x));const sel=(i,k,list,v)=>`<select data-ci="${i}" data-k="${k}">${list.map(n=>`<option${n===v?' selected':''}>${n}</option>`).join('')}</select>`,iv=[...Array(16).keys()].reverse(),lv=Object.keys(CPM).map(Number).sort((a,b)=>a-b);
pop.onclick=null;pop.classList.add('wide');pop.innerHTML=`<h2>${T('Compare','השוואה')}</h2><div class="cmp">${CMP.map((x,i)=>`<div class="slot"><input data-cq="${i}" placeholder="${T('Pokémon name','שם הפוקימון')}" value="${x.p?esc(x.p.speciesName):''}" autocomplete="off"><div class="cs" data-cs="${i}"></div>${x.p?`<div class="c ${aura(x.p)}" ${tint(types(x.p))}>${pic(art(x.p))}<b>${esc(x.p.speciesName)}</b><span class="ts">${types(x.p).map(chip).join('')}</span><span class="w">${T('Weak to','חלש מול')} ${weak(types(x.p))}</span></div><label>${T('Level','רמה')}${sel(i,'l',lv,x.l)}</label><label>${T('Attack','התקפה')}${sel(i,'a',iv,x.a)}</label><label>${T('Defense','הגנה')}${sel(i,'d',iv,x.d)}</label><label>${T('Stamina','סיבולת')}${sel(i,'h',iv,x.h)}</label><table class="cp">${ROWS.map(([k,n])=>`<tr class="${L.length>1&&x.s[k]&&x.s[k]===Math.max(...L.map(y=>y.s[k]))?'win':''}"><td>${n}</td><td>${num(x.s[k])}</td></tr>`).join('')}</table><small>${esc(x.s.moves)}</small>`:''}</div>`).join('')}</div>${summary(L)}<button data-cmc="1">${T('Close','סגירה')}</button>`;if(!pop.open)pop.showModal()}
const slot=(i,p)=>CMP[i]={p,l:40,a:15,d:15,h:15};
document.addEventListener('input',e=>{const i=e.target.dataset.cq;if(i===undefined)return;const q=e.target.value.trim().toLowerCase();pop.querySelector(`[data-cs="${i}"]`).innerHTML=q?P.filter(p=>p.speciesName.toLowerCase().includes(q)).slice(0,6).map(p=>`<button class="sg" data-pick="${p.speciesId}" data-i="${i}">${pic(art(p))}<span>${esc(p.speciesName)}</span></button>`).join(''):''});
document.addEventListener('change',e=>{const{ci,k}=e.target.dataset;if(ci===undefined)return;CMP[ci][k]=+e.target.value;compare()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
if(s.pick){slot(+s.i,P.find(p=>p.speciesId===s.pick));compare()}else if(s.cmp){slot(CMP[0].p?1:0,P.find(p=>p.speciesId===s.cmp));compare()}else if(s.cmc){pop.close();pop.classList.remove('wide')}else if(b.id==='cmpb')compare()});
{const n=$('nav'),b=document.createElement('button');b.id='cmpb';b.textContent=HEB?'השוואה':'Compare';const put=()=>{if(!b.isConnected)n.appendChild(b)};new MutationObserver(put).observe(n,{childList:true});put()}
/* Hebrew for the new text */
'Battle stats=נתוני קרב|Add to Compare=הוספה להשוואה|Compare=השוואה|Your CP=ה־CP שלך|Type=סוג|Any attack=כל התקפה|Any defense=כל הגנה|Any stamina=כל סיבולת|Sort: attack=מיון: התקפה|Sort: defense=מיון: הגנה|Sort: stamina=מיון: סיבולת|Sort: DPS=מיון: DPS|Sort: eDPS=מיון: eDPS|Sort: TDO=מיון: TDO|Sort: move damage=מיון: נזק מהלך|Sort: attack speed=מיון: מהירות התקפה|Damage by Mega Level=נזק לפי רמת מגה|Move damage=נזק מהלך|Try again=לנסות שוב'.split('|').forEach(x=>{const[k,v]=x.split('=');HE[k]=v});

/* released check: species still unreleased (GameRant list, Nov 2025, less Pyukumuku and Minior) */
function fixReleased(){
/* checked against Bulbapedia, 19 Dec 2026: 62 species are not out (963 of 1025 are out or dated) */
const NO=new Set(('Phione,Manaphy,Arceus,Magearna,'+
'Chewtle,Drednaw,Milcery,Alcremie,Cufant,Copperajah,Dracozolt,Arctozolt,Dracovish,Arctovish,Pincurchin,Eiscue,Calyrex,Glastrier,Spectrier,Basculegion,'+
'Farigiraf,Capsakid,Scovillain,Rellor,Rabsca,Finizen,Palafin,Cyclizar,Veluza,Great Tusk,Scream Tail,Brute Bonnet,Flutter Mane,Slither Wing,Sandy Shocks,Iron Treads,Iron Bundle,Iron Hands,Iron Jugulis,Iron Moth,Iron Thorns,Wo-Chien,Chien-Pao,Ting-Lu,Chi-Yu,Roaring Moon,Iron Valiant,Koraidon,Miraidon,Walking Wake,Iron Leaves,Okidogi,Munkidori,Fezandipiti,Ogerpon,Archaludon,Gouging Fire,Raging Bolt,Iron Boulder,Iron Crown,Terapagos,Pecharunt').split(',')),
MEGA=new Set('Venusaur,Charizard,Blastoise,Beedrill,Pidgeot,Houndoom,Gengar,Abomasnow,Ampharos,Gyarados,Manectric,Lopunny,Altaria,Slowbro,Absol,Steelix,Aerodactyl,Kangaskhan,Latias,Latios,Scizor,Alakazam,Aggron,Banette,Sceptile,Blaziken,Swampert,Glalie,Salamence,Gardevoir,Kyogre,Groudon,Medicham,Pinsir,Sableye,Tyranitar,Rayquaza,Diancie,Garchomp,Heracross,Lucario,Mawile,Gallade,Audino,Sharpedo,Camerupt,Metagross,Victreebel,Dragonite,Malamar,Falinks,Mewtwo,Skarmory,Raichu,Starmie,Chesnaught,Delphox,Greninja,Staraptor,Chandelure,Clefable'.split(',')),
FORM=/Meloetta \(Pirouette|Greninja \(Ash|Floette \(Eternal|Necrozma \(Ultra|Zarude \(Dada|Gimmighoul \(Chest|Ursaluna \(Blood|Darmanitan.*Zen|Calyrex/i,
SOON={'Wishiwashi':'2027-01-19','Type: Null':'2027-02-19','Silvally':'2027-02-19'};
P.forEach(p=>{const n=p.speciesName,base=n.replace(/ \(.*/,'');
if(/_shadow$/.test(p.speciesId)){if(NO.has(base)||SOON[base])p.released=false;return}
if(SOON[base]){p.released=Date.now()>=Date.parse(SOON[base]);p.soon=SOON[base]}
else if(/_(mega|primal)/.test(p.speciesId)){if(base==='Froslass'){p.released=Date.now()>=Date.parse('2027-01-09');p.soon='2027-01-09'}else p.released=MEGA.has(base)&&!/_z$|\bZ\)/.test(p.speciesId+n)}
else if(NO.has(base)||FORM.test(n))p.released=false;
else if(!/Goodra \(Hisui/i.test(n))p.released=true})}
const PLUS={'Seed Bomb+':150,'Mystical Fire+':140,'Surf+':130,'Volt Tackle+':170,'Zap Cannon+':160,'Drill Peck+':170,'Brick Break+':150,'Liquidation+':180,'Acid Spray+':160,'Psybeam+':170,'Outrage+':185,'Dynamic Punch+':130,'Future Sight+':140,'Brave Bird+':150,'Fell Stinger+':140,'Ominous Wind+':145,'Discharge+':150,'Night Shade+':160,'Dark Pulse+':150};
/* why is it ranked here */
let WHY=null;document.addEventListener('click',e=>{const t=e.target.closest('.tr');if(!t){if(!e.target.closest('dialog'))WHY=null;return}const L=[...document.querySelectorAll('.tr')],i=L.indexOf(t),id=x=>x&&P.find(p=>p.speciesId===x.dataset.id);WHY={n:i+1,g:t.dataset.g,top:id(L[0]),up:id(L[i-1]),down:id(L[i+1])}},true);
const openPlain=openCard;openCard=p=>{openPlain(p);if(!WHY)return;const v=q=>calc2({p:q,l:40,a:15,d:15,h:15}),me=v(p),vs=(q,en,he)=>{if(!q||q===p)return'';const o=v(q);return`<li>${T(en,he)} <b>${esc(q.speciesName)}</b>: DPS ${num(me.dps)} / ${num(o.dps)}, TDO ${num(Math.round(me.tdo))} / ${num(Math.round(o.tdo))}</li>`};
$('d').querySelector('.c')?.insertAdjacentHTML('afterend',`<div class="box"><b>${T('Why this rank','למה הדירוג הזה')}</b><p>#${WHY.n} · ${WHY.g}. ${T('Grades compare each score with the best in this list: S 92%+, A 84%+, B 76%+, C 68%+. Best moves','הציון משווה כל תוצאה לטובה ביותר ברשימה: S מ־92%, A מ־84%, B מ־76%, C מ־68%. המהלכים הטובים ביותר')}: ${esc(me.moves)}</p><ul>${vs(WHY.top,'Against number one','מול מקום ראשון')}${vs(WHY.up,'Just above it','מעליו')}${vs(WHY.down,'Just below it','מתחתיו')}</ul></div>`);WHY=null};
/* Hebrew for patch notes */
'Data check=בדיקת נתונים|3D buttons and a slimmer menu=כפתורים בתלת־ממד ותפריט צר יותר|Compare with full cards, IVs, levels and a summary=השוואה עם כרטיסים מלאים, IV, רמות וסיכום|Tier list explains each rank=טבלת הדירוג מסבירה כל מקום|Raid damage for Plus moves=נזק בפשיטות למהלכי פלוס|Fixed Unreleased labels=תוקנו תוויות טרם שוחרר|Battle data=נתוני קרב|Battle stats on every Pokémon=נתוני קרב לכל פוקימון|Compare Pokémon side by side=השוואת פוקימונים זה לצד זה|Every level and a CP box in the calculator=כל הרמות ותיבת CP במחשבון|New Pokédex filters and ordered raid tiers=מסננים חדשים בפוקידע ופשיטות לפי הסדר|Sort: Effective DPS=מיון: DPS אפקטיבי|Raids and gyms=פשיטות ומכונים|Damage=נזק|Duration=משך|Energy=אנרגיה|Effect chance=סיכוי להשפעה'.split('|').forEach(x=>{const[k,v]=x.split('=');HE[k]=v});

/* 2.5: menu and filters on demand */
const HB=localStorage.getItem('go-lang')==='he',L2=(en,he)=>HB?he:en;
{const b=document.createElement('button');b.id='menub';b.textContent=L2('☰ Menu','☰ תפריט');document.querySelector('header h1').appendChild(b);
b.onclick=()=>document.body.classList.toggle('mo');$('nav').addEventListener('click',()=>setTimeout(()=>document.body.classList.remove('mo')));
const main=$('m'),f=document.createElement('button');f.id='filb';f.onclick=()=>{document.body.classList.toggle('fo');label()};
const label=()=>{const n=Object.entries(TF).filter(([k,v])=>v&&!['ds','mode','type','cat','sort'].includes(k)).length+(main.querySelector('[data-f].on')&&main.querySelector('[data-f].on').dataset.f!=='all'?1:0),t=L2('Filters','מסננים')+(n?` (${n})`:'')+(document.body.classList.contains('fo')?' ▴':' ▾');if(f.textContent!==t)f.textContent=t};
const put=()=>{const dex=main.querySelector('#un');document.body.classList.toggle('dx',!!dex);if(dex){if(main.firstChild!==f)main.prepend(f);dex.closest('p')?.classList.add('cnt');label()}};
new MutationObserver(put).observe(main,{childList:true});put();
const t=document.createElement('button');t.id='todayb';t.textContent=L2('Today','היום');t.onclick=()=>today();const n=$('nav'),add=()=>{if(!t.isConnected)n.appendChild(t)};new MutationObserver(add).observe(n,{childList:true});add()}
/* wishlist */
let WISH=load('wish',[]);
const has=(text,name)=>new RegExp('\\b'+name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(text);
async function today(){d.onchange=null;show(d,`<div class="row"><button data-close="1">${L2('Close','סגירה')}</button></div><h2>${L2('Today','היום')}</h2><div id="td">${L2('Loading…','טוען…')}</div>`);
const j=f=>fetch(SD+f+'?'+Date.now()).then(r=>r.json()).catch(()=>null),[r0,ev]=await Promise.all([raidFeed().catch(()=>null),j('events.min.json')]),r=r0&&await liveRaids(r0,ev),el=$('td');if(!el)return;
const now=Date.now(),at=x=>new Date(x).getTime(),left=ms=>{const h=Math.max(1,Math.round(ms/36e5));return h<48?h+L2(' h',' שע׳'):Math.round(h/24)+L2(' days',' ימים')},
live=(ev||[]).filter(e=>at(e.start)<=now&&at(e.end)>now).sort((a,b)=>at(a.end)-at(b.end)),next=(ev||[]).filter(e=>/raid-hour/.test(e.eventType)&&at(e.end)>now).sort((a,b)=>at(a.start)-at(b.start))[0],
big=(r||[]).filter(x=>/5|mega|elite|primal/i.test(x.tier)),
evRow=(e,t)=>`<div class="box td">${pic(e.image)}<b>${esc(e.name)}</b><small>${t}</small></div>`,
wishes=WISH.map(n=>{const hits=[...(r||[]).filter(x=>has(x.name,n)).map(x=>x.name+' · '+x.tier),...(ev||[]).filter(e=>at(e.end)>now&&has(e.name+' '+JSON.stringify(e.extraData||{}),n)).map(e=>e.name)];return`<div class="box td"><b>★ ${esc(n)}</b><small>${hits.length?hits.map(esc).join('<br>'):L2('Not in current raids or listed events','לא בפשיטות או באירועים הנוכחיים')}</small></div>`}).join('');
el.innerHTML=(r&&ev?'':`<p>${L2('Some data could not load.','חלק מהנתונים לא נטענו.')}</p>`)+
`<h3>${L2('Next Raid Hour','שעת הפשיטות הבאה')}</h3>${next?evRow(next,at(next.start)>now?new Date(next.start).toLocaleString(HB?'he-IL':'en-GB',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+' · '+L2('in ','בעוד ')+left(at(next.start)-now):L2('On now','מתקיים עכשיו')):`<p>${L2('None listed.','אין ברשימה.')}</p>`}
<h3>${L2('Raid bosses','בוסים בפשיטות')}</h3><div class="tdg">${big.map(x=>`<div class="box td">${pic(x.image)}<b>${esc(x.name)}</b><small>100%: ${x.combatPower?.normal?.max??'—'} / ${x.combatPower?.boosted?.max??'—'}</small></div>`).join('')}</div>
<h3>${L2('Events running','אירועים פעילים')}</h3>${live.slice(0,8).map(e=>evRow(e,L2('Ends in ','מסתיים בעוד ')+left(at(e.end)-now))).join('')}
<h3>${L2('Wishlist','רשימת משאלות')}</h3>${wishes||`<p>${L2('Star a Pokémon to add it here.','סמנו פוקימון בכוכב כדי להוסיף אותו.')}</p>`}`}
/* star on each Pokémon card */
const openWithWhy=openCard;openCard=p=>{openWithWhy(p);const n=p.speciesName.replace(/ \(.*\)/,'');$('d').querySelector('.c')?.insertAdjacentHTML('afterend',`<button class="wish" data-wish="${esc(n)}">${WISH.includes(n)?'★ '+L2('On wishlist','ברשימת המשאלות'):'☆ '+L2('Add to wishlist','הוספה לרשימת המשאלות')}</button>`)};
/* raid boss: search string and counters from your own Pokémon */
const bossPlain=boss;boss=x=>{bossPlain(x);const t=x.types.map(y=>y.name.toLowerCase()),str=Object.keys(X).filter(a=>mult(a,t)>1).map(a=>'@'+a).join(','),
own=P.filter(p=>mine[p.speciesId.replace(/_shadow$/,'')]?.c||mine[p.speciesId]?.caught).filter(p=>!/_shadow$|_mega|_primal/.test(p.speciesId)).map(p=>({p,...attack(p,{def:t})})).filter(o=>o.s).sort((a,b)=>b.s-a.s).slice(0,6);
$('d').querySelector('h2')?.insertAdjacentHTML('afterend',`<div class="box"><b>${L2('Search string for Pokémon GO','מחרוזת חיפוש ל־Pokémon GO')}</b><code dir="ltr">${str}</code><button data-copy="${str}">${L2('Copy','העתקה')}</button></div><div class="box"><b>${L2('Best from your collection','הטובים ביותר מהאוסף שלך')}</b>${own.map((o,i)=>`<div class="own">${i+1}. ${pic(art(o.p))}<span>${esc(o.p.speciesName)}<small>${esc(o.a.name)} + ${esc(o.b.name)}</small></span></div>`).join('')||`<p>${Object.values(mine).some(v=>v.caught)?L2('No move data yet. Close this and open it again in a moment.','נתוני המהלכים עדיין לא נטענו. סגרו ופתחו שוב בעוד רגע.'):L2('Mark Pokémon as caught to see them here.','סמנו פוקימונים כנתפסו כדי לראות אותם כאן.')}</p>`}</div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.wish){const n=b.dataset.wish,on=!WISH.includes(n);WISH=on?[...WISH,n]:WISH.filter(x=>x!==n);keep('wish',WISH);b.textContent=on?'★ '+L2('On wishlist','ברשימת המשאלות'):'☆ '+L2('Add to wishlist','הוספה לרשימת המשאלות')}
else if(b.dataset.copy){navigator.clipboard?.writeText(b.dataset.copy).then(()=>b.textContent=L2('Copied ✓','הועתק ✓'),()=>b.textContent=L2('Press and hold the text to copy','לחצו לחיצה ארוכה על הטקסט להעתקה'))}});
'Trainer tools=כלים למאמנים|✦ Large Update · New Features ✦=✦ עדכון גדול · תכונות חדשות ✦|Menu and filters now open with a button=התפריט והמסננים נפתחים בלחיצה|Copy a search string for any raid boss=העתקת מחרוזת חיפוש לכל בוס פשיטה|Today screen with raids, events and Raid Hour=מסך היום עם פשיטות, אירועים ושעת פשיטות|Best counters from your own collection=היריבים הטובים ביותר מהאוסף שלך|Wishlist for the Pokémon you are hunting=רשימת משאלות לפוקימונים שאתם מחפשים|Unreleased moved into the drop-down=טרם שוחרר עבר לתפריט הנפתח'.split('|').forEach(x=>{const[k,v]=x.split('=');HE[k]=v});

/* raid bosses follow the event calendar, which updates sooner than the boss list */
async function liveRaids(r,ev){try{ev=ev||await fetch(SD+'events.min.json?'+Date.now()).then(x=>x.json());const now=Date.now(),cur={};
for(const e of ev){if(e.eventType!=='raid-battles'||/shadow/i.test(e.name)||Date.parse(e.start)>now||Date.parse(e.end)<=now)continue;
const tier=/mega/i.test(e.name)?'mega':/5-star|five-star/i.test(e.name)?'5':'';if(!tier)continue;
let list=e.extraData?.raidbattles?.bosses||[];if(!list.length)list=e.name.split(/ in /i)[0].split(/,| and /).map(n=>({name:n.trim()})).filter(x=>x.name);
for(const b of list){const n=b.name.replace(/\s*(Forme?)\)/i,')'),p=lookup(n)||lookup(n.replace(/^Mega (.+?)( [XY])?$/,(_,a,c)=>a+' (Mega'+(c||'')+')'));
(cur[tier]??=[]).push({name:n,image:b.image||'',canBeShiny:b.canBeShiny,tier:tier==='mega'?'Mega Raids':'5-Star Raids',types:p?types(p).map(t=>({name:t})):[],combatPower:p?{normal:{max:cp(p,20)},boosted:{max:cp(p,25)}}:{}})}}
const kind=x=>/shadow/i.test(x.tier+x.name)?'':/mega/i.test(x.tier)?'mega':/^5|5-star|tier 5/i.test(x.tier)?'5':'';
return[...r.filter(x=>!cur[kind(x)]),...Object.values(cur).flat()]}catch(e){console.error(e);return r}}
/* reset filters */
{const main=$('m'),b=document.createElement('button');b.id='rst';b.textContent=L2('↺ Reset Filters','↺ איפוס מסננים');
b.onclick=()=>{for(const k in TF)TF[k]=k==='mode'?'atk':k==='sort'?'score':'';rt='';rq='';unrel=false;const all=main.querySelector('[data-f="all"]');if(all)all.click();else draw()};
new MutationObserver(()=>{const at=main.querySelector('.flt,[data-rt]')?.closest('.flt,.pickr');if(at&&!b.isConnected)at.before(b)}).observe(main,{childList:true,subtree:true})}
'Up to date=הכול מעודכן|Raid bosses now follow the event calendar automatically=בוסי הפשיטות מתעדכנים אוטומטית לפי לוח האירועים|Fixed released and unreleased Pokémon=תוקן הסימון של פוקימונים ששוחררו וטרם שוחררו|Reset filters button=כפתור איפוס מסננים|Clearer Raid Hour date=תאריך ברור יותר לשעת הפשיטות'.split('|').forEach(x=>{const[k,v]=x.split('=');HE[k]=v});

/* our own robot's files; the public feed is the fallback */
async function raidFeed(){const own=await fetch('raids.json?'+Date.now()).then(r=>r.ok?r.json():null).catch(()=>null);
if(own?.raids?.length&&Date.now()-Date.parse(own.updated)<12096e5)return own.raids;return get(SD+'raids.min.json')}
async function markSeen(){const names=await fetch('released.json?'+Date.now()).then(r=>r.ok?r.json():[]).catch(()=>[]);let n=0;
for(const full of names){const name=full.replace(/^Shadow /,'').replace(/\s*Forme?\)/i,')'),p=lookup(name);
if(p&&p.released===false&&p.speciesName.toLowerCase()===name.toLowerCase()){p.released=true;n++}}
if(n)draw()}
'Always fresh=תמיד מעודכן|Every raid tier updates from our own robot=כל דרגות הפשיטה מתעדכנות מהרובוט שלנו|Pokémon seen in the game are marked released automatically=פוקימונים שמופיעים במשחק מסומנים אוטומטית כמשוחררים'.split('|').forEach(x=>{const[k,v]=x.split('=');HE[k]=v});

HE['Release check']='בדיקת שחרורים';HE['Every Pokémon and form checked for release status']='כל פוקימון וכל צורה נבדקו אם שוחררו';
