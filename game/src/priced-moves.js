// Priced decisions: bank safe, carry rich, buy fog-tools, or lose everything to CULL.
export const BANK_SAFE = 260;
export const CARRY_FULL = 640;
export const FOGHORN_BLAST_COST = 35;  // every warden turns toward the horn for 3 turns
export const OILSKIN_COST = 50;       // detection halved all pier
export const ROWBOAT_COST = 70;       // slip under one warden lane by water
export const BLIND_DASH_EV = -438;    // dashing blind across CULL's lane, priced honestly
export const PRICED_OPTIONS = [
  { key:"1", name:"BANK", price:BANK_SAFE, note:"seen 0%, safe" },
  { key:"2", name:"FOGHORN BLAST", price:-FOGHORN_BLAST_COST, note:"wardens turn to the horn" },
  { key:"3", name:"OILSKIN", price:-OILSKIN_COST, note:"detection halved" },
  { key:"4", name:"CARRY STRONGBOX", price:CARRY_FULL, note:"caught = lose all" },
];
export function settle({banked, carried, caught}){
  if(caught) return 0;
  return banked + carried;
}
