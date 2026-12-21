export class ConstructionSite {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.spriteReady = false;
    this.workerTemplates = {};
    const templateNames = ["pintor","carrinho","cimento","geral","empilhador","pá"];
    templateNames.forEach(name => { const img = new Image(); img.onload = () => this.draw(); img.src = new URL(`../../assets/operarios/${name}.svg`, import.meta.url).href; this.workerTemplates[name] = img; });
    if (typeof Image !== "undefined") {
      this.spriteSheet = new Image();
      this.spriteSheet.onload = () => { this.spriteReady = true; this.crew.forEach(w => { if(w.appearance?.custom) w.tintedSprite=this.tintSprite(w.appearance); }); this.draw(); };
      this.spriteSheet.src = new URL('../../assets/worker-front.webp', import.meta.url).href;
    }
    this.t = 0;
    this.running = false;
    this.frame = this.frame.bind(this);
    this.terrain = [[0,390],[75,365],[145,378],[220,345],[300,365],[380,330],[470,355],[555,340],[640,370],[720,345],[810,370],[900,350],[960,365]];
    this.crew = [
      {id:1,name:"Operário 1",x:450,speed:9,phase:0,job:"walk",appearance:{helmet:"#e9b949",overalls:"#e56d36",boots:"#594536",gloves:true,gloveColor:"#e9b949",mustache:false,template:"pintor"}}
    ];  }
  setWorker(source) { const target=this.crew[0]; if(!target)return false; if(source)target.customImage=source; else delete target.customImage; this.draw(); return true; }
  addWorker(appearance) {
    if (this.crew.length >= 20) return null;
    const id = Math.max(0, ...this.crew.map(w => w.id)) + 1;
    const roles = [{job:"carry",template:"carrinho"},{job:"build",template:"cimento"},{job:"hammer",template:"geral"},{job:"walk",template:"empilhador"},{job:"dig",template:"pá"}];
    const role = roles[(id-2)%roles.length];
    const job = role.job;
    const template = role.template;
    const worker = {id, name:"Operário "+id, x:55+((id*113)%850), speed:id%2?10:0, phase:id*1.17, job, appearance:{...appearance,custom:true,template}};
    worker.tintedSprite=this.tintSprite(worker.appearance); this.crew.push(worker); this.draw(); return worker;
  }
  removeWorker(id) {
    const index = this.crew.findIndex(w => w.id === Number(id));
    if (index < 0 || this.crew.length <= 1) return false;
    this.crew.splice(index, 1); this.draw(); return true;
  }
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
  drawWorker(x,y,phase,job,index=0,appearance={}) {
    const c=this.ctx,cycle=Math.sin(phase*7),action=Math.sin(phase*5);
    const bob=job==="walk"||job==="carry"?Math.abs(cycle)*1.5:Math.abs(action);
    c.save();c.translate(x,y-bob);
    if(appearance.customImage) {
      const source=appearance.customImage,scale=48/source.height,w=source.width*scale,h=source.height*scale;
      c.drawImage(source,-w/2,-h,w,h);
    } else if(this.spriteReady) {
      const sprite=appearance.tintedSprite||this.spriteSheet,frame=this.spriteFrame(phase,job);
      c.drawImage(sprite,frame*64,0,64,64,-33,-66,66,66);
      if(appearance.mustache){c.fillStyle="#49352c";c.beginPath();c.ellipse(-2,-48,2.1,1.1,-.2,0,Math.PI*2);c.ellipse(2,-48,2.1,1.1,.2,0,Math.PI*2);c.fill();}
    } else {
      c.fillStyle=appearance.helmet||"#e9b949";c.beginPath();c.arc(0,-37,8,Math.PI,0);c.fill();
      c.fillStyle="#f1c49b";c.beginPath();c.arc(0,-28,6,0,Math.PI*2);c.fill();
      c.fillStyle=appearance.overalls||"#e56d36";c.fillRect(-6,-22,12,16);
      c.fillStyle=appearance.boots||"#594536";c.fillRect(-7,-5,6,4);c.fillRect(1,-5,6,4);
    }
    // Ferramentas e objetos são camadas da ação, independentes do sprite.
    c.strokeStyle="#f1c49b";c.lineWidth=2.2;c.lineCap="round";
    if(job==="hammer") {
      const lift=Math.sin(phase*5)*5;c.beginPath();c.moveTo(5,-20);c.lineTo(10,-28-lift);c.stroke();
      c.strokeStyle="#72533b";c.lineWidth=2.4;c.beginPath();c.moveTo(10,-28-lift);c.lineTo(15,-36-lift);c.stroke();
      c.fillStyle="#85817a";c.fillRect(12,-38-lift,8,4);
    } else if(job==="dig") {
      const swing=Math.sin(phase*5)*5;c.beginPath();c.moveTo(5,-20);c.lineTo(10,-26+swing);c.stroke();
      c.strokeStyle="#72533b";c.lineWidth=2.4;c.beginPath();c.moveTo(10,-26+swing);c.lineTo(18,-33+swing);c.stroke();
      c.fillStyle="#85817a";c.fillRect(16,-35+swing,7,3);c.fillStyle="#b97843";c.beginPath();c.ellipse(14,0,7,2.5,0,0,Math.PI*2);c.fill();
    } else if(job==="carry") {
      c.fillStyle="#b97843";c.fillRect(-7,-24,14,7);c.strokeStyle="#76502e";c.lineWidth=.8;c.strokeRect(-7,-24,14,7);
    } else if(job==="build") {
      const raise=Math.max(0,Math.sin(phase*3))*4;c.beginPath();c.moveTo(5,-20);c.lineTo(9,-27-raise);c.stroke();
      c.fillStyle="#b85e3b";c.fillRect(8,-31-raise,10,5);
    }
    c.restore();
  }
  spriteFrame(phase,job) {
    const tick=Math.floor(phase*7)%4;
    return tick;
  }
  tintSprite(appearance) {
    if(!this.spriteReady) return null;
    const canvas=document.createElement("canvas");canvas.width=256;canvas.height=64;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});ctx.drawImage(this.spriteSheet,0,0,256,64);
    const image=ctx.getImageData(0,0,256,64),data=image.data;
    const toHsl=(r,g,b)=>{r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;let h=0,s=0,l=(max+min)/2;if(d){s=d/(1-Math.abs(2*l-1));switch(max){case r:h=((g-b)/d+(g<b?6:0))/6;break;case g:h=((b-r)/d+2)/6;break;default:h=((r-g)/d+4)/6;}}return[h*360,s,l];};
    const toRgb=(h,s,l)=>{h=((h%360)+360)%360/360;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h*12)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1));};return[f(0),f(8),f(4)].map(v=>Math.round(v*255));};
    const colors={helmet:appearance.helmet||"#e9b949",overalls:appearance.overalls||"#e56d36",boots:appearance.boots||"#594536"};
    const hue=key=>{const v=colors[key];return toHsl(parseInt(v.slice(1,3),16),parseInt(v.slice(3,5),16),parseInt(v.slice(5,7),16))[0];};
    for(let y=0;y<64;y++)for(let x=0;x<256;x++){const i=(y*256+x)*4;if(data[i+3]<20)continue;const [h,s,l]=toHsl(data[i],data[i+1],data[i+2]),localY=y;let key=null;
      if(localY<28&&h>=25&&h<=65&&s>.25)key="helmet";
      else if(localY>=28&&localY<53&&h>=12&&h<=42&&s>.28)key="overalls";
      else if(localY>=51&&h>=5&&h<=38&&l<.55&&s>.2)key="boots";
      if(key){const rgb=toRgb(hue(key),Math.max(.22,s),l);data[i]=rgb[0];data[i+1]=rgb[1];data[i+2]=rgb[2];}
    }
    ctx.putImageData(image,0,0);return canvas;
  }
  drawExcavator(x,y) {
    const c=this.ctx;c.save();c.translate(x,y);c.lineJoin="round";c.lineCap="round";
    c.fillStyle="#292722";c.strokeStyle="#292722";c.lineWidth=4;
    c.beginPath();c.roundRect(-58,-12,112,22,10);c.fill();
    c.fillStyle="#77766e";c.beginPath();c.arc(-30,-1,8,0,Math.PI*2);c.arc(25,-1,8,0,Math.PI*2);c.fill();
    c.fillStyle="#e9b949";c.strokeStyle="#292722";c.lineWidth=4;
    c.beginPath();c.moveTo(-44,-16);c.lineTo(-34,-52);c.lineTo(22,-52);c.lineTo(43,-16);c.closePath();c.fill();c.stroke();
    c.fillStyle="#bfe7ee";c.beginPath();c.moveTo(-24,-47);c.lineTo(9,-47);c.lineTo(23,-22);c.lineTo(-30,-22);c.closePath();c.fill();c.stroke();
    c.strokeStyle="#292722";c.lineWidth=10;c.beginPath();c.moveTo(20,-48);c.lineTo(48,-79);c.lineTo(83,-71);c.stroke();
    c.strokeStyle="#e9b949";c.lineWidth=7;c.beginPath();c.moveTo(48,-79);c.lineTo(83,-71);c.stroke();
    c.strokeStyle="#292722";c.lineWidth=4;c.beginPath();c.moveTo(83,-71);c.lineTo(99,-42);c.lineTo(83,-34);c.lineTo(72,-48);c.stroke();
    c.fillStyle="#e9b949";c.beginPath();c.moveTo(75,-48);c.lineTo(105,-43);c.lineTo(96,-28);c.lineTo(77,-32);c.closePath();c.fill();c.stroke();
    c.restore();
  }
  drawDumpTruck(x,y) {
    const c=this.ctx;c.save();c.translate(x,y);c.lineJoin="round";
    c.fillStyle="#292722";c.beginPath();c.roundRect(-55,-13,112,22,8);c.fill();
    c.fillStyle="#77766e";c.beginPath();c.arc(-30,-1,9,0,Math.PI*2);c.arc(31,-1,9,0,Math.PI*2);c.fill();
    c.fillStyle="#e9b949";c.strokeStyle="#292722";c.lineWidth=4;
    c.beginPath();c.moveTo(-45,-20);c.lineTo(-42,-49);c.lineTo(-9,-49);c.lineTo(2,-20);c.closePath();c.fill();c.stroke();
    c.fillStyle="#bfe7ee";c.beginPath();c.moveTo(-36,-44);c.lineTo(-14,-44);c.lineTo(-7,-25);c.lineTo(-37,-25);c.closePath();c.fill();c.stroke();
    c.fillStyle="#d65b48";c.beginPath();c.moveTo(2,-20);c.lineTo(10,-66);c.lineTo(66,-66);c.lineTo(57,-20);c.closePath();c.fill();c.stroke();
    c.strokeStyle="#292722";c.lineWidth=3;c.beginPath();c.moveTo(10,-62);c.lineTo(62,-62);c.stroke();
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
    this.drawExcavator(185,this.groundY(185));
    this.drawDumpTruck(390,this.groundY(390));
    c.fillStyle="#d7a45c";c.fillRect(585,250,155,105);c.fillStyle="#b85e3b";
    for(let r=0;r<3;r++)for(let col=0;col<5;col++)c.fillRect(590+col*30+(r%2)*8,310-r*25,25,18);
    c.strokeStyle="#72533b";c.lineWidth=6;c.strokeRect(580,245,165,115);c.strokeStyle="#e8b52d";c.lineWidth=7;c.beginPath();c.moveTo(660,245);c.lineTo(660,165);c.lineTo(820,165);c.stroke();c.lineWidth=3;c.beginPath();c.moveTo(805,165);c.lineTo(805,225);c.stroke();c.fillStyle="#e8b52d";c.fillRect(795,220,20,12);
    c.strokeStyle="#b27a43";c.lineWidth=5;c.beginPath();c.moveTo(770,this.groundY(770));c.lineTo(795,this.groundY(795)-75);c.moveTo(790,this.groundY(790));c.lineTo(815,this.groundY(815)-75);c.stroke();
    for(let i=1;i<5;i++){const x=775+i*4.5,y=this.groundY(x)-i*15;c.beginPath();c.moveTo(x,y);c.lineTo(x+20,y-2);c.stroke();}
    this.crew.forEach((worker,i)=>{const x=worker.speed?35+((worker.x-35+t*worker.speed)%890):worker.x;this.drawWorker(x,this.groundY(x),t+worker.phase,worker.job,i,{...worker.appearance,customImage:worker.customImage,tintedSprite:worker.tintedSprite});});
    c.fillStyle="#f8e6a5";c.fillRect(22,22,190,43);c.strokeStyle="#57432e";c.lineWidth=3;c.strokeRect(22,22,190,43);c.fillStyle="#3b342b";c.font="bold 17px system-ui";c.fillText("ESTALEIRO  •  NÍVEL 1",33,49);
    c.fillStyle="#fff7df";c.font="bold 13px system-ui";c.fillText("A EQUIPA ESTÁ EM AÇÃO!",650,510);
  }
}
