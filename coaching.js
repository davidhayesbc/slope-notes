"use strict";
// Symptoms, checks and corrective choices paraphrased from the local CASI
// guides and Snowboard Skills and Drills. The last column stays off screen.
const observations=[
 ["Basics","Can’t stand up on the heel edge","Check whether the board is too far from the hips or pointing down the slope.","Bring the board across the hill and close to you. Reach forward as you stand.","The edge holds and the rider can balance after standing.","stand","R76–77 · D4,18"],
 ["Sliding","Looks down and loses balance gliding","Look for stiff legs, eyes on the feet or weight moving away from centre.","Look ahead. Stay soft through your ankles, knees and hips.","The rider stays over the board through a short glide to a natural stop.","tall","R70,73,130 · D3"],
 ["Control","Board spins during a sideslip","Check for more pressure on one foot. That can send the board diagonally.","Bring the pressure back to both feet. Keep your board across the hill.","The rider slips straight down and can stop without twisting.","slip lights","R77–79 · D3"],
 ["Control","Wobbles on the toe edge","Look for a rider balancing on tiptoe with stiff ankles.","Face uphill. Relax your ankles and stand on the balls of both feet. Move your knees toward the slope to slow.","The rider can release and grip the toe edge gradually.","toeBalance slip","R77–78"],
 ["Control","Can’t reverse a falling leaf","Check whether the rider keeps pressing the same foot instead of returning to centre.","Come back to an even sideslip. Now press gently toward the other target.","They regain control in the middle before drifting the other way.","leaf slip","R79–80 · D4"],
 ["Turning","Catches an edge on a first turn","Watch the order of the edge change. Does the board flatten briefly as it points downhill?","Ease off the first edge. Let the board go flat, then move onto the new edge.","On a gentle slope, one turn finishes across the hill under control. Check both directions separately.","turn walk","R83–86 · D5"],
 ["Turning","Can’t finish the first toe turn","Look for the arms turning alone, or pressure moving to the back foot before the board comes around.","Turn your hips through the curve. Move the front knee over your toes, then settle onto both feet to finish.","The board comes across the slope on the toe edge and slows.","button turn","R84–86 · D5"],
 ["Turning","Hesitates before pointing downhill","Check comfort on both edges and whether the rider is ready to commit to a turn.","Start to guide the board downhill, then steer it back across on the same edge.","The rider can start and finish an arc on either edge. Only progress to an edge change when ready.","garland","R83,86,89,174"],
 ["Flow","Picks up speed between turns","Check how long the board points downhill and whether each turn finishes across the slope.","Make the curve rounder. Ride across toward your target before the next turn.","Speed settles on both heel and toe turns without a long run down the fall line.","shapes link","R87–88 · D5–6"],
 ["Flow","Pauses between linked turns","Watch for a gap between finishing one turn and starting the next. Check where the rider looks.","Look ahead to your next turn. Give heels and toes the same beat.","Turns link smoothly with a similar rhythm on each side.","garland rhythm","R96,178 · D6"],
 ["Flow","Shoulders twist against the board","On linked turns, check whether the upper body is doing most of the steering.","Keep your shoulders aligned with the board. Shine your knee lights around the turn.","The feet and knees steer while the upper body stays quiet.","lightsK jar","R96,174–175 · D8"],
 ["Flow","Heel edge chatters","Look for locked knees and sudden pressure changes during the heel turn.","Try one heel turn. Keep your knees and ankles soft as the edge grips.","Pressure stays more even through the arc. Repeat on the toe edge.","softArc bend","R96,98"],
 ["Carving","Tail skids out of a carve","Check edge angle, excessive pivot and whether too much weight moves over the front foot.","Try one traverse. Balance over both feet and adjust the edge until the tail follows the nose.","A narrow line replaces the wide smear. Try the other edge before linking arcs.","carveAcross sidecut","R97–98,176"],
 ["Carving","Folds at the waist on edge","Check whether the rider bends at the waist to reach the snow.","Imagine a drink on each shoulder. Use your lower joints to tip the board without spilling.","The rider stays balanced over the edge as the board tips.","drinks pour","R98,175–176"],
 ["Carving","Carved turns start too late","Watch for a rushed top half of the arc. Look for the point where the edge starts to grip.","Picture a clock. Can you get the edge working at ten or two?","The new edge grips before the fall line and the turn becomes rounder.","clock sponsor","R108,175–176 · D14"],
 ["Bumps","Gets bounced around in chop","Look for a tall stance or stiff lower joints.","Lower your hips a little. Let your legs move independently like shock absorbers.","The board follows the snow while the upper body stays stable.","rolls cowboy","R99–100 · D9"],
 ["Bumps","Board lifts off small rolls","Check for weight held over the back foot or legs that stay the same length over the crest.","Keep your hips low between your feet. Flex over the top and extend into the hollow.","Both ends of the board follow the snow without an unintended jump.","rolls bumpTraverse","R100,110 · D6"],
 ["Bumps","Can’t steer through bumps","Watch for straight legs and the shoulders trying to turn the board.","Soften over the bump. Keep your upper body quiet while your knees and feet guide the board.","The legs absorb the terrain and the board turns without a big shoulder swing.","bumpTraverse fish","R100,110"],
 ["Switch","Catches an edge riding switch","Check whether the rider hangs back instead of moving over the new front foot.","As you start, bring your nose over the toes of the new front boot.","The board enters a single switch turn without catching. Try each direction before linking.","switchStart switchOne","R101–102 · D10"],
 ["Switch","Overturns when riding switch","Check whether the rider stays too far over the new front foot.","Find equal weight on both feet as you finish. Compare that with riding farther forward.","The rider can finish the turn without continuing to spin.","fore switchLink","R102,173–174"]
];
add("toeBalance","Ballerina and cowboy","B","Find a stable toe-edge stance.","Facing uphill on the toe edge, compare standing high on tiptoe with relaxed ankles and knees apart. Settle over the balls of both feet.","Can you relax your ankles and give your knees room?","The rider can adjust the edge without balancing on tiptoe.","R78");
add("softArc","Soft knees through one arc","P","Maintain pressure as the edge grips.","On familiar terrain, isolate a heel turn. Make small changes in knee and ankle flex to hold steady pressure, then try a toe turn.","Can you keep the edge quiet as you bend?","The board holds more smoothly through each arc.","R96,98");
const eyeIcon='<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3.2"/></svg>';
function coachGuide(step){
 const relevant=step?[...step.main,...step.more]:[];
 const rank=row=>row[5].split(" ").some(id=>relevant.includes(id));
 const ordered=observations.slice().sort((a,b)=>Number(rank(b))-Number(rank(a)));
 const topics=[...new Set(observations.map(row=>row[0]))];
 return `<details class="guide"><summary>${eyeIcon} What am I seeing?</summary>
 <div class="guideBody"><p>Choose what you see. Try one change on familiar terrain, then watch again.</p>
 <label>Show <select aria-label="Filter riding problems"><option value="">All riding problems</option>${topics.map(t=>`<option>${t}</option>`).join("")}</select></label>
 ${ordered.map(([topic,title,cause,cue,watch,ids])=>`<details class="observation" name="problem" data-topic="${topic}" data-drills="${ids}">
 <summary><small>${topic}</small>${title}</summary>
 <div class="advice"><p><b>What to check</b> · ${cause}</p><div class="say"><span>Try saying</span>“${cue}”</div>
 <p><b>Watch again</b> · ${watch}</p><h3>Try a drill</h3><div class="fixes"></div></div></details>`).join("")}
 </div></details>`;
}
document.addEventListener("change",e=>{
 if(!e.target.matches(".guide select"))return;
 for(const row of e.target.closest(".guide").querySelectorAll(".observation")){
  row.hidden=!!e.target.value&&row.dataset.topic!==e.target.value;
  if(row.hidden)row.open=false;
 }
});
document.addEventListener("toggle",e=>{
 const item=e.target;
 if(!item.open||!item.matches(".observation"))return;
 const fixes=item.querySelector(".fixes");
 if(!fixes.children.length)fixes.innerHTML=item.dataset.drills.split(" ").map(id=>card(id)).join("");
},true);

