// THE FOGHORN PIER: cross 384 fog piers unseen, bank or carry, outwit HARBOURMASTER CULL.
import { pierLevel, PIER_COUNT } from "./campaign-data.js";
import { fogColumns, inFog, detectionRate } from "./fog-banks.js";
import { alarmState, stepSuspicion } from "./alarm-states.js";
import { wardenAt, anyLineOfSight } from "./guard-patrol.js";
import { PRICED_OPTIONS, settle } from "./priced-moves.js";
import { drawPier } from "./pier-render.js";

const canvas=document.getElementById("game"), ctx=canvas.getContext("2d");
let level=0, turn=0, player={x:0,y:3}, suspicion=0, banked=0, carried=640, oilskin=false, hornTurns=0, msg="";
function state(){
  const pier=pierLevel(level);
  const wardens=pier.wardens.map(wd=>{ const a=wardenAt(wd,turn);
    if(hornTurns>0) a.dir = a.x<7? -1:1; a.alert=suspicion>=70; return a; });
  return {pier, wardens, crates:pier.crates, player,
    fogX:[...fogColumns(turn,pier.fogPhase)].filter((c,i,a)=>i===0||c-a[i-1]>1).map(c=>40+c*59)};
}
function render(){
  const s=state(); drawPier(ctx,s);
  const los=anyLineOfSight(s.wardens,player.x,player.y,s.crates).length>0;
  ctx.fillStyle="rgba(8,24,38,.92)"; ctx.fillRect(0,0,1024,86); ctx.fillRect(0,580,1024,60);
  ctx.fillStyle="#fff"; ctx.font="bold 30px sans-serif";
  ctx.fillText("THE FOGHORN PIER — fog hides you, CULL sees through it",24,38);
  ctx.font="bold 21px sans-serif"; ctx.fillStyle="#ffd76a";
  ctx.fillText(`Pier ${level+1}/${PIER_COUNT} ${s.pier.name} · ${alarmState(suspicion,los)} ${Math.round(suspicion)}% · banked $${banked} · carrying $${carried}`,24,70);
  ctx.fillStyle="#fff"; ctx.font="bold 19px sans-serif";
  ctx.fillText(PRICED_OPTIONS.map(o=>`${o.key} ${o.name} ${o.price>0?"$":"-$"}${Math.abs(o.price)}`).join("   ")+"   Arrows move · Space wait in fog",24,616);
  if(msg){ ctx.fillStyle="#ffe9a8"; ctx.font="bold 24px sans-serif"; ctx.fillText(msg,24,120); }
}
function step(dx,dy){
  player.x=Math.max(0,Math.min(13,player.x+dx)); player.y=Math.max(0,Math.min(6,player.y+dy));
  turn++; if(hornTurns>0)hornTurns--;
  const s=state(), seen=anyLineOfSight(s.wardens,player.x,player.y,s.crates);
  const rate=seen.length?Math.max(...seen.map(wd=>detectionRate({dist:Math.abs(wd.x-player.x),
    fogged:inFog(player.x,turn,s.pier.fogPhase),seesThroughFog:wd.seesThroughFog,oilskin}))):0;
  suspicion=stepSuspicion(suspicion,rate,seen.length>0);
  if(suspicion>=100){ msg=`CAUGHT — lose all $${carried}. Press R.`; carried=0; }
  if(player.x>=13 && suspicion<100){ banked+=carried; carried=640; level=(level+1)%PIER_COUNT;
    player={x:0,y:3}; suspicion=0; msg=`Pier crossed unseen. Banked $${banked}.`; }
  render();
}
addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(k==="arrowleft"||k==="a")step(-1,0); else if(k==="arrowright"||k==="d")step(1,0);
  else if(k==="arrowup"||k==="w")step(0,-1); else if(k==="arrowdown"||k==="s")step(0,1);
  else if(k===" "){e.preventDefault();step(0,0);}
  else if(k==="1"){banked+=260;carried=Math.max(0,carried-260);msg="Banked $260 safe.";render();}
  else if(k==="2"&&carried>=35){carried-=35;hornTurns=3;msg="FOGHORN BLAST — wardens turn to the horn.";render();}
  else if(k==="3"&&carried>=50){carried-=50;oilskin=true;msg="Oilskin on — detection halved.";render();}
  else if(k==="r"){suspicion=0;carried=640;player={x:0,y:3};msg="";render();}
});
render();
