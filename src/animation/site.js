export class ConstructionSite {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.worker = null;
    this.t = 0;
    this.running = false;
    this.frame = this.frame.bind(this);
    this.terrain = [[0,390],[75,365],[145,378],[220,345],[300,365],[380,330],[470,355],[555,340],[640,370],[720,345],[810,370],[900,350],[960,365]];
    this.crew = [
      {x:90,speed:17,phase:0,job:"walk"},
      {x:210,speed:0,phase:1.8,job:"hammer"},
      {x:455,speed:10,phase:3.1,job:"carry"},
      {x:730,speed:0,phase:4.4,job:"dig"},
      {x:835,speed:0,phase:2.2,job:"build"}
    ];
  }
  setWorker(source) { this.worker = source; }
  start() { if(this.running)return; this.running=true; requestAnimationFrame(this.frame); }
  frame() { if(!this.running)return; this.t+=0.016; this.draw(); requestAnimationFrame(this.frame); }
  groundY(x) {
    for(let i=1;i<this.terrain.length;i++){const a=this.terrain[i-1],b=this.terrain[i];if(x<=b[0]){const f=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*f;}}
    return 365;
  }
  pathTerrain() {
    const c=this.ctx;c.beginPath();c.moveTo(0,540);c.lineTo(this.terrain[0][0],this.terrain[0][1]);
    for(let i=1;i<this.terrain.length;i++)c.lineTo(this.terrain[i][0],this.terrain[i][1]);
    c.lineTo(960,540);c.closePath();
  }
  drawCloud(x,y,s=1){const c=this.ctx;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle="#fff7df";c.beginPath();c.arc(0,8,18,0,Math.PI*2);c.arc(22,0,24,0,Math.PI*2);c.arc(48,9,17,0,Math.PI*2);c.fill();c.restore();}
  drawWorker(x,y,phase,job,index=0) {
    const c=this.ctx, cycle=Math.sin(phase*7), action=Math.sin(phase*5);
    c.save();c.translate(x,y+(job==="walk"?Math.abs(cycle)*2:Math.abs(action)*.7));
    if(job==="walk"||job==="carry") {
      const leg=Math.sin(phase*8)*3;
      c.strokeStyle="#34312c";c.lineWidth=4;c.lineCap="round";c.beginPath();
      c.moveTo(-3,-8);c.lineTo(-4+leg,-1);c.moveTo(3,-8);c.lineTo(4-leg,-1);c.stroke();
    } else {c.fillStyle="#34312c";c.fillRect(-6,-5,5,5);c.fillRect(2,-5,5,5);}
    if(this.worker) {
      const scale=Math.min(31/this.worker.width,37/this.worker.height),w=this.worker.width*scale,h=this.worker.height*scale;
      c.drawImage(this.worker,-w/2,-h,w,h);
    } else {
      const jacket=["#e9b52c","#e56d36","#4d9c83","#d65b48","#e1a83b"][index%5];
      c.fillStyle=jacket;c.fillRect(-8,-25,16,17);
      c.fillStyle="#f1c49b";c.beginPath();c.arc(0,-31,7,0,Math.PI*2);c.fill();
      c.fillStyle="#e9b52c";c.fillRect(-9,-39,18,4);c.fillRect(-6,-44,12,6);
      c.fillStyle="#282522";c.fillRect(-3,-32,2,2);c.fillRect(2,-32,2,2);
    }
    c.strokeStyle="#f1c49b";c.lineWidth=3;c.lineCap="round";
    if(job==="hammer") {
      const lift=Math.sin(phase*5)*7;c.beginPath();c.moveTo(6,-22);c.lineTo(13,-31-lift);c.stroke();
      c.strokeStyle="#72533b";c.lineWidth=3;c.beginPath();c.moveTo(13,-31-lift);c.lineTo(19,-40-lift);c.stroke();
      c.fillStyle="#85817a";c.fillRect(15,-43-lift,10,5);
    } else if(job==="dig") {
      const swing=Math.sin(phase*5)*8;c.beginPath();c.moveTo(6,-22);c.lineTo(13,-28+swing);c.stroke();
      c.strokeStyle="#72533b";c.lineWidth=3;c.beginPath();c.moveTo(13,-28+swing);c.lineTo(22,-35+swing);c.stroke();
      c.fillStyle="#85817a";c.fillRect(19,-38+swing,8,4);
      c.fillStyle="#b97843";c.beginPath();c.ellipse(17,0,8,3,0,0,Math.PI*2);c.fill();
    } else if(job==="carry") {
      c.beginPath();c.moveTo(-6,-22);c.lineTo(-12,-16);c.moveTo(6,-22);c.lineTo(12,-16);c.stroke();
      c.fillStyle="#b97843";c.fillRect(-8,-23,16,8);c.strokeStyle="#76502e";c.lineWidth=1;c.strokeRect(-8,-23,16,8);
    } else if(job==="build") {
      const raise=Math.max(0,Math.sin(phase*3))*5;c.beginPath();c.moveTo(-6,-22);c.lineTo(-12,-15);c.moveTo(6,-22);c.lineTo(11,-31-raise);c.stroke();
      c.fillStyle="#b85e3b";c.fillRect(10,-36-raise,12,6);
    } else {
      const swing=cycle*4;c.beginPath();c.moveTo(-7,-22);c.lineTo(-11,-15+swing);c.moveTo(7,-22);c.lineTo(11,-15-swing);c.stroke();
    }
    c.restore();
  }
  draw() {
    const c=this.ctx,w=this.canvas.width,h=this.canvas.height,t=this.t;c.clearRect(0,0,w,h);
    const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,"#65c8ed");sky.addColorStop(1,"#d8f0d7");c.fillStyle=sky;c.fillRect(0,0,w,h);
    c.fillStyle="#fff0a6";c.beginPath();c.arc(825,92,42,0,Math.PI*2);c.fill();
    this.drawCloud(105+Math.sin(t*.12)*12,105,.9);this.drawCloud(430+Math.sin(t*.09)*18,145,.7);this.drawCloud(690+Math.sin(t*.1)*10,70,1.1);
    c.fillStyle="#91c77d";c.beginPath();c.moveTo(0,340);c.quadraticCurveTo(180,230,340,330);c.quadraticCurveTo(560,210,740,320);c.quadraticCurveTo(850,260,960,315);c.lineTo(960,540);c.lineTo(0,540);c.fill();
    c.fillStyle="#6cae69";c.beginPath();c.moveTo(0,380);c.quadraticCurveTo(160,295,330,375);c.quadraticCurveTo(520,285,690,375);c.quadraticCurveTo(830,310,960,375);c.lineTo(960,540);c.lineTo(0,540);c.fill();
    this.pathTerrain();c.fillStyle="#9a6038";c.fill();this.pathTerrain();c.save();c.clip();c.fillStyle="#b97843";
    for(let y=395;y<560;y+=28)for(let x=0;x<1000;x+=44)c.fillRect(x+((y/28)%2)*18,y,31,16);c.restore();
    c.beginPath();c.moveTo(this.terrain[0][0],this.terrain[0][1]);for(const p of this.terrain.slice(1))c.lineTo(p[0],p[1]);c.strokeStyle="#5d9d43";c.lineWidth=13;c.lineJoin="round";c.stroke();c.strokeStyle="#b4d86c";c.lineWidth=4;c.stroke();
    c.fillStyle="#d7a45c";c.fillRect(585,250,155,105);c.fillStyle="#b85e3b";
    for(let r=0;r<3;r++)for(let col=0;col<5;col++)c.fillRect(590+col*30+(r%2)*8,310-r*25,25,18);
    c.strokeStyle="#72533b";c.lineWidth=6;c.strokeRect(580,245,165,115);c.strokeStyle="#e8b52d";c.lineWidth=7;c.beginPath();c.moveTo(660,245);c.lineTo(660,165);c.lineTo(820,165);c.stroke();c.lineWidth=3;c.beginPath();c.moveTo(805,165);c.lineTo(805,225);c.stroke();c.fillStyle="#e8b52d";c.fillRect(795,220,20,12);
    c.strokeStyle="#b27a43";c.lineWidth=5;c.beginPath();c.moveTo(770,this.groundY(770));c.lineTo(795,this.groundY(795)-75);c.moveTo(790,this.groundY(790));c.lineTo(815,this.groundY(815)-75);c.stroke();
    for(let i=1;i<5;i++){const x=775+i*4.5,y=this.groundY(x)-i*15;c.beginPath();c.moveTo(x,y);c.lineTo(x+20,y-2);c.stroke();}
    this.crew.forEach((worker,i)=>{const x=worker.speed?35+((worker.x-35+t*worker.speed)%890):worker.x;this.drawWorker(x,this.groundY(x),t+worker.phase,worker.job,i);});
    c.fillStyle="#f8e6a5";c.fillRect(22,22,190,43);c.strokeStyle="#57432e";c.lineWidth=3;c.strokeRect(22,22,190,43);c.fillStyle="#3b342b";c.font="bold 17px system-ui";c.fillText("ESTALEIRO  •  NÍVEL 1",33,49);
    c.fillStyle="#fff7df";c.font="bold 13px system-ui";c.fillText("A EQUIPA ESTÁ EM AÇÃO!",650,510);
  }
}
