"use strict";
const $=s=>document.querySelector(s);
const main=$("#main");
const symbols={
 star:'<path d="m12 2 3 6.3 7 1-5.1 4.9 1.2 7L12 18l-6.1 3.2 1.2-7L2 9.3l7-1Z"/>',
 shuffle:'<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 4-2.5M15 8c1-1.5 2.4-2 4-2h2m-3-3 3 3-3 3"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 group:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a6 5 0 0 1 13 0v2M16 5a3 3 0 0 1 0 6m2 3q4 1 4 6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 book:'<path d="M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 saved:'<path d="M6 21h12a5 5 0 0 0 1-10A7.5 7.5 0 0 0 4 10a5.6 5.6 0 0 0 2 11Z"/><path d="m8 13 3 3 5-5"/>',
 grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>'
};
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+symbols[name]+'</svg>'}
const details=(name,body,cls="panel")=>`<details class="${cls}"><summary>${name}</summary><div class="inside">${body}</div></details>`;
const meta=`<div class="meta"><span>${icon('clock')} 9 am – 3 pm</span><span>${icon('group')} Up to 8 riders</span></div>`;
function getLast(){try{const v=JSON.parse(localStorage.getItem("slope-notes:last"));if(v&&Number.isInteger(v.l)&&levels[v.l-1]&&Number.isInteger(v.a)&&ages[v.a]&&Number.isInteger(v.i))return v}catch{}}
function saveLast(l,a,i,y){try{localStorage.setItem("slope-notes:last",JSON.stringify({l,a,i,y}))}catch{}}
function link(l,a,i=0,y=l===1&&a===0){return "#lesson/"+l+"/"+a+"/"+i+"/"+(y?"young":"standard")}
function ageLinks(n){
 return `<div class="buttons">${ages.map((age,k)=>`<a href="${link(n,k)}" aria-label="Level ${n}, ${groups[k]}, ages ${age}"><span>${groups[k]}</span>${age}</a>`).join("")}</div>`;
}
function home(){
 const last=getLast();
 const resume=last&&route(last.l,last.y)[last.i];
 main.innerHTML=`<section class="hero"><div><div class="location">${icon("pin")} Whistler Blackcomb · CLC</div><h1>Lesson planner</h1>${meta}</div></section>
 ${coachGuide()}
 <div class="sectionTitle"><h2>Choose a lesson</h2><span>WB Levels 1–6</span></div>
 <div class="grid" aria-label="Age and ability">
 ${levels.map((n,j)=>`<section class="row level${j+1}"><div class="ability"><span class="badge">${j+1}</span><div><h3>${n}</h3><p>${entry[j]}</p></div></div>
 ${ageLinks(j+1)}</section>`).join("")}</div>
 ${resume?`<a class="resume" href="${link(last.l,last.a,last.i,last.y)}">${icon("clock")}<div>Resume · Level ${last.l} · ${groups[last.a]} ${ages[last.a]}<strong>${resume.title}</strong></div></a>`:""}
 <div class="shortcuts"><a href="#library">${icon("search")} Find an exercise</a><a href="#levels">${icon("book")} Compare levels</a></div>`;
}
const alternateCues={
 spray:{P:"Soften the legs just after the edge change.",T:"Compare when the spray begins on each side."},
 rail:{T:"Shorten the time on each edge while keeping speed in check.",E:"Check for thin lines from both edges."},
 pour:{P:"Keep the knees mobile so pressure builds smoothly."},
 sidecut:{B:"Maintain equal balance between the feet.",P:"Keep the legs relaxed as pressure builds through the arc."},
 drinks:{B:"Stay centred over the board as it tips."},
 switchLink:{S:"Steer with hips and knees, keeping the shoulders quiet.",E:"Change from one edge to the other without catching.",P:"Soften the legs after the fall line.",T:"Match the duration of the two arcs."},
 pump:{E:"Feel how flexing increases the edge angle and tightens the arc."},
 garland:{E:"Ease the edge to approach the fall line. Re-engage the same edge to slow.",T:"Coordinate the return across the slope with the board’s approach to the fall line."},
 staticEdge:{B:"Watch the hips stay under the shoulders on the toe edge."},
 fish:{T:"Look for the front foot steering first and the back foot following."},
 cowboy:{B:"Keep the knees apart so the rider can flex and extend freely."},
 hop:{E:"Watch for a balanced return to the traversing edge.",P:"Look for equal takeoff and landing on both feet."}
};
const favKey="slope-notes:favourites";
function readFavs(){
 try{return new Set(JSON.parse(localStorage.getItem(favKey)||"[]").filter(id=>Object.hasOwn(library,id)))}catch{return new Set()}
}
let favourites=readFavs(),noticeTimer;
function notifyUser(message){
 $("#notice").textContent=message;
 clearTimeout(noticeTimer);
 noticeTimer=setTimeout(()=>$("#notice").textContent="",2000);
}
function refreshFavs(){
 document.querySelectorAll("[data-fav]").forEach(b=>b.setAttribute("aria-pressed",String(favourites.has(b.dataset.fav))));
 if($("#onlyFavs")?.checked)$("#query").dispatchEvent(new Event("input"));
}
window.addEventListener("storage",e=>{
 if(e.key===favKey||e.key===null){favourites=readFavs();refreshFavs()}
});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-fav]");
 if(!b)return;
 const id=b.dataset.fav;
 if(favourites.has(id))favourites.delete(id);else favourites.add(id);
 try{
  localStorage.setItem(favKey,JSON.stringify([...favourites]));
  notifyUser(favourites.has(id)?"Saved to favourites":"Removed from favourites");
 }catch{notifyUser("Storage unavailable. Changes last for this session.")}
 refreshFavs();
});
function appendix7(e){
 return e.source.split("·").some(part=>/^R/.test(part.trim())&&/17[3-8]\b/.test(part));
}
function card(id,selected=""){
 const e=library[id], second=e.focus.slice(1).split("");
 const matched=selected&&second.includes(selected);
 const star=`<button class="fav" data-fav="${id}" aria-label="Favourite ${e.name}" title="Favourite" aria-pressed="${favourites.has(id)}">${icon("star")}</button>`;
 return '<div class="item">'+star+details(`<span class="cardtitle"><b>${e.name}</b><small>${skills[e.focus[0]]}${matched?" · Also "+skills[selected]:""}</small></span><span class="demo">${e.demo}</span>${e.setup?'<span class="setup">'+e.setup+'</span>':""}`,
 `<p><b>Purpose</b> · ${e.goal}</p><div class="say"><span>Try saying</span>“${e.say}”</div><p><b>Look for</b> · ${e.watch}</p>
 <div class="focus"><span>Primary skill</span> <a href="#library/${e.focus[0]}">${skills[e.focus[0]]}</a></div>
 ${second.map(s=>`<div class="focus"><span>Also develops</span> <a href="#library/${s}">${skills[s]}</a></div><p class="altcue">${alternateCues[id][s]}</p>`).join("")}
 `,"exercise")+movement(id)+"</div>";
}
function showWarm(l,a){
 const deck=warmChoice(l,a),state=warmState.get(l+"-"+a);
 const board=state.mode==="board";
 const note=board?warmNotes[l-1]+" Leave space between riders.":"Boards off on flat snow. Spread out, start gently and build up movement.";
 const container=$(".warm");
 container.innerHTML=`<h2>${icon("sun")} Warm-up &amp; assessment</h2>
 ${l>1?`<div class="modes"><button data-mode="boots" aria-pressed="${!board}">In boots</button><button data-mode="board" aria-pressed="${board}">On board</button></div>`:""}
 <p>${note}</p><div class="warmControls"><button class="shuffle">${icon("shuffle")} Shuffle</button>
 <select id="pick" aria-label="Choose warm-up">${deck.pool.map(id=>`<option value="${id}" ${id===deck.id?"selected":""}>${library[id].name}</option>`).join("")}</select></div>
 <div id="currentWarm" aria-live="polite">${card(deck.id)}</div>
 <p class="ageTip">${tips[a]}</p>`;
 function draw(){
  $("#pick").value=deck.id;
  $("#currentWarm").innerHTML=card(deck.id);
 }
 $(".shuffle").onclick=()=>{nextWarm(deck);draw()};
 $("#pick").onchange=e=>{
  deck.id=e.target.value;
  deck.remaining=deck.remaining.filter(id=>id!==deck.id);
  draw();
 };
 container.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{
  state.mode=b.dataset.mode;showWarm(l,a);
  container.querySelector('[aria-pressed="true"][data-mode]').focus({preventScroll:true});
 });
}
function riderPrompts(l,list,to){
 const choices=splits[l-1].map((option,k)=>{
  const label=`<strong><span aria-hidden="true">${k?"★":"♥"}</span> ${k?"Star · Nearly ready":"Heart · New to level"}</strong><span>${option[0]}</span>`;
  if(!list)return `<div class="prompt">${label}</div>`;
  const index=splitIndex(list,option);
  const phase=phases[list[index].phase-1];
  return `<a class="prompt" href="${to(index)}" data-start="${index}">${label}<small>${option[1]}</small><b>${phase} · ${list[index].title===phase?"Equipment":list[index].title}</b></a>`;
 }).join("");
 return `<div class="prompts">${choices}</div>`;
}
function mixedGroup(now){
 const [skill,simple,challenge]=now.mix||mixed[now.title];
 return details("Mixed ability · "+skills[skill],`<p>Keep one goal and a shared regroup point. Use terrain everyone can manage.</p><p><b>Keep it simple</b> · ${simple}</p><p><b>Add a challenge</b> · ${challenge}</p>`,"panel mixed");
}
let huntIndex=0;
function huntPanel(){
 return details("Scavenger hunt",`<p>Stop together in a safe, visible place. Point out what you can see from there. Nobody needs to go looking.</p>
 <div id="clue" aria-live="polite">${card(hunt[huntIndex][0])}</div>
 <div class="huntControls"><span id="huntCount">${huntIndex+1} of ${hunt.length}</span><button class="soft" id="nextClue">Next clue</button></div>`,"panel hunt");
}
function phaseNav(list,i,to,l){
 const group=[...new Set(list.map(s=>s.phase))];
 const advanced=l>=4;
 return `<h2>QuickRide progression</h2>
 ${advanced?`<p class="phaseIntro"><b>WB ${l} goal</b> · ${wbLevels[l-1].goal}</p>
 <p>Build on linked turns in Flow. Pick a focus to suit the group and today’s snow.</p>`:
 `<p class="phaseIntro">Ask the rider, then check on snow. Tap a starting point or choose a skill below.</p>${riderPrompts(l,list,to)}`}
 <div class="phaseNav">${group.map(n=>`<div class="phaseRow ${list[i].phase===n?"current":""}">
 <h3><span>${n}</span>${phases[n-1]}</h3>
 <div class="stages">${list.map((s,k)=>s.phase===n?`<a href="${to(k)}" aria-current="${k===i}">${({Basics:"Equipment",Sliding:"Straight glide",Flow:"Speed control"})[s.title]||s.title}</a>`:"").join("")}</div></div>`).join("")}</div>
 ${details("All five QuickRide phases",`<ol class="phaseList">${phases.map((p,j)=>`<li><b>${p}</b> · ${["Get familiar with equipment and moving around.","Balance while gliding.","Control speed and direction.","Change edges in the fall line.","Link turns and manage speed to explore safely."][j]}</li>`).join("")}</ol>`,"plain")}`;
}
const lifts=()=>details("Magic carpet & chair",`<p>Explain and observe loading and unloading first. Check mobility, skating, gliding, climbing and descending before lift use. Follow local child-lift procedures. These general sequences assume the front foot is attached and the back foot free. For ages 5–6, confirm the appropriate arrangement with CLC before using lifts.</p>
 <p><b>Magic carpet</b> · Look at the entrance, wait for space and skate on. Stand with at least 5 m between riders. Let the belt carry you off and clear the exit promptly.</p>
 <p><b>Chair</b> · Watch the preceding chair. Skate to load, look for the chair, sit with the board straight and lower the bar. Near the top raise the bar, point the nose uphill, stand as the board touches the ramp and clear the exit.</p>`);
