// Drifting fog banks: two white banks sweep the pier, hiding whoever stands inside.
export const FOG_WIDTH = 3;              // columns per bank
export const FOG_DRIFT_PER_TURN = 1;     // columns the banks move each turn
export const CLEAR_DETECTION_PER_SEC = 28;
export const FOG_DETECTION_PER_SEC = 4;  // inside fog a cone barely reads you
export const CLOSE_DETECTION_PER_SEC = 45;
export function fogColumns(turn, phase=0){
  const cols = new Set();
  for(const base of [0,7]){
    const start = ((base + phase + turn*FOG_DRIFT_PER_TURN) % 14 + 14) % 14;
    for(let i=0;i<FOG_WIDTH;i++) cols.add((start+i)%14);
  }
  return cols;
}
export function inFog(x, turn, phase=0){ return fogColumns(turn,phase).has(x); }
export function detectionRate({dist, fogged, seesThroughFog, oilskin}){
  let rate = dist<=1 ? CLOSE_DETECTION_PER_SEC : CLEAR_DETECTION_PER_SEC;
  if(fogged && !seesThroughFog) rate = FOG_DETECTION_PER_SEC;
  if(oilskin) rate = Math.round(rate/2);
  return rate;
}
