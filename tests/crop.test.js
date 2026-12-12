import test from "node:test";
import assert from "node:assert/strict";
import { findContentBounds } from "../src/image/crop-core.js";
function pixels(w,h,points,background=[255,255,255,255]) {
  const data=new Uint8ClampedArray(w*h*4);
  for(let i=0;i<w*h;i++)data.set(background,i*4);
  for(const [x,y,color=[20,30,40,255]] of points)data.set(color,(y*w+x)*4);
  return {data};
}
test("recorta ao conteúdo e acrescenta margem",()=>assert.deepEqual(findContentBounds(pixels(100,80,[[30,20],[60,50]]),100,80,24,5),{x:25,y:15,width:41,height:41}));
test("imagem sem desenho devolve null",()=>assert.equal(findContentBounds(pixels(20,20,[]),20,20),null));
test("respeita os limites da imagem",()=>assert.deepEqual(findContentBounds(pixels(10,10,[[0,0],[9,9]]),10,10,24,5),{x:0,y:0,width:10,height:10}));
test("ignora poeira isolada mas preserva componentes do desenho",()=>{const pts=[];for(let y=30;y<=50;y++)for(let x=35;x<=55;x++)pts.push([x,y]);pts.push([2,2],[3,2],[2,3]);assert.deepEqual(findContentBounds(pixels(100,80,pts),100,80,24,4),{x:31,y:26,width:29,height:29});});
test("aceita desenho com fundo transparente",()=>assert.deepEqual(findContentBounds(pixels(30,30,[[10,10],[11,10],[10,11]],[0,0,0,0]),30,30,24,2),{x:8,y:8,width:6,height:6}));
test("inclui linhas escuras finas e partes separadas do mesmo desenho",()=>{const pts=[];for(let y=10;y<35;y++)pts.push([20,y]);for(let x=20;x<36;x++)pts.push([x,34]);pts.push([39,35],[40,36],[41,37],[42,38],[43,39]);const b=findContentBounds(pixels(80,60,pts),80,60,24,3);assert.equal(b.x,17);assert.equal(b.y,7);assert.equal(b.width,30);assert.equal(b.height,36);});
test("não considera transparência nem branco como conteúdo",()=>assert.equal(findContentBounds(pixels(12,12,[[1,1,[255,255,255,255]]],[0,0,0,0]),12,12),null));
test("rejeita dimensões/dados inválidos",()=>{assert.throws(()=>findContentBounds({data:new Uint8Array(4)},0,2));assert.throws(()=>findContentBounds({data:new Uint8Array(4)},2,2));});
