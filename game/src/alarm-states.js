// Alarm state machine the cover shows: HIDDEN -> SEEN -> HUNTED -> RECOVERING -> HIDDEN.
export const ALARM_STATES = ["HIDDEN","SEEN","HUNTED","RECOVERING"];
export const SEEN_AT = 30;
export const HUNTED_AT = 70;
export const CAUGHT_AT = 100;
export const RECOVERY_PER_SEC = 16; // suspicion cools this fast once line of sight breaks
export function alarmState(suspicion, lineOfSight){
  if(suspicion >= HUNTED_AT) return "HUNTED";
  if(suspicion >= SEEN_AT) return lineOfSight ? "SEEN" : "RECOVERING";
  return suspicion > 0 && !lineOfSight ? "RECOVERING" : "HIDDEN";
}
export function stepSuspicion(suspicion, ratePerSec, lineOfSight, seconds=1){
  if(lineOfSight) return Math.min(CAUGHT_AT, suspicion + ratePerSec*seconds);
  return Math.max(0, suspicion - RECOVERY_PER_SEC*seconds);
}
