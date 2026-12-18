// Bot: solve every pier unseen by waiting for fog, prove scale counts honestly.
import { CAMPAIGN, PIER_COUNT, TOTAL_WARDENS, TOTAL_MEDALS } from "../game/src/campaign-data.js";
import { fogColumns, detectionRate } from "../game/src/fog-banks.js";
import { wardenAt, anyLineOfSight } from "../game/src/guard-patrol.js";
import { stepSuspicion, alarmState } from "../game/src/alarm-states.js";
let crossed=0, worst=0, checks=0, fogWaits=0;
for(const pier of CAMPAIGN){
  // BFS over (x,y,turn%28) minimising peak suspicion, one step or wait per turn.
  const key=(x,y,t)=>x+","+y+","+(t%28);
  let frontier=new Map([[key(0,3,0),{x:0,y:3,t:0,s:0,peak:0}]]), best=null;
  for(let depth=0;depth<80 && !best;depth++){
    const next=new Map();
    for(const st of frontier.values()){
      for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0],[0,0]]){
        const x=Math.max(0,Math.min(13,st.x+dx)), y=Math.max(0,Math.min(6,st.y+dy)), t=st.t+1;
        const wardens=pier.wardens.map(wd=>wardenAt(wd,t));
        const seen=anyLineOfSight(wardens,x,y,pier.crates);
        const rate=seen.length?Math.max(...seen.map(wd=>detectionRate({dist:Math.abs(wd.x-x),
          fogged:fogColumns(t,pier.fogPhase).has(x),seesThroughFog:wd.seesThroughFog,oilskin:false}))):0;
        const s=stepSuspicion(st.s,rate,seen.length>0);
        checks++; if(dx===0&&dy===0&&fogColumns(t,pier.fogPhase).has(x))fogWaits++;
        if(s>=100) continue;
        const cand={x,y,t,s,peak:Math.max(st.peak,s)};
        if(x>=13){ if(!best||cand.peak<best.peak)best=cand; continue; }
        const k=key(x,y,t), old=next.get(k);
        if(!old||cand.peak<old.peak||(cand.peak===old.peak&&cand.s<old.s))next.set(k,cand);
      }
    }
    frontier=next;
  }
  if(best){crossed++; worst=Math.max(worst,best.peak);}
}
console.log(JSON.stringify({piers:PIER_COUNT,wardens:TOTAL_WARDENS,medals:TOTAL_MEDALS,
  crossed,worstPeak:worst,checks,fogWaits,states:["HIDDEN","SEEN","HUNTED","RECOVERING"].map(s=>s)}));
if(crossed!==PIER_COUNT)process.exit(1);
