// Warden patrols: each warden walks a lane, cone swinging with the walk direction.
export const CONE_RANGE = 4;
export function wardenAt(warden, turn){
  const span = 11, t = (turn*warden.speed + warden.phase) % (span*2);
  const x = t <= span ? 1+t : 1+(span*2-t);
  const dir = t <= span ? 1 : -1;
  return { ...warden, x, y: warden.lane, dir };
}
export function inCone(warden, px, py, crates=[]){
  const dx = (px - warden.x) * warden.dir, dy = Math.abs(py - warden.y);
  if(dx < 0 || dx > CONE_RANGE || dy > Math.ceil(dx*0.6)) return false;
  return !crates.some(c => c.y===py && ((c.x>warden.x && c.x<px) || (c.x<warden.x && c.x>px)));
}
export function anyLineOfSight(wardens, px, py, crates){
  return wardens.filter(wd => inCone(wd, px, py, crates));
}
