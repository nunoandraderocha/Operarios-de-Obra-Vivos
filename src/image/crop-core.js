// Deteta o desenho e recorta-o pelo conteúdo visível, ignorando o fundo branco e ruído.
export function findContentBounds(imageData, width, height, threshold = 24, padding = 12) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) throw new Error("Dimensões de imagem inválidas.");
  const data=imageData?.data;
  if (!data || data.length < width*height*4) throw new Error("Dados de imagem incompletos.");
  const total=width*height, mask=new Uint8Array(total), seen=new Uint8Array(total), queue=new Int32Array(total), components=[];
  for(let p=0;p<total;p++){
    const i=p*4,a=data[i+3];if(a<18)continue;
    const r=data[i],g=data[i+1],b=data[i+2];
    // Branco puro e quase branco são considerados papel/fundo.
    if(r>247&&g>247&&b>247)continue;
    const contrast=Math.max(255-r,255-g,255-b);
    const saturation=Math.max(r,g,b)-Math.min(r,g,b);
    if(contrast>=threshold||saturation>=threshold)mask[p]=1;
  }
  for(let start=0;start<total;start++){
    if(!mask[start]||seen[start])continue;
    let head=0,tail=0,minX=width,minY=height,maxX=-1,maxY=-1,area=0;
    queue[tail++]=start;seen[start]=1;
    while(head<tail){
      const p=queue[head++],x=p%width,y=Math.floor(p/width);area++;
      if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=width||ny>=height)continue;
        const n=ny*width+nx;if(mask[n]&&!seen[n]){seen[n]=1;queue[tail++]=n;}
      }
    }
    components.push({area,minX,minY,maxX,maxY});
  }
  if(!components.length)return null;
  components.sort((a,b)=>b.area-a.area);
  const largest=components[0].area,minimum=largest<10?1:Math.max(3,largest*.005);
  const relevant=components.filter(component=>component.area>=minimum);
  const x=Math.max(0,Math.min(...relevant.map(v=>v.minX))-padding);
  const y=Math.max(0,Math.min(...relevant.map(v=>v.minY))-padding);
  const right=Math.min(width-1,Math.max(...relevant.map(v=>v.maxX))+padding);
  const bottom=Math.min(height-1,Math.max(...relevant.map(v=>v.maxY))+padding);
  return {x,y,width:right-x+1,height:bottom-y+1};
}
