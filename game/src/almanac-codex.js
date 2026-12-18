// Harbour almanac: every pier, warden roster and medal, readable in game.
import { CAMPAIGN, TOTAL_WARDENS, TOTAL_MEDALS } from "./campaign-data.js";
export function almanacSummary(){
  return { piers: CAMPAIGN.length, wardens: TOTAL_WARDENS, medals: TOTAL_MEDALS,
    first: CAMPAIGN[0].name, last: CAMPAIGN[CAMPAIGN.length-1].name };
}
export function medalLedger(earned){
  return CAMPAIGN.flatMap(p => p.medals.map(m => ({pier:p.name, medal:m.name, earned: !!earned[p.index+":"+m.slot]})));
}
