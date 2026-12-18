// Canvas pier scene: dawn sky, sun, water, plank pier, big thief and wardens, cones, fog.
export function drawPier(ctx, state){
  const W=1024,H=640;
  const sky=ctx.createLinearGradient(0,0,0,300);
  sky.addColorStop(0,"#7ec8e8"); sky.addColorStop(0.7,"#f7d9a0"); sky.addColorStop(1,"#ffb37a");
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,300);
  ctx.fillStyle="#fff3c4"; ctx.beginPath(); ctx.arc(860,92,52,0,7); ctx.fill();
  ctx.fillStyle="#2e7fa8"; ctx.fillRect(0,300,W,340);
  ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=3;
  for(let i=0;i<26;i++){ const y=318+i*12; ctx.beginPath(); ctx.moveTo((i*67)%W,y); ctx.lineTo((i*67)%W+90,y); ctx.stroke(); }
  // plank pier, bright floor
  ctx.fillStyle="#e8c890"; ctx.fillRect(40,250,944,330);
  ctx.strokeStyle="#b98d54"; ctx.lineWidth=2;
  for(let x=40;x<984;x+=59){ ctx.beginPath(); ctx.moveTo(x,250); ctx.lineTo(x,580); ctx.stroke(); }
  for(let y=250;y<580;y+=47){ ctx.beginPath(); ctx.moveTo(40,y); ctx.lineTo(984,y); ctx.stroke(); }
  // fog banks
  ctx.fillStyle="rgba(255,255,255,.78)";
  for(const fx of state.fogX){ for(let i=0;i<7;i++){ ctx.beginPath();
    ctx.ellipse(fx+((i*53)%150),300+((i*71)%240),95,44,0,0,7); ctx.fill(); } }
  // crates with shading
  for(const c of state.crates){ const x=70+c.x*59,y=262+c.y*47;
    ctx.fillStyle="#a9743c"; ctx.fillRect(x,y,52,40);
    ctx.fillStyle="#c98f4e"; ctx.fillRect(x,y,52,12);
    ctx.strokeStyle="#6e4a22"; ctx.strokeRect(x,y,52,40);
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+52,y+40); ctx.moveTo(x+52,y); ctx.lineTo(x,y+40); ctx.stroke(); }
  // cones then figures
  for(const wd of state.wardens){ const x=70+wd.x*59,y=282+wd.y*47;
    ctx.fillStyle = wd.alert ? "rgba(255,70,40,.45)" : "rgba(255,205,60,.42)";
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+wd.dir*236,y-95); ctx.lineTo(x+wd.dir*236,y+95); ctx.closePath(); ctx.fill(); }
  for(const wd of state.wardens) drawFigure(ctx,70+wd.x*59,282+wd.y*47,wd.dir,"#274b73","#f2c14e",wd.name);
  drawFigure(ctx,70+state.player.x*59,282+state.player.y*47,1,"#8e2f4f","#ffd9e8","YOU");
  ctx.fillStyle="#173a2a"; ctx.fillRect(905,250,79,90);
  ctx.fillStyle="#fff"; ctx.font="bold 26px sans-serif"; ctx.fillText("EXIT",918,300);
}
function drawFigure(ctx,x,y,dir,coat,trim,label){
  ctx.fillStyle="rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(x,y+44,30,9,0,0,7); ctx.fill();
  ctx.fillStyle=coat; ctx.beginPath(); ctx.moveTo(x-20,y+42); ctx.lineTo(x-13,y-18); ctx.lineTo(x+13,y-18); ctx.lineTo(x+20,y+42); ctx.closePath(); ctx.fill();
  ctx.fillStyle=trim; ctx.fillRect(x-14,y+2,28,7);
  ctx.fillStyle="#f4c79a"; ctx.beginPath(); ctx.arc(x,y-32,15,0,7); ctx.fill();
  ctx.fillStyle="#22303c"; ctx.fillRect(x-18,y-52,36,9); ctx.fillRect(x-11,y-66,22,16);
  ctx.strokeStyle=coat; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(x+dir*12,y-8); ctx.lineTo(x+dir*30,y+16); ctx.stroke();
  ctx.fillStyle="#ffe9a8"; ctx.beginPath(); ctx.arc(x+dir*34,y+20,8,0,7); ctx.fill();
  ctx.font="bold 17px sans-serif"; const w=ctx.measureText(label).width+16;
  ctx.fillStyle="rgba(10,25,40,.88)"; ctx.fillRect(x-w/2,y-96,w,24);
  ctx.fillStyle="#fff"; ctx.fillText(label,x-w/2+8,y-78);
}
