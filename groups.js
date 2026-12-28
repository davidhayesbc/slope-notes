// WB Verbal Split p. 3. The questions are prompts, not pass criteria.
// The suggested starting points are links into the existing CASI progression.
const splits=[
 [
  ["Have you ever snowboarded before?","Start with equipment and balance.","Balance","Basics"],
  ["Can you sideslip on the carpet slope?","Check a controlled stop on each edge.","Stopping"]
 ],
 [
  ["Can you turn both ways on the carpet slope?","Check both edges before working on turns.","Review control"],
  ["Can you link turns on the carpet slope?","Check speed through linked turns.","Link turns"]
 ],
 [
  ["Can you link turns on an easy green?","Compare your heel and toe turns on green.","Check balance"],
  ["Can you link turns on greens and easy blues?","Vary turn size on familiar terrain first.","Turn shape"]
 ]
];
function splitIndex(list,option){
 return list.findIndex(st=>option.slice(2).includes(st.title));
}

// WB mixed-ability guidance, pp. 1–3. The pairings below apply the shared
// outcome approach to the existing exercises, with one task at each difficulty.
const mixed={
 "Balance":["B","On carpet, stay balanced with both feet secured.","On the same flat surface, copy a small bend and return to centre."],
 "First slides":["B","Find a stable stance during a supported glide on the flat.","On the same supported glide, stay centred while changing height slightly."],
 "Gliding practice":["B","Hold a balanced stance through a familiar glide.","On the same glide, alternate tall and small positions."],
 "Basics":["B","On flat snow, find the ready position with the free foot against the rear binding.","Slide the board gently back and forth and find the ready position again."],
 "Mobility":["B","Take small skating steps on the flat, returning weight over the front foot.","Use two pushes, place the rear foot on the board and hold a short glide."],
 "Sliding":["B","Stay centred on a short straight run to a natural stop.","Use the same runout and change between tall and small while gliding."],
 "Edge control":["E","On flat snow, tip the board to resist a push with the free foot.","Repeat on both edges, varying the angle to feel the change in grip."],
 "Stopping":["E","Stop a familiar sideslip on the red-light cue.","Choose the edge angle to stop at a visible target instead."],
 "Direction":["P","From a sideslip, drift toward one target and return to equal pressure.","Link diagonal drifts in both directions, centring between each one."],
 "Review control":["B","Keep balance over the board through a pendulum, returning to centre.","If single turns are already controlled, recover the same balance at each turn finish."],
 "Start a turn":["S","On flat snow with boards off, rehearse the turn in place.","Walk both turn shapes, leading with the eyes and bringing the hips and feet through."],
 "Single turns":["S","Guide the board toward the fall line and back on the same edge in a garland.","When ready, make one edge change, finish across the slope and control speed."],
 "Link turns":["E","Finish a single turn with a controlled traverse toward a target.","Carry the traverse into the next turn, controlling speed on both edges."],
 "Flow":["S","Follow a round line at a comfortable speed.","Vary turn size on the same slope while matching the group’s pace."],
 "Check balance":["B","Stay centred through familiar linked turns.","Compare riding slightly forward, back and centred. Return to the most stable stance."],
 "Turn shape":["S","Repeat matching rounded turns at a steady speed.","Link medium, long and short turns while keeping the group’s pace."],
 "Steering":["S","On flat snow, turn the imaginary jar lid with both knees.","On the same flat area, twist the feet beneath quiet shoulders and feel the board respond."],
 "Pressure":["P","Bend and extend the legs in a controlled traverse on smooth snow.","Where suitable, let each leg absorb a small roll without leaving the snow."],
 "Timing":["T","Use a steady count through linked turns.","Match a partner’s turn timing on a separate line with safe spacing."]
};

// WB Mountain Scavenger Hunt p. 1. These are stationary group prompts.
const hunt=[
 ["signs","Read the mountain","Spot a banner or sign and ask what action it calls for.","What does that sign tell us to do?","A merge means watch for people joining the run. In a slow zone, slow down throughout the area."],
 ["uniforms","Who can help?","Look for people in different uniforms and identify their jobs.","Can you spot ski patrol? How do you know?","Look for red with a white cross for patrol and yellow for mountain safety."],
 ["textures","Snow detective","Compare two patches of snow without riding over to them.","Where can you see corduroy? Which patch looks shiny?","Grooming can leave parallel lines. A shiny, smooth patch may be icy."],
 ["restSpot","Pick a rest spot","Compare a visible spot at the side with a spot hidden below a roll.","Could a rider above us see us if we stopped there?","Choose a visible spot out of the traffic line. Avoid blind rollers and the middle of a run."],
 ["liftSpot","Spot the lifts","Identify the ways people are travelling uphill from where you are standing.","What takes people up without lifting them off the snow?","A carpet carries riders along the surface. Look for chairs or gondolas overhead too."]
];
for(const [id,name,demo,say,watch] of hunt){
 add(id,name,"Q","Build mountain awareness while the group is together.",demo,say,watch,"WB Mountain Scavenger Hunt p. 1","Regroup first · stay in one safe spot");
 library[id].hunt=true;
}
