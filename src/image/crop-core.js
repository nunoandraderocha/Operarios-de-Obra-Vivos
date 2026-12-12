// Detecta o personagem como componente principal, ignorando guias, texto e pequenos pontos soltos.
export function findContentBounds(imageData, width, height, threshold = 24, padding = 18) {
  const data = imageData.data;
  const total = width * height;
  const mask = new Uint8Array(total);
  for (let p = 0; p < total; p++) {
    const i = p * 4, a = data[i + 3];
    if (a < 18) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // Fundo branco/papel muito claro não conta como desenho.
    if (r > 247 && g > 247 && b > 247) continue;
    const distance = Math.max(255-r, 255-g, 255-b, Math.max(r,g,b)-Math.min(r,g,b));
    if (distance >= threshold) mask[p] = 1;
  }

  // Componentes ligados (8 direções): o maior é normalmente o desenho.
  const seen = new Uint8Array(total);
  const components = [];
  const queue = new Int32Array(total);
  for (let start = 0; start < total; start++) {
    if (!mask[start] || seen[start]) continue;
    let head = 0, tail = 0;
    queue[tail++] = start; seen[start] = 1;
    let minX=width, minY=height, maxX=-1, maxY=-1, area=0;
    while (head < tail) {
      const p = queue[head++], x = p % width, y = Math.floor(p / width);
      area++; minX=Math.min(minX,x); minY=Math.min(minY,y); maxX=Math.max(maxX,x); maxY=Math.max(maxY,y);
      for (let dy=-1; dy<=1; dy++) for (let dx=-1; dx<=1; dx++) {
        if (!dx && !dy) continue;
        const nx=x+dx, ny=y+dy;
        if (nx<0 || ny<0 || nx>=width || ny>=height) continue;
        const n=ny*width+nx;
        if (mask[n] && !seen[n]) { seen[n]=1; queue[tail++]=n; }
      }
    }
    components.push({area,minX,minY,maxX,maxY});
  }
  if (!components.length) return null;
  components.sort((a,b)=>b.area-a.area);
  const largest=components[0].area;
  // Mantém detalhes relevantes (mãos, botas, capacete) mas rejeita poeiras.
  const relevant=components.filter(c=>c.area>=(largest < 10 ? 1 : Math.max(5,largest*0.01)));
  const minX=Math.max(0,Math.min(...relevant.map(c=>c.minX))-padding);
  const minY=Math.max(0,Math.min(...relevant.map(c=>c.minY))-padding);
  const maxX=Math.min(width-1,Math.max(...relevant.map(c=>c.maxX))+padding);
  const maxY=Math.min(height-1,Math.max(...relevant.map(c=>c.maxY))+padding);
  return {x:minX,y:minY,width:maxX-minX+1,height:maxY-minY+1};
}
