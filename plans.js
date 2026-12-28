// The lists are instructor navigation, not prescribed CASI lesson schedules.
// Each stage includes a primary sequence and other ways to practise or review.
const stage=(title,goal,main,more,check,ref)=>({title,goal,main:main.split(" "),more:more.split(" "),check,ref});
const starts = {
 young:[
 stage("Balance","Feel secure before moving on snow.","yard carpet","boots freeze","Comfortable standing with both feet secured. Find a suitable aid before towing.","R128–129"),
 stage("First slides","Get comfortable moving with both feet in.","tow jstop","carpet boots","Practise supported glides first. Try a J-stop only when balanced on a mellow slope with a safe runout.","R128–129"),
 stage("Gliding practice","Give them time to explore before Control.","jstop tall","animal tow","Balanced, comfortable glides and stops. Repeat before trying Control.","R129–130")],
 standard:[
 stage("Basics","Get comfortable with equipment and movement.","yard attach ready","boots freeze","They manage the front binding and stand balanced on the flat.","R66, 69–70 · D3"),
 stage("Mobility","Move independently in the learning area.","skate climb","ready push","They can skate on flat snow and grip the slope when stepping.","R71–72 · D3"),
 stage("Sliding","Enjoy a balanced glide to a natural stop.","glide drag","push tall animal jturn","They glide comfortably at walking speed and experiment with toe and heel drag.","R73–75 · D3"),
 stage("Edge control","Feel how to slide, slow down and stop.","gas drift","staticEdge drag","They control the slide on both edges with the free foot available.","R75–77")],
 control:[
 stage("Stopping","Control the speed of a sideslip.","stand slip lights","bugs fuel slow target","They stop on request. Work toward both edges without rushing the toe side.","R77–78, 130 · D3"),
 stage("Direction","Move side to side on a familiar edge.","leaf power","fuel target across","They regain control before changing direction. Check both edges and traverses before Level 2. Power Pendulum on one edge is a possible first-day goal.","R79–81, 89 · D4 · WB2")],
 two:[
 stage("Review control","Check speed and direction on both edges.","across power","leaf lights fuel","Comfortable controlling both edges and willing to turn on suitable terrain. If needed, revisit Level 1.","R83, 89 · D4–5"),
 stage("Start a turn","Explore initiation without committing to a new edge.","rotate garland","walk power","They can move toward the fall line and return across the hill on the original edge.","R86, 174"),
 stage("Single turns","Change edges and finish each turn in control.","turn","bus button walk garland","Both heel and toe turns finish under control before another begins.","R83–87 · D5"),
 stage("Link turns","Travel across the slope between turns.","link bend novice","basket rhythm turn","They link five turns without stopping or falling, with good balance and little counter-rotation.","R87–88 · D6"),
 stage("Flow","Regulate speed while riding greens.","shapes rhythm","follow tornado novice","They can link turns on green terrain with good control. Revisit shape and timing on either side as needed.","R88 · D6 · WB2")],
 three:[
 stage("Check balance","Compare linked heel and toe turns on easy greens.","fore rhythm","follow garland butter","Look for equal confidence, consistent turn shape and control on both edges.","D7 · R173, 178"),
 stage("Turn shape","Adapt turn size while managing speed.","shapes tornado","rhythm cat partners","Try three medium, three long and three short turns. Watch for consistent speed.","D7 · R88, 178"),
 stage("Steering","Use the knees and feet to guide the board.","jar lightsK","disks fish garland","Lower body helps steer without counter-rotating the upper body.","D8 · R174–175"),
 stage("Pressure","Absorb terrain while staying balanced.","cowboy rolls","bend novice","Legs work independently over gentle rolls, board in contact with snow. Stay on easy terrain if needed.","D6–7 · R177"),
 stage("Timing","Maintain rhythm and adapt to another rider.","rhythm sync","partners tornado cat","Both turns have similar timing. Work toward linked blue turns only when ready for the terrain.","D7–8 · R132, 178 · WB2")]
};
// Keep stage indices stable for existing bookmarks and saved lessons.
const phases=["Basics","Sliding","Control","Turning","Flow"];
const phaseNumbers={young:[1,2,2],standard:[1,1,2,3],control:[3,3],two:[3,4,4,5,5],three:[5,5,5,5,5]};
for(const [key,stages] of Object.entries(starts)){
 stages.forEach((s,i)=>s.phase=phaseNumbers[key][i]);
}
// WB levels describe placement. These are coaching options for riders who
// already link turns. The chapter 6 focuses build on QuickRide Flow.
const groom="Choose open groomed terrain with room to finish turns. Check uphill and leave space for others.";
const smallBumps="Use small bumps on an easy blue. Start with a traverse on each edge.";
const easy="Use familiar, easy terrain with a consistent pitch. Keep the whole group in sight.";
const choose="Check the line from a safe spot. Look for merges, changes in snow and places to stop in view from above.";
function focusStep(title,goal,main,more,check,terrain,ref,skill,simple,challenge){
 return {...stage(title,goal,main,more,check,ref),phase:5,terrain,mix:[skill,simple,challenge]};
}
starts.four=[
 focusStep("Early edge","Build grip earlier in groomed turns.","clock spray","sponsor pour fish","Look for spray to the sides on both turns and flexion just after the edge change.",groom,"D9 · R175–176","E","Work on the spray from one edge at a time.","Link turns, engaging each edge before the fall line."),
 focusStep("First carves","Leave a thin track on both edges.","carveAcross rail","pour sidecut drinks","The tail follows the nose. Check the tracks from a safe stop and return to a larger sliding turn to slow down.","Use very mellow green terrain. Rail-to-rail turns are brief, so choose a slope where speed stays low.","D9 · R97–98,174–176","E","Hold a clean edge during a single traverse.","Roll between edges while keeping two clean arcs."),
 focusStep("Small bumps","Stay balanced in choppy snow and over small bumps.","bumpTraverse bumpTop","cowboy rolls fish","Each leg absorbs the snow separately. The board stays in contact and the turn uses the top or side of the bump.",smallBumps,"D9 · R99–100","P","Let the legs soften over one small roll on a traverse.","Actively flex on the crests and extend into the troughs across several bumps."),
 focusStep("Ride switch","Revisit the progression with the opposite foot leading.","switchStart switchOne switchLink","leaf garland fore","Link similar heel and toe turns switch, controlling speed through shape. Return to single turns if either side is rushed.","Start in a gentle beginner bowl. Practise single turns before linking on a groomed green.","D10 · R101–102,174","B","Find a relaxed, centred stance in a switch glide and traverse.","Keep the same centred balance through linked switch turns."),
 focusStep("Lead a blue run","Read traffic and choose a visible stop.","leadLine shapes","follow planLine","They check uphill and their blind spot, complete turns to control speed and stop where others can see them.","Choose a suitable blue run. "+choose,"D9–10","T","Follow the instructor’s line and identify the stopping place.","Take a turn leading and choose the next visible stop.")
];
starts.five=[
 focusStep("Long carves","Link long carved arcs and manage speed through the finish.","sidecut pour","carveAcross clock drinks","Look for pencil lines and a progressive flex after edge change. The board travels across the slope to manage speed.","Use a mellow green with space for long turns. Check uphill before riding across.","D11 · R97–98,176","E","Hold one clean arc on each edge separately.","Link full sidecut turns while gradually building and releasing edge angle."),
 focusStep("Narrow corridor","Develop short, consistent turns in a confined line.","corridor fish","tornado lightsK rhythm","The rider stays inside the imagined lane with lower-body steering, steady speed and no upper-body counter-rotation.","Use a moderate, consistent pitch. Imagine a narrow lane on an open slope.","D11 · R174,178","T","Keep longer sideslips between turns in the lane.","Reduce the slips until short turns link at an even pace."),
 focusStep("Mogul line","Choose a path through bumps and keep speed steady.","bumpTop bumpBeat","bumpTraverse tornado cowboy","The rider picks the next top or side, absorbs the terrain and links turns without accelerating.","Choose manageable bumps where everyone can follow the line and stay in sight.","D11 · R110","P","Practise absorption across the bumps on a traverse.","Keep each leg moving independently while turning over the bumps."),
 focusStep("Soft snow","Adapt balance and turn shape to powder or cut-up snow.","fore softEdge","shapes follow varied","They look ahead and adapt pressure, speed and turn shape to keep moving as the snow changes.","Start on the groomed run. Use an adjacent patch of soft snow only where the group can return to the groomed surface.","D11 · R109–110","B","Compare fore, aft and centred balance on the groomed section.","Make small balance adjustments as the board enters and leaves softer snow."),
 focusStep("Choose a line","Plan for the snow, traffic and terrain ahead.","planLine leadLine","partners shapes varied","They spot hazards from a safe position, choose turns that suit the conditions and stop in a visible place.",choose,"D11,13 · R108,178","T","Follow a partner’s path with space and match the timing.","Plan the direction changes, then lead the group to a visible stop.")
];
starts.six=[
 focusStep("Carved arcs","Keep a clean edge while changing radius.","clock carveSize","sponsor drinks fish","The new edge engages above the fall line. Look for clean long and short tracks with the back foot following the front.","Use an easy groomed blue with room for arcs. Respect slow zones and other learners.","D13–14 · R107–108","E","Repeat long arcs and check where the edge engages.","Shorten the arcs while maintaining grip from the top of each turn."),
 focusStep("Short-turn rhythm","Keep short turns uniform, then change the beat.","corridor countTurns","rhythm tornado fish","Short turns match in shape and size. The rider stays in control as the movement tempo changes.","Start on an open, moderate slope with a consistent pitch.","D14,18 · R108,178","T","Use a steady count through matching turns.","Change from four beats to three to two and back without losing control of speed."),
 focusStep("Load and release","Use pressure to change the arc and carry flow into the next turn.","pump carveSize","pour cowboy sidecut","Watch the board tighten its arc as the rider flexes. The edge holds through the finish and the turns link smoothly.","Use open groomed terrain at moderate speed. Review sidecut turns on a mellow green.","R107–108,176–177 · D13","P","Compare flexion and extension in large sliding turns.","Apply the pressure changes to carved arcs and feel the board respond."),
 focusStep("Changing snow","Choose the turn type and amount of edge to match the surface.","varied firm","softEdge shapes drinks","The rider uses small steering movements on firm snow and adapts balance and pressure in soft snow. Speed stays controlled.","Choose suitable snow for the group. Use only the tactic that matches the surface. Check changes in grip from a safe position.","D13 · R109–110","S","Use lower-joint steering for a rounded sliding turn.","Adapt steering and turn shape as the surface changes."),
 focusStep("Bump rhythm","Link a chosen line while keeping the upper body quiet.","planLine bumpBeat","bumpTraverse bumpTop rhythm","Look for independent leg movement, steady speed and an even rhythm through the chosen line.","Inspect the line from a visible stop. Use bumps the whole group can manage.","D13–14 · R110","T","Count through matching turns on a familiar bump line.","Plan changes of direction over multiple bumps and hold the beat through them.")
];
const focusRoutes=[null,null,starts.two,starts.three,starts.four,starts.five,starts.six];
function route(level,young) {
 return level===1 ? [...(young?starts.young:starts.standard), ...starts.control] : focusRoutes[level];
}
const warmups=[
 [["boots","freeze"],["freeze","boots"],["boots","freeze"]],
 [["lights","fuel","bugs"],["slow","lights","leaf"],["across","leaf","lights"]],
 [["follow","rhythm"],["follow","fore","rhythm"],["fore","follow","rhythm"]],
 [["follow","lightsK","rhythm"],["sync","follow","fish"],["fore","fish","rhythm"]],
 [["cat","follow","rhythm"],["partners","tornado","sync"],["tornado","fore","partners"]],
 [["rhythm","follow","cat"],["sync","tornado","partners"],["countTurns","fish","sync"]]
];
const warmNotes=[
 "Boards off. Start gently and build up movement. Check fit, comfort and coordination.",
 "Use easy terrain. Start with familiar edge control and check both edges before attempting turns.",
 "Start on an easy, familiar run. Watch a few linked turns before choosing one focus.",
 "Start with familiar linked turns on easy terrain. Watch how the rider varies turn shape and stays balanced.",
 "Warm up on a familiar, consistent pitch. Watch the rider’s line, speed and turn size.",
 "Start on a familiar, even pitch. Compare the rhythm and control of long and short turns."
];
const settings=[
 "Start on flat snow. Test the first glide yourself on a slight incline with a flat or rising runout. If you travel beyond 4–5 m or need your foot to stop, move to flatter terrain.",
 "Use a gentle, wide, well-groomed and quiet slope. Check control on both edges and willingness before introducing turns.",
 "Assess linked turns on comfortable green terrain. Start with very small, gentle rolls for absorption. Check uphill and leave space before each start."
];
// Kids Guide, printed p. 5
const parentRecap="Skills — what they achieved and where they rode. Personal — ask for a favourite moment. Incidents — communicate concerns or issues to parents. Next — share a realistic next step and level. Thank the family.";

