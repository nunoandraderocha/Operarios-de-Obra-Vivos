import test from "node:test";
import assert from "node:assert/strict";
import { findContentBounds } from "../src/image/crop-core.js";
function pixels(w,h,points,background=[255,255,255,255]) {
  const data=new Uint8ClampedArray(w*h*4);
  for(let i=0;i<w*h;i++) data.set(background,i*4);
  for(const [x,y] of points) data.set([20,30,40,255],(y*w+x)*4);
  return {data};
}
test("recorta ao conteúdo e acrescenta margem",()=>{
  const b=findContentBounds(pixels(100,80,[[30,20],[60,50]]),100,80,24,5);
  assert.deepEqual(b,{x:25,y:15,width:41,height:41});
});
test("imagem sem desenho devolve null",()=>{
  assert.equal(findContentBounds(pixels(20,20,[]),20,20),null);
});
test("respeita os limites da imagem",()=>{
  const b=findContentBounds(pixels(10,10,[[0,0],[9,9]]),10,10,24,5);
  assert.deepEqual(b,{x:0,y:0,width:10,height:10});
});
test("ignora texto ou marcas pequenas afastadas do personagem",()=>{
  const pts=[];
  for(let y=30;y<=50;y++) for(let x=35;x<=55;x++) pts.push([x,y]);
  pts.push([2,2],[3,2],[2,3]); // pó pequeno no canto
  const b=findContentBounds(pixels(100,80,pts),100,80,24,4);
  assert.deepEqual(b,{x:31,y:26,width:29,height:29});
});
test("aceita desenho com fundo transparente",()=>{
  const p=pixels(30,30,[[10,10],[11,10],[10,11]],[0,0,0,0]);
  const b=findContentBounds(p,30,30,24,2);
  assert.deepEqual(b,{x:8,y:8,width:5,height:5});
});
