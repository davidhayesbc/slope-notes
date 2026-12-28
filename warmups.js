// Additional warm-ups reviewed by the instructor. Keep these separate from the source drills.
const bootGames = [
 ["penguin","Penguin Walk","B","Waddle in little steps. Flap your wings, pause and balance briefly on each foot.","Show me tiny penguin steps. Can you freeze on one foot?","A steady pause on either foot."],
 ["dino","Dinosaur Stomp","P","Take big dinosaur steps, then sneak quietly like a tiny dinosaur. Alternate heavy and light steps.","Can you make your footsteps disappear?","A deliberate change in how heavily the boots land."],
 ["snowman","Melting Snowman","B","Stand tall like a snowman. Melt slowly as the sun comes out, then grow tall again when it snows.","Here comes the sun. How slowly can you melt?","The legs bend and straighten while both feet stay planted."],
 ["mirror","Magic Mirror","T","Face the group. Lead slow reaches, turns and bends for them to mirror. Invite children to take turns leading.","You’re my mirror. Can you move at the same time as me?","The group matches the leader’s movements without rushing."],
 ["pizza","Make a Pizza","S","Reach up for ingredients, bend to put them on the pizza, turn to collect toppings and stretch to toss the dough.","Which topping is over there? Turn and reach for it!","The head and torso turn together in both directions."],
 ["rocket","Rocket Launch","P","Bend down for a countdown from five. Stretch tall at launch with boots on the ground. Choose a new destination each time.","Five, four, three, two, one… reach for the moon!","A smooth push through both feet to stand tall."],
 ["bears","Sleeping Bears","B","Walk like bears. Curl down when winter arrives, then wake up, stretch and move again in spring.","Winter’s here. Curl up! Now spring is coming…","Controlled changes of height and a balanced return to walking."],
 ["ninja","Ninja Training","B","Combine silent steps, slow squats and short one-foot balances. Dodge imaginary obstacles on the spot.","Can you sneak past me without making a sound?","Quiet steps and a stable pause on either leg."],
 ["surf","Surf’s Up","P","Stand sideways like a surfer. Shift gently from one foot to the other and bend the legs to absorb imaginary waves.","Here comes a wave. Let your legs soak it up.","Both feet stay planted while the legs adjust."],
 ["game","Snowboard Controller","T","Call out crouch, turn, balance, freeze or slow motion. Let a child take over as the controller.","Slow motion… turn… freeze! Who wants the controls?","Children respond to each cue and can stop in balance."],
 ["basketWarm","Basketball Challenge","T","Dribble an imaginary ball low, swap hands, reach up to shoot and return to a ready stance.","Low dribble, switch hands, shoot, ready!","Arms and legs move together through the sequence."],
 ["dance","Snowboard Dance Party","T","Start a sequence in a riding stance. Each child adds one bend, reach or turn. Repeat the sequence together.","What move should we add to our dance?","Everyone can repeat the rhythm together."],
 ["hero","Superhero Training","B","Practise a soft landing pose, stretch into a flying pose, duck under an imaginary obstacle and look ahead.","Duck under the bridge. Where are you flying next?","They look up and stay balanced as their height changes."],
 ["balanceMaster","Balance Master","B","In riding stance, slowly move the arms, turn the head or change height. Change one thing at a time.","Can you look over your shoulder without stepping?","The rider adjusts without losing their stance."],
 ["circuit","Athletic Movement Circuit","B","Alternate easy marching knee lifts, controlled squats, ankle rocks and gentle torso turns.","Keep it smooth. Which movement feels most like riding?","A comfortable range of movement with controlled transitions."],
 ["reaction","Reaction Challenge","E","In a riding stance, call heels, toes, tall, low or neutral in an unpredictable order. Rock gently within the boots.","Toes… neutral… low… heels!","They can shift toward either edge and return to centre."],
 ["shadow","Shadow Snowboarding","T","Pair up with space between partners. One rider demonstrates slow simulated turns and changes of height. The other mirrors, then leads.","Match your partner’s timing, then switch leaders.","Partners match changes in direction and height."],
 ["imaginary","Imaginary Run","S","Narrate a run with turns and rollers. In place, look through each turn, guide the knees and soften the legs over rollers.","Long heel turn, now a roller. What comes next?","Eyes and knees move together through the simulated turns."],
 ["slowMotion","Slow-Motion Challenge","P","Move slowly between tall and low positions. Shift weight from foot to foot, then add a gentle turn of the body.","Can you make the weight shift even smoother?","A gradual transfer between feet without a sudden step."]
];
const boardGames = [
 ["traffic","Traffic Lights Plus","E","On a familiar edge, sideslip on green, slow on amber and stop on red. Leave room to stop.","Green, amber… can you slow down before red?","The rider can reduce speed before coming to a stop."],
 ["parking","Parking Spaces","E","Pick clear, visible stopping places outside traffic. One at a time, sideslip or traverse to a space and stop under control.","Choose your space. Can you park right there?","They adjust speed early and stop in the chosen space."],
 ["volume","Volume Control","E","During a familiar sideslip, use an imaginary dial to vary between slow and slower. Turn it to zero for a stop.","Turn the volume down a little. Now mute it.","Small changes in edge angle produce deliberate speed changes."],
 ["tracks","Copy My Tracks","S","Lead round turns on an easy, familiar run. Leave a safe gap between riders. Have them follow the shape of your path.","Can you draw the same curves as me?","The group varies turn shape while keeping speed and spacing steady."],
 ["giant","Giant and Dwarf","B","On familiar linked turns, alternate a taller stance with a comfortably lower one. Keep knees soft in both.","One tall turn, one small turn. Which feels steadier?","Balance stays centred as the rider changes height."],
 ["beat","Rhythm Rider","T","Pick an easy imaginary beat and link turns in time on a familiar run. Choose a slower beat if needed to keep control.","Hear the beat. Can both turns take the same time?","Even timing on heels and toes without speeding up."]
];
function addGame(row,age,level){
 const [id,name,focus,demo,say,watch]=row;
 const mode=level?"board":"boots";
 const setup=level?"On board · Level "+level+" · easy terrain":"Boots only · Ages "+ages[age]+" · flat ground";
 add(id,name,focus,gameGoals[id],demo,say,watch,"",setup);
 Object.assign(library[id],{game:true,mode,age,level});
}
const gameGoals={
 penguin:"Find balance as weight moves from boot to boot.",
 dino:"Explore how much force goes through each step.",
 snowman:"Stay centred while bending and straightening.",
 mirror:"Match another person’s timing and direction.",
 pizza:"Connect looking and reaching with turning the body.",
 rocket:"Feel both legs push evenly as the body rises.",
 bears:"Recover a steady stance after curling down.",
 ninja:"Move quietly and regain balance after each step.",
 surf:"Explore pressure shifts and absorption before riding.",
 game:"Respond to a change of cue while staying in control.",
 basketWarm:"Coordinate a low stance with a timed reach.",
 dance:"Remember and repeat a movement rhythm as a group.",
 hero:"Keep looking ahead while moving between high and low positions.",
 balanceMaster:"Keep the lower body stable as the upper body moves.",
 circuit:"Explore the range of movement available in boots.",
 reaction:"Recognize heel, toe and neutral positions by feel.",
 shadow:"Coordinate simulated turns with a partner.",
 imaginary:"Rehearse steering and absorbing changes in terrain.",
 slowMotion:"Control the rate of weight transfer between feet.",
 traffic:"Check that riders can slow down before they need to stop.",
 parking:"Choose a stopping point and judge when to apply the edge.",
 volume:"Make small adjustments to sideslip speed.",
 tracks:"Use turn shape to follow a chosen line.",
 giant:"Compare balance at different riding heights.",
 beat:"Match the duration of heel and toe turns."
};
bootGames.forEach((row,i)=>addGame(row,i<7?0:i<14?1:2,0));
boardGames.forEach((row,i)=>addGame(row,null,i<3?2:3));

// Each lesson keeps its own current choice while the instructor changes stages.
const warmState=new Map();
function warmPool(level,age,mode){
 const ids=Object.values(library).filter(e=>e.game&&e.mode===mode&&
  (mode==="boots"?e.age===age:e.level===level)).map(e=>e.id);
 const base=mode==="boots"?warmups[0][age]:warmups[level-1][age];
 return [...new Set([...ids,...base])];
}
function warmChoice(l,a){
 const key=l+"-"+a;
 if(!warmState.has(key))warmState.set(key,{mode:l===1?"boots":"board",decks:{}});
 const state=warmState.get(key);
 const mode=state.mode;
 if(!state.decks[mode]){
  const pool=warmPool(l,a,mode);
  state.decks[mode]={pool,id:pool[0],remaining:pool.slice(1)};
 }
 return state.decks[mode];
}
function nextWarm(deck){
 if(!deck.remaining.length)deck.remaining=deck.pool.filter(id=>id!==deck.id);
 const index=Math.floor(Math.random()*deck.remaining.length);
 deck.id=deck.remaining.splice(index,1)[0];
}