// WB November 2026 manual p. 13 for entry abilities, kids' progress card p. 2 for goals.
// 6+ is a separate benchmark. The progress card gives no subsequent target for it.
const wbLevels=[
 {title:"First time",ability:"I have never snowboarded.",goal:"Get comfortable moving around the learning area. Slide in control, sideslip and start changing direction."},
 {title:"Sideslip and traverse",ability:"I can control my speed and direction while sideslipping and traversing on both edges.",goal:"Control speed through single heel and toe turns on gentle slopes. Link turns on green runs with good control."},
 {title:"Linked turns on green",ability:"I can link turns on green runs.",goal:"Manage pressure over uneven terrain and link turns on blue runs. Use the lower body to help steer without counter-rotating the upper body."},
 {title:"Adapt turns on blue",ability:"I can vary my turn shape and adapt to uneven terrain on blue runs.",goal:"Refine edging, control and rhythm on groomed runs while progressing toward black runs. Balance in choppy snow and small bumps on easy blues, and ride switch on greens."},
 {title:"Confident on easy blacks",ability:"I ride easy black runs confidently in a variety of snow conditions.",goal:"Choose my own line and adapt my turn shape to different terrain and snow conditions."},
 {title:"Advanced and off-piste",ability:"I can vary turn shape and speed with control and rhythm on advanced and off-piste terrain.",goal:"Adapt my riding to changing conditions and maintain rhythm and flow across turn shapes and speeds."},
 {title:"Expert terrain",ability:"I can use any turn shape to manage speed, board performance and line choice on expert terrain.",label:"6+"}
];