const diagrams=(()=>{
const navy='#112f51',grey='#45637b',teal='#007d76',gold='#ffb539',snow='#eef7fc';
const path=(d,stroke=navy,w=3,attr='')=>'<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+attr+'/>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const text=(x,y,label,size=15,col=navy,bold=600,anchor="start")=>'<text x="'+x+'" y="'+y+'" font-family="Segoe UI,Arial,sans-serif" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+bold+'" fill="'+col+'">'+label+'</text>';
const place=(x,y,s,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+')">'+s+'</g>';
const arrow=(x,y,a,c=teal)=>place(x,y,'<path d="M-7 -6 5 0 -7 6 -4 0Z" fill="'+c+'"/>',a);
function board(x,y,foot){
 return place(x,y,'<rect x="-28" y="-7" width="56" height="14" rx="7" fill="'+navy+'"/>'+[-1,1].map(side=>circle(side*11,0,foot===side?6:4,foot===side?gold:'#fff')).join(''));
}

const down=text(283,22,'Downhill',12,grey,600,'end')+path('M289 13v15',grey,1.8)+arrow(289,30,90,grey);
let leaf=down+path('M64 32 C100 34 202 65 231 85 V108 C198 133 100 157 65 174 V199',teal,4)
 +arrow(152,55,17)+arrow(151,144,161)+arrow(65,195,90)
 +board(64,32,1)+board(231,85,0)+board(222,115,-1)+board(65,174,0)
 +text(26,16,'Press right',12)+text(270,67,'Even',12,grey,600,'end')+text(272,139,'Press left',12,navy,600,'end')
 +circle(136,205,5,gold)+text(148,209,'More pressure',12,grey);
function rider(x,y,flex){
 const hip=flex?-32:-54,knee=flex?-21:-26,dx=flex?24:18,shoulder=hip-24;
 let s=path('M-36 -4 Q-33 0 -28 0 H28 Q33 0 36 -4',navy,4);
 for(const sign of [-1,1]){
  const hx=sign*8,kx=sign*dx,fx=sign*15;
  s+=path('M'+hx+' '+hip+' L'+kx+' '+knee+' L'+fx+' -5',navy,9)+
  path('M'+(fx-4)+' -4h8',navy,6)+circle(kx,knee,3.3,gold);
  s+=path('M'+sign*9+' '+shoulder+'l'+sign*14+' 7 '+sign*12+' -3',teal,7)+circle(sign*35,shoulder+4,4,navy);
 }
 s+='<rect x="-12" y="'+(shoulder-4)+'" width="24" height="31" rx="8" fill="'+teal+'"/>'+path('M0 '+(shoulder-1)+'v22','#71d4bd',1.5);
 s+=circle(0,shoulder-15,11,navy)+'<rect x="-6" y="'+(shoulder-18)+'" width="17" height="7" rx="3" fill="'+gold+'"/>';
 return place(x,y,s);
}
let bumps='<path d="M0 166 H50 C99 166 104 135 150 135 S201 166 250 166 H300 V213 Q300 226 287 226 H13 Q0 226 0 213Z" fill="#d6eaf7"/>'+
 path('M0 166 H50 C99 166 104 135 150 135 S201 166 250 166 H300','#78abc8',3)+
 path('M26 34H268',teal,2.5)+arrow(270,34,0)+text(150,21,'Across the slope',12,grey,600,'middle')+
 rider(49,164,false)+rider(150,133,true)+rider(251,164,false)+
 text(49,195,'Approach',13,navy,600,'middle')+text(150,195,'Flex',13,navy,700,'middle')+text(251,195,'Extend',13,navy,600,'middle');
let turns=down+path('M121 13V211','#a6c5d9',1.6,'stroke-dasharray="4 5"')+
 path('M121 14 C5 14 5 71 121 71 S196 116 121 116 S62 150 121 150 S163 177 121 177 S83 201 121 201',teal,4)+
 circle(121,14,5,navy)+arrow(34,43,90)+arrow(193,93,90)+arrow(71,133,90)+arrow(159,164,90)+arrow(125,201,0)+
 text(218,56,'Large',14)+text(218,123,'Medium',14)+text(218,189,'Short',14);

const images={};
function picture(ids,view,description,scene){
 const svg='<svg viewBox="0 0 300 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+description+'"><rect width="300" height="226" rx="12" fill="'+snow+'"/>'+scene+'</svg>';
 for(const id of ids.split(" "))images[id]={svg,view,description};
}
const overhead="From above", front="From downhill";
const mid=(x,y,str,size=14)=>text(x,y,str,size,navy,600,"middle");
const dash=d=>path(d,'#91b4cc',1.5,'stroke-dasharray="5 5"');
const direction=path("M57 29H238",teal,2.6)+arrow(240,29,0)+mid(150,18,"Direction of travel",12);
picture("leaf",overhead,"Press toward the target, return to an even sideslip, then reverse.",leaf);
picture("rolls bumpTraverse",front,"Flex over the crest and extend into the hollow. Keep the board on the snow.",bumps);
picture("tornado",overhead,"Quicken the movements as the turns get smaller. Keep riding speed controlled.",turns);
picture("stand",front,"Start with the board held across the slope. Bring it close and reach forward to stand.",
 path("M12 174H288","#90b6cc",3)+
 path("M60 112L60 145L76 122L82 165 M60 145L44 122L38 165",navy,9)+
 path("M60 113L61 142",teal,21)+circle(60,88,12,navy)+path("M54 89h13",gold,6)+
 path("M51 113L26 134L15 169 M69 113L83 103L94 94",teal,7)+circle(15,169,5,navy)+circle(94,94,5,navy)+
 path("M24 162 Q28 168 32 168 H88 Q92 168 96 162",navy,5)+
 path("M115 122H173",teal,3)+arrow(174,122,0)+rider(233,170,false)+mid(60,201,"Board close",13)+mid(233,201,"Stand tall",13));
picture("tall bend",front,"Stay balanced over the board as you change height.",
 path("M10 170H290","#90b6cc",3)+rider(52,167,false)+rider(150,167,true)+rider(248,167,false)+
 path("M48 47 Q150 98 252 47",teal,2.5)+arrow(252,47,-25)+mid(52,196,"Tall")+mid(150,196,"Small")+mid(248,196,"Tall"));
picture("slip lights",overhead,"Keep pressure even and the board across the slope. Grip the edge to slow and stop.",
 down+dash("M95 18V202")+board(95,38,0)+board(95,107,0)+board(95,174,0)+
 path("M95 55v31 M95 124v21",teal,4)+arrow(95,87,90)+arrow(95,146,90)+
 path("M57 189H133",teal,4)+text(143,43,"Even feet")+text(143,112,"Sideslip")+text(143,178,"Grip to stop"));
picture("slow",overhead,"Sideslip as slowly as you can while keeping the board moving.",
 down+dash("M77 20V204")+[35,82,129,176].map(y=>board(77,y,0)+path("M77 "+(y+13)+"v12",teal,3)+arrow(77,y+25,90)).join("")+
 text(122,41,"Sideslip")+text(122,88,"Slowly")+text(122,135,"Keep moving")+text(122,182,"No stops"));
picture("across",overhead,"Check uphill, hold an edge across the slope and stop with pressure even.",
 down+path("M52 53L202 126Q238 144 243 170",teal,4)+arrow(136,93,26)+
 place(52,53,board(0,0,0),26)+board(243,170,0)+path("M206 186h74",teal,3)+
 text(17,23,"Check uphill",13)+text(30,123,"Hold the edge",13)+mid(242,207,"Stop",13));
const pressureKey=circle(85,205,5,gold)+text(97,210,"More pressure",13,grey);
const pressureBoard=(x,y,foot)=>place(x,y,'<g transform="scale(1.4)">'+board(0,0,foot)+'</g>');
picture("fore",overhead,"Compare pressure over the front foot, the rear foot and both feet evenly.",
 direction+pressureBoard(57,103,1)+pressureBoard(150,103,-1)+pressureBoard(243,103,0)+
 mid(57,144,"Front")+mid(150,144,"Back")+mid(243,144,"Centred")+pressureKey);
picture("button",overhead,"Press the lead foot as you start. Finish the turn with equal pressure.",
 direction+pressureBoard(77,106,1)+pressureBoard(223,106,0)+path("M128 106h43",teal,3)+arrow(170,106,0)+
 mid(77,83,"Start")+mid(223,83,"Finish")+mid(77,143,"Lead foot",13)+mid(223,143,"Both feet",13)+pressureKey);
picture("garland",overhead,"Ease the edge toward the fall line, then steer back across on that same edge. Repeat.",
 down+path("M22 40 C98 40 26 106 125 106 S153 175 270 175",teal,4)+
 circle(22,40,5,navy)+arrow(65,71,75)+arrow(126,106,0)+arrow(185,141,72)+arrow(271,175,0)+
 text(19,22,"Traverse",13)+text(89,65,"Ease the edge",13)+text(16,132,"Grip again",13)+mid(172,205,"Stay on one edge",14));
picture("turn switchOne",overhead,"Start across the slope. Flatten briefly in the fall line and finish across the hill on the new edge.",
 down+path("M53 43H120 C247 43 247 183 120 183H53",teal,4)+
 board(53,43,0)+place(215,113,board(0,0,0),90)+board(53,183,0)+arrow(135,44,5)+arrow(135,182,175)+
 text(23,23,"Starting edge",13)+text(66,108,"Flat base",14)+path("M135 105h57",grey,1.5)+
 text(22,208,"Finishing edge",13));
const linked=path("M91 22H158C259 22 259 111 158 111H97C-2 111 -2 202 97 202H181",teal,4)+
 circle(91,22,5,navy)+arrow(234,67,90)+arrow(124,111,180)+arrow(23,157,90)+arrow(181,202,0);
picture("link",overhead,"Travel across the slope between turns. Pick a target to finish each arc.",down+linked+
 mid(139,88,"Ride across",13)+mid(144,180,"Ride across",13));
picture("rhythm switchLink",overhead,"Match the timing and shape of heel and toe turns.",down+linked+
 mid(126,65,"One beat",14)+mid(132,162,"Same beat",14));
picture("shapes",overhead,"Compare open turns with rounder turns that finish farther across the slope.",
 dash("M150 34V208")+mid(76,23,"Open")+mid(225,23,"Rounder")+
 path("M72 49C121 104 24 138 73 196",teal,4)+circle(72,49,5,navy)+arrow(73,196,52)+
 path("M211 49C298 49 298 123 221 123 S151 196 245 196",teal,4)+circle(211,49,5,navy)+arrow(245,196,0)+
 arrow(146,125,90,grey));
picture("corridor",overhead,"Start with a sideslip, turn to the other edge and progressively shorten the slides.",
 down+dash("M38 11V217 M142 11V217")+path("M52 17V78 C52 108 129 82 129 116 V138 C129 165 52 139 52 171 V179 C52 202 129 180 129 212",teal,4)+
 circle(52,17,5,navy)+arrow(52,54,90)+arrow(129,132,90)+arrow(52,175,90)+arrow(129,213,90)+
 text(156,62,"Sideslip",14)+text(156,80,"about 15 m",13,grey)+text(156,132,"Shorter slide",14)+text(156,200,"Link turns",14));
const dial=(x,hour)=>{
 const left=hour===10,ang=(hour-3)*Math.PI/6;
 const spot=(r)=>[x+Math.cos(ang)*r,111+Math.sin(ang)*r];
 let face='<circle cx="'+x+'" cy="111" r="56" stroke="#adc8db" fill="white" stroke-width="2"/>';
 for(let n=0;n<12;n++)face+=place(x,111,place(48,0,path('M0 0h4',grey,1.5)),n*30);
 return face+path("M"+x+" 55a56 56 0 0 "+(left?0:1)+" 0 112",teal,4)+arrow(x+(left?-56:56),111,90)+
 circle(...spot(56),7,navy)+circle(...spot(56),5,gold)+mid(...spot(33),String(hour),14)+mid(x,194,hour+" o’clock",14);
};
picture("clock",overhead,"Picture the new edge gripping high on each arc, before the board points straight downhill.",
 mid(150,24,"Engage the new edge",14)+dial(78,10)+dial(222,2));
picture("carveAcross sidecut",overhead,"A clean edge leaves a thin track. Look for the tail following the path of the nose.",
 down+path("M25 35Q90 146 259 122","#b7cede",15)+path("M25 35Q90 146 259 122",teal,3)+
 place(26,36,board(0,0,0),55)+arrow(129,110,17)+place(259,122,board(0,0,0),-8)+
 mid(150,168,"One pencil line",16)+mid(150,191,"Tail follows nose",13));
picture("rail",overhead,"Roll briefly from one edge to the other. Make thin tracks on very mellow terrain.",
 down+dash("M108 12V214")+path("M108 14 C37 46 179 81 108 113 S179 179 108 213",teal,3)+
 circle(108,14,5,navy)+arrow(128,89,80)+arrow(108,213,150)+text(14,51,"Toe",14)+text(160,91,"Heel",14)+text(14,153,"Toe",14)+text(160,190,"Heel",14));
return images;
})();

const movementIcon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="5" r="2.5"/><path d="M8 5h7a3.5 3.5 0 1 1 0 7H8a3.5 3.5 0 1 0 0 7h12m-4-4 4 4-4 4"/></svg>';
function movement(id){
 if(!diagrams[id])return "";
 return `<details class="movement" data-drill="${id}"><summary>${movementIcon} Movement diagram</summary><div class="drawing"></div></details>`;
}
function graphic(id){
 const {view,description,svg}=diagrams[id];
 return `<figure><div class="viewAngle">${view}</div>${svg}<figcaption>${description}</figcaption></figure>`;
}
document.addEventListener("toggle",e=>{
 const item=e.target;
 if(!item.open||!item.matches(".movement"))return;
 const slot=item.querySelector(".drawing"),id=item.dataset.drill;
 if(!slot.children.length)slot.innerHTML=`<button class="enlarge" type="button" data-enlarge="${id}" aria-haspopup="dialog" aria-label="Enlarge ${library[id].name} diagram">${graphic(id)}<span>Enlarge diagram ↗</span></button>`;
},true);
document.addEventListener("click",e=>{
 const button=e.target.closest("[data-enlarge]");
 if(!button)return;
 const id=button.dataset.enlarge, dialog=document.getElementById("diagramViewer");
 dialog.querySelector("h2").textContent=library[id].name;
 dialog.querySelector(".expandedDrawing").innerHTML=graphic(id);
 dialog.showModal();
});
