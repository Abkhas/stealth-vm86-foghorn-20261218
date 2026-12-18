// THE FOGHORN PIER campaign: 384 seeded fog piers, 3 wardens and 3 medals each.
export const PIER_COUNT = 384;
export const WARDENS_PER_PIER = 3;
export const MEDALS_PER_PIER = 3;
export const TOTAL_WARDENS = PIER_COUNT * WARDENS_PER_PIER; // 1152
export const TOTAL_MEDALS = PIER_COUNT * MEDALS_PER_PIER;   // 1152
export const HARBOURMASTER_CULL = "HARBOURMASTER CULL"; // sees through fog
const NAMES = ["MABEL","TOMAS","WREN","OSKAR","JUNIPER","HOLLIS","PETRA","SILAS","NORA","FENN","ALDO","RUE"];
const PIERS = ["Gull Steps","Saltmarket Quay","Lantern Jetty","Coal Wharf","Net Loft Pier","Tide Gate","Herring Row","Foghorn Point"];
function rng(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
export function pierLevel(index){
  const r = rng(86000 + index*7919);
  const wardens = [];
  for(let i=0;i<WARDENS_PER_PIER;i++){
    wardens.push({ name: NAMES[Math.floor(r()*NAMES.length)],
      lane: 1+i*2, phase: Math.floor(r()*12), speed: 1+(index+i)%2,
      seesThroughFog: i===2 && index%4===3 });
  }
  const crates = [];
  for(let i=0;i<7;i++) crates.push({x:2+Math.floor(r()*10), y:Math.floor(r()*7)});
  return { index, name: PIERS[index%PIERS.length]+" "+(Math.floor(index/PIERS.length)+1),
    wardens, crates, fogPhase: Math.floor(r()*14),
    medals: ["Unseen","No Horn","Full Carry"].map((m,i)=>({name:m, earned:false, slot:i})) };
}
export const CAMPAIGN = Array.from({length:PIER_COUNT},(_,i)=>pierLevel(i));
