import test from "node:test";
import assert from "node:assert/strict";
import { ConstructionSite } from "../src/animation/site.js";
function makeSite(){
  const site=new ConstructionSite({getContext:()=>({})});
  site.draw=()=>{};
  return site;
}
test("adiciona um operário com equipamento personalizado",()=>{
  const site=makeSite();
  const worker=site.addWorker({helmet:"#4b78a8",overalls:"#e56d36",boots:"#282522",gloveColor:"#f2eee2",gloves:true,mustache:true});
  assert.equal(site.crew.length,2);
  assert.equal(worker.name,"Operário 2");
  assert.equal(worker.appearance.helmet,"#4b78a8");
  assert.equal(worker.appearance.overalls,"#e56d36");
  assert.equal(worker.appearance.mustache,true);
  assert.equal(worker.appearance.custom,true);
});
test("não permite ultrapassar 20 operários",()=>{
  const site=makeSite();
  while(site.crew.length<20) site.addWorker({});
  assert.equal(site.crew.length,20);
  assert.equal(site.addWorker({}),null);
});
test("elimina apenas o operário selecionado e mantém pelo menos um",()=>{
  const site=makeSite();
  for(let i=0;i<4;i++) site.addWorker({});
  assert.equal(site.removeWorker(3),true);
  assert.equal(site.crew.some(w=>w.id===3),false);
  assert.equal(site.crew.length,4);
  for(const w of [...site.crew]) site.removeWorker(w.id);
  assert.equal(site.crew.length,1);
  assert.equal(site.removeWorker(site.crew[0].id),false);
});
test("o desenho personalizado afeta apenas o primeiro operário",()=>{
  const site=makeSite(),drawing={width:100,height:200};
  assert.equal(site.setWorker(drawing),true);
  assert.equal(site.crew[0].customImage,drawing);
  assert.equal(site.crew.slice(1).every(w=>!w.customImage),true);
  site.setWorker(null);
  assert.equal(site.crew[0].customImage,undefined);
  assert.equal(site.crew.slice(1).every(w=>!w.customImage),true);
});
test("o estaleiro inicia com um operário e equipamento de segurança",()=>{
  const site=makeSite();
  assert.equal(site.crew.length,1);
  assert.equal(site.crew[0].appearance.helmet,"#e9b949");
  assert.equal(site.crew[0].appearance.overalls,"#e56d36");
});
test("a inicialização funciona fora do browser sem a API Image",()=>{
  assert.doesNotThrow(()=>makeSite());
});