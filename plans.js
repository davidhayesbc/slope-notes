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
function route(level,young) {
 return level===1 ? [...(young?starts.young:starts.standard), ...starts.control] : level===2?starts.two:starts.three;
}
const warmups=[
 [["boots","freeze"],["freeze","boots"],["boots","freeze"]],
 [["lights","fuel","bugs"],["slow","lights","leaf"],["across","leaf","lights"]],
 [["follow","rhythm"],["follow","fore","rhythm"],["fore","follow","rhythm"]]
];
const warmNotes=[
 "Boards off. Start gently and build up movement. Check fit, comfort and coordination.",
 "Use easy terrain. Start with familiar edge control and check both edges before attempting turns.",
 "Start on an easy, familiar run. Watch a few linked turns before choosing one focus."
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