// Observations from the supplied progress card. Keep these separate from WB placement.
const levelProgress=[
 [
  "Put on, take off and carry my own snowboard.",
  "Place my board safely on the ground.",
  "Ride straight on a gentle slope.",
  "Sideslip on both toe and heel edges.",
  "Stand up with little help.",
  "Do a pendulum (falling leaf) on both edges.",
  "Traverse across the hill and slide to a stop.",
  "Stay balanced in a good riding position."
 ],
 [
  "Make single toe and heel turns on gentle slopes.",
  "Take responsibility for my equipment.",
  "Stand up by myself.",
  "Control my speed throughout the turn.",
  "Link turns with good balance and very little upper-body counter-rotation.",
  "Stay balanced over small bumps or rolls.",
  "Link turns with good control on green runs.",
  "Look uphill before starting to ride.",
  "Ride safely with my group."
 ],
 [
  "Turn with equal confidence on heels and toes.",
  "Vary my turn shape to control speed.",
  "Manage pressure over uneven terrain.",
  "Get a little air off a small jump or bump.",
  "Use my lower body to help steer without counter-rotating my upper body.",
  "Link turns on blue runs.",
  "Choose a safe place to stop and stop there.",
  "Explain how to merge onto a run and who has the right of way."
 ],
 [
  "Spray snow to the side as I turn (“spray the trees”).",
  "Turn on uneven, ungroomed terrain.",
  "Link turns on black runs.",
  "Traverse moguls on both edges.",
  "Make rail-to-rail turns on a cat track.",
  "Ride switch on green runs.",
  "Ollie and nollie while riding.",
  "Approach small terrain park features with appropriate speed and good body position.",
  "Choose my own line on blue runs and pick a safe place to stop."
 ],
 [
  "Carve long-radius turns on green runs.",
  "Turn confidently on all black runs in powder and cut-up snow.",
  "Choose my own line through moguls.",
  "Ride switch on groomed blue runs.",
  "Turn through gladed tree runs.",
  "Ride down a narrow corridor.",
  "Ride 50–50 on small rails.",
  "Do a straight air off a small jump and land safely on the transition.",
  "Do 180s across the fall line.",
  "Set up and adjust my bindings.",
  "Identify terrain hazards and inspect them from a safe location."
 ],
 [
  "Adapt to all types of terrain and snow conditions.",
  "Carve long and short turns on blue terrain.",
  "Keep a steady rhythm in short-radius turns.",
  "Choose a safe line through an advanced gladed run.",
  "Make jump turns on steep terrain.",
  "Change edges before the fall line and make round turns.",
  "Choose an aggressive line through moguls.",
  "Do a fall-line 180 off a small jump.",
  "Boardslide a small box or rail."
 ]
];
const freerideTopics=[
 "Terrain park and School Yard etiquette",
 "How to jump safely",
 "Why and how to spot a jump",
 "How to inspect terrain features",
 "How to use terrain park features",
 "Riding safely through the Castle runs",
 "What tree wells are",
 "Riding safely through gladed tree runs"
];