const wrapup=()=>details("Finish with S.P.I.N.",'<p>'+parentRecap+'</p>',"panel recap");
function lesson(parts){
 const l=Number(parts[1]),a=Number(parts[2]);
 if(!Number.isInteger(l)||!levels[l-1]||!Number.isInteger(a)||!ages[a])return home();
 const y=l===1&&a===0&&parts[4]!=="standard";
 const list=route(l,y),i=list[Number(parts[3])]?Number(parts[3]):0, now=list[i];
 const focusKeys=[...new Set(now.main.map(id=>library[id].focus[0]))];
 const limit=l>=4?"Check the current school map and terrain limits for this group.":l===3?"Check the current school map. Only apricot-marked blue runs are permitted at this level.":l===2?"Green terrain only.":a===2?"Use the Olympic or Base 2 learning area.":"Stay in a designated Level 1 learning area.";
 const to=k=>link(l,a,k,y);
 saveLast(l,a,i,y);
 main.innerHTML=`<article class="lesson level${l}">
 <div class="crumb"><a href="#home">${icon("grid")} All lessons</a><span>${groups[a]} ${ages[a]}</span><button id="jump">Jump to skill</button></div>
 <div class="ability"><span class="badge">${l}</span><div><h1>${levels[l-1]}</h1><p>${entry[l-1]} · <a href="#levels/${l}">WB Level ${l}</a></p></div></div>
 <div class="before">Greet and count the group. Check warmth, equipment and terrain. Keep everyone in sight.</div>
 ${l===1&&a===0?`<div class="switch"><a aria-current="${y}" href="${link(1,0,0,true)}">5–6 or mixed</a><a aria-current="${!y}" href="${link(1,0,0,false)}">7 · ready to skate</a></div>`:""}
 ${a===0?`<p class="note">${l===1&&y?"Both feet in. For supported sliding, find a tether, pole or hoop first. ":""}For ages 5–6 avoid one-foot tasks. Start with short blocks and allow rests. At 7, check coordination before skating.</p>`:""}
 <section class="warm"></section>
 ${huntPanel()}
 <section id="work">${phaseNav(list,i,to,l)}
 <div class="working"><h2>${now.title}</h2><p>${now.goal}</p><div class="focus"><span>Find more</span>${focusKeys.map(k=>'<a href="#library/'+k+'">'+skills[k]+'</a>').join("")}</div></div>
 <p class="terrain">${icon('pin')}<span>${now.terrain||settings[l-1]} <strong>${limit}</strong></span></p>
 ${coachGuide(now)}
 ${now.title==="Ride switch"?details("QuickRide for switch",'<ol class="phaseList"><li><b>Basics</b> · Find a neutral stance with the other foot leading.</li><li><b>Sliding</b> · Glide switch to a gentle runout.</li><li><b>Control</b> · Pendulum, then traverse switch.</li><li><b>Turning</b> · Practise a switch garland, then single turns.</li><li><b>Flow</b> · Link switch turns and manage speed through shape.</li></ol>',"plain"):""}
 ${now.main.map(id=>card(id)).join("")}
 ${details("Alternatives & review ("+now.more.length+")",now.more.map(id=>card(id)).join(""),"panel alternatives")}
 ${mixedGroup(now)}
 <div class="check"><h3>${icon("check")} What to look for</h3><p>${now.check}</p></div>
 <p>Repeat what worked. Give time to practise and experiment before moving on.</p>
 <div class="moves">${i?'<a class="soft" href="'+to(i-1)+'">Previous</a>':""}${i<list.length-1?'<a class="primary" href="'+to(i+1)+'">Next · '+list[i+1].title+'</a>':'<button class="primary" id="finish">Wrap up</button>'}</div></section>
 ${l===1?'<p class="note">First day? Prioritize mobility and heel/toe control. There is no need to finish every step.</p>':""}
 ${lifts()}${wrapup()}</article>`;
 showWarm(l,a);
 $("#nextClue").onclick=()=>{
  huntIndex=(huntIndex+1)%hunt.length;
  $("#clue").innerHTML=card(hunt[huntIndex][0]);
  $("#huntCount").textContent=(huntIndex+1)+" of "+hunt.length;
 };
 $("#jump").onclick=()=>$("#work").scrollIntoView();
 if($("#finish"))$("#finish").onclick=()=>{
  $(".recap").open=true;
  $(".recap summary").focus({preventScroll:true});
  $(".recap").scrollIntoView({block:"nearest"});
 };
}
let query="", scope="all",favOnly=false,warmAge="",warmMode="";
const originalWarm=new Set(warmups.flat(2));
function exerciseList(focus){
 if(!Object.hasOwn(skills,focus))focus="";
 main.innerHTML=`<article class="collection"><h1>Exercise library</h1>
 <p>Find a tactic by skill, name or cue. Tap a result for coaching notes.</p>
 ${coachGuide()}
 <div class="filter"><label class="search">${icon("search")}<input id="query" type="search" aria-label="Search exercises" placeholder="Search exercises and cues"></label>
 <div class="stages" aria-label="Filter by skill">${["",...Object.keys(skills)].map(k=>`<a aria-current="${focus===k}" href="#library${k?"/"+k:""}">${skills[k]||"All skills"}</a>`).join("")}</div>
 <div class="filters"><select id="scope" aria-label="Exercise type"><option value="all">All exercises</option><option value="diagram">With diagrams</option><option value="warm">Warm-ups</option><option value="hunt">Scavenger hunt</option><option value="appendix">Tactics glossary</option><option value="aids">No extra aids</option><option value="young">Exclude one-foot tasks</option></select>
 <label class="favOnly"><input type="checkbox" id="onlyFavs" ${favOnly?"checked":""}> Favourites</label><button class="soft" id="reset">Reset</button></div>
 <div id="warmFilters" hidden><select id="age" aria-label="Warm-up age"><option value="">All ages</option>${ages.map((age,i)=>`<option value="${i}">${groups[i]} ${age}</option>`).join("")}</select>
 <select id="mode" aria-label="Warm-up equipment"><option value="">Boots or board</option><option value="boots">In boots</option><option value="board">On board</option></select></div></div>
 <p id="count" role="status"></p><div id="results"></div></article>`;
 const input=$("#query"),select=$("#scope");input.value=query;select.value=scope;
 $("#age").value=warmAge;$("#mode").value=warmMode;
 function filter(){
  query=input.value;scope=select.value;
  favOnly=$("#onlyFavs").checked;warmAge=$("#age").value;warmMode=$("#mode").value;
  $("#warmFilters").hidden=scope!=="warm";
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const matches=Object.values(library).filter(e=>{
   if(focus&&!e.focus.includes(focus))return false;
   if(favOnly&&!favourites.has(e.id))return false;
   if(scope==="hunt"&&!e.hunt)return false;
   if(scope==="diagram"&&!diagrams[e.id])return false;
   if(scope==="warm"){
    if(!e.game&&!originalWarm.has(e.id))return false;
    const mode=e.mode||(warmups[0].flat().includes(e.id)?"boots":"board");
    if(warmMode&&warmMode!==mode)return false;
    if(warmAge!==""&&!levels.some((_,i)=>(mode==="boots"||i>0)&&warmPool(i+1,Number(warmAge),mode).includes(e.id)))return false;
   }
   if(scope==="appendix"&&!appendix7(e))return false;
   if(scope==="young"&&e.setup.startsWith("One foot"))return false;
   if(scope==="aids"&&/Requires|Indoor/.test(e.setup))return false;
   const words=norm([e.name,e.demo,e.say,e.watch,e.goal,e.setup,e.hunt?"scavenger hunt":"",""+(groups[e.age]||""),e.focus.split("").map(k=>skills[k]).join(" "),e.id==="slip"?"side slip side slipping sideslipping":"",e.id==="leaf"?"falling leaf zig zag":"",e.game||originalWarm.has(e.id)?"warm-up warmup":""].join(" "));
   return norm(query).split(" ").every(t=>words.includes(t));
  }).sort((x,y)=>(focus?y.focus.startsWith(focus)-x.focus.startsWith(focus):0)||x.name.localeCompare(y.name));
  $("#count").textContent=matches.length+" exercise"+(matches.length===1?"":"s")+(focus?" · Primary matches first":"");
  $("#results").innerHTML=matches.length?matches.map(e=>card(e.id,focus)).join(""):favOnly&&!favourites.size?"<p>Tap the star on a warm-up or exercise to save it here.</p>":"<p>No matches. Try a shorter cue or reset the filters.</p>";
 }
 input.oninput=select.onchange=$("#onlyFavs").onchange=$("#age").onchange=$("#mode").onchange=filter;
 $("#reset").onclick=()=>{
  query="";scope="all";warmAge=warmMode="";favOnly=false;
  if(focus)history.replaceState(null,"","#library");
  exerciseList("");
 };filter();
}
function progressList(items,safety=false){
 const title=safety?"Freeride safety":"Level progress";
 const heading=`${title}<span>${items.length} ${safety?"topics":"skills"}</span>`;
 const intro=safety?"What riders should know":"I can…";
 return details(heading,`<strong>${intro}</strong><ul>${items.map(item=>`<li>${item}</li>`).join("")}</ul>`,safety?"panel progressList":"plain progressList");
}
function levelGuide(target){
 main.innerHTML=`<article class="collection reference"><h1>Snowboard levels</h1>
 <p>Whistler Blackcomb · Match the rider’s current ability. Open <b>Level progress</b> for skills to watch on snow.</p>
 <div class="levelList">${wbLevels.map(({title,ability,goal,label},i)=>{
  const n=i+1;
  return `<section id="wb${label?"6plus":n}" class="panel description level${Math.min(n,6)}" aria-label="Level ${label||n}">
   <div class="ability"><span class="badge">${label||n}</span><h2>${title}</h2></div>
   <p class="can">${ability}</p>
   ${goal?`<p class="aim"><strong>Working on</strong> ${goal}</p>`:""}
   ${splits[n-1]?details("Ask the rider",riderPrompts(n),"plain"):""}
   ${levelProgress[i]?progressList(levelProgress[i]):""}
   ${n<=levels.length?`<div class="lessonLinks"><span>Lesson</span>${ageLinks(n)}</div>`:""}
  </section>`;
 }).join("")}</div>
 ${progressList(freerideTopics,true)}
 <p class="note">Check control and confidence across different conditions and pitches before moving up. Progress varies with age, coordination and strength. At Levels 5 and 6, choose tactics to suit the terrain and snow.</p></article>`;
 if(/^[1-6]$/.test(target))$("#wb"+target).scrollIntoView();
}
let previous=[];
function render(){
 const parts=location.hash.slice(1).split("/"),page=parts[0];
 const same=page==="lesson"&&previous.slice(0,3).join("/")===parts.slice(0,3).join("/")&&(parts[1]!=="1"||parts[2]!=="0"||parts[4]===previous[4]);
 const tab=page==="library"||page==="levels"?page:"home";
 document.querySelectorAll("nav a").forEach(a=>a.setAttribute("aria-current",a.hash==="#"+tab?"page":"false"));
 if(previous[0]!=="library"&&page==="library"&&parts[1]){query="";scope="all";favOnly=false}
 window.scrollTo(0,0);
 if(page==="lesson")lesson(parts);
 else if(page==="library")exerciseList(parts[1]);
 else if(page==="levels")levelGuide(parts[1]);
 else home();
 document.title=(main.querySelector("h1")?.textContent||"Lessons")+" · Slope Notes";
 main.focus({preventScroll:true});
 if(same&&$("#work"))$(".working").scrollIntoView();
 previous=parts;
}
window.addEventListener("hashchange",render);
document.addEventListener("click",e=>{
 const a=e.target.closest("a");
 if(a&&a.hash===location.hash&&a.hash.startsWith("#lesson/"))$(".working")?.scrollIntoView();
});
if("scrollRestoration" in history)history.scrollRestoration="manual";
render();
const statusButton=$("#status"), checkButton=$("#checkUpdates"), checkLabel=$("#checkLabel");
const runningVersion=$("#version").textContent;
$("#runningVersion").textContent=runningVersion;
function state(text,explanation){
 $("#availability").textContent=text;
 $("#connection").textContent=explanation;
}
statusButton.onclick=()=>$("#help").showModal();
if("serviceWorker" in navigator&&location.protocol!=="file:"){
 const sw=navigator.serviceWorker, running=Number(runningVersion.slice(1));
 const message=$("#updateMessage");
 let pending=0,checking=false,confirmInstall;
 const installed=new Promise(resolve=>{confirmInstall=resolve});
 function offerUpdate(release){
  if(release<=running||release<pending)return;
  pending=release;
  confirmInstall();
  checkLabel.textContent="Update ready";
  message.textContent="Version "+release+" is saved. Reload when you’re ready to switch. Your favourites and current lesson will be kept.";
  checkButton.textContent="Reload to use v"+release;
  checkButton.disabled=false;
 }
 function inspect(worker){
  if(!worker)return;
  const channel=new MessageChannel();
  const timer=setTimeout(()=>channel.port1.close(),5000);
  channel.port1.onmessage=({data})=>{
   clearTimeout(timer);
   channel.port1.close();
   if(sw.controller&&worker!==sw.controller)return;
   if(!data.ready){state("Retry online","Reconnect and reload to save the app.");return}
   state("Offline ready","Lessons and exercises are saved in this browser.");
   offerUpdate(data.release);
  };
  worker.postMessage("installed",[channel.port2]);
 }
 sw.addEventListener("controllerchange",()=>inspect(sw.controller));
 state("Saving…","Waiting for the offline copy to finish.");
 const registration=sw.register("./sw.js",{updateViaCache:"none"}).then(()=>sw.ready).then(reg=>{
  inspect(sw.controller||reg.active);
  return reg;
 }).catch(()=>{state("Retry online","Offline setup failed. Reconnect and reload over HTTPS.");return null});
 async function checkForUpdates(){
  if(checking||pending)return;
  checking=true;
  checkButton.disabled=true;
  checkButton.textContent="Checking…";
  message.textContent="Checking for updates…";
  const abort=new AbortController();
  const timer=setTimeout(()=>abort.abort(),15000);
  const timeout=new Promise((_,reject)=>abort.signal.addEventListener("abort",()=>reject(Error("Timeout"))));
  let latest;
  try{
   const response=await Promise.race([fetch("./?check-update="+Date.now(),{cache:"no-store",signal:abort.signal}),timeout]);
   if(!response.ok)throw Error("Check failed");
   const html=await response.text();
   const remote=html.match(/<span id="version">v(\d+)<\/span>/);
   if(!remote||Number(remote[1])<running)throw Error("Unexpected response");
   latest=Number(remote[1]);
   if(pending)return;
   if(latest===running){
    message.textContent="You’re up to date. This is the latest version of Slope Notes.";
   }else{
    message.textContent="Version "+latest+" is available. Downloading for offline use…";
    const reg=await Promise.race([registration,timeout]);
    if(!reg)throw Error("Offline setup unavailable");
    await Promise.race([reg.update(),timeout]);
    if(!pending)inspect(sw.controller||reg.active);
    // Installation can finish after update() resolves. Only the new worker
    // can confirm that the whole release is cached and ready for a reload.
    await Promise.race([installed,timeout]);
   }
  }catch{
   if(!pending)message.textContent=latest>running
    ?"Version "+latest+" is available. Couldn’t finish the download. Try again when connected."
    :navigator.onLine?"Couldn’t check for updates. Check your connection and try again.":"You’re offline. Reconnect to check for updates.";
  }finally{
   clearTimeout(timer);
   checking=false;
   if(!pending){checkButton.disabled=false;checkButton.textContent="Check again"}
  }
 }
 statusButton.onclick=()=>{$("#help").showModal();checkForUpdates()};
 checkButton.onclick=()=>pending?location.reload():checkForUpdates();
}else{
 $("#updates").hidden=true;
 checkLabel.textContent="Offline information";
 state("Local preview","Open the hosted app to check for updates.");
}
