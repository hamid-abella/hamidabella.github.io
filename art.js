// Resolution-independent illustrations drawn locally, including on high-DPI screens.
function paintArt(canvas) {
  const kind = canvas.dataset.art;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const g = canvas.getContext('2d');
  if (!g) return;
  g.scale(scale, scale);
  const line = (points, color, width = 1) => {
    g.beginPath();
    points.forEach(([x,y], i) => i ? g.lineTo(x,y) : g.moveTo(x,y));
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  };
  g.fillStyle = kind === 'pipeline' ? '#101f26' : '#11121c';
  g.fillRect(0,0,w,h);
  const glow = g.createRadialGradient(w*.55,h*.48,0,w*.55,h*.48,w*.65);
  glow.addColorStop(0, kind === 'pipeline' ? '#1d4547' : '#32253e');
  glow.addColorStop(1,'transparent');
  g.fillStyle = glow;
  g.fillRect(0,0,w,h);
  for (let x=10;x<w;x+=17) for(let y=10;y<h;y+=17) {
    g.fillStyle='rgba(210,220,255,.14)'; g.fillRect(x,y,1,1);
  }
  if (kind === 'surface') {
    function project(x,z) {
      const ridge = .91*Math.exp(-((x+.38+.26*Math.sin(z*2))**2/.34 + (z+.25)**2/.74))
        + .64*Math.exp(-((x-.69)**2/.24 + (z-.21)**2/.32))
        + .10*Math.cos(3.8*x+1.7*z)*Math.sin(z*3.1);
      return [w*(.5+x*.32+z*.17), h*(.62+z*.17-x*.06-ridge*.48)];
    }
    for (let row=0;row<=84;row++) {
      const z=-1.1+row*2.2/84, pts=[];
      for(let i=0;i<=140;i++) pts.push(project(-1.4+2.8*i/140,z));
      const grad=g.createLinearGradient(w*.1,0,w*.86,0);
      grad.addColorStop(0,'#7765dd'); grad.addColorStop(.36,'#c6a3ff'); grad.addColorStop(.58,'#ffb3a6'); grad.addColorStop(1,'#fe815d');
      line(pts,grad,.85);
    }
    for(let i=0;i<=72;i++) {
      const pts=[]; for(let n=0;n<=80;n++) pts.push(project(-1.4+2.8*i/72,-1.1+2.2*n/80));
      line(pts,'rgba(231,193,245,.25)',.55);
    }
  } else if(kind === 'pipeline') {
    const nodes=[[.14,.44],[.14,.73],[.40,.58],[.64,.58],[.87,.37],[.87,.75]];
    for(const [a,b] of [[0,2],[1,2],[2,3],[3,4],[3,5]]) {
      const [x,y]=nodes[a], [u,v]=nodes[b], mid=w*(x+u)/2;
      line([[x*w,y*h],[mid,y*h],[mid,v*h],[u*w,v*h]],'#6daea9',1.5);
    }
    for (const [x,y] of nodes) {
      for(let k=2;k>=0;k--) {
        const cx=x*w, cy=y*h+k*4, s=Math.min(24,w*.054);
        const pts=[[cx-s,cy],[cx,cy-s*.55],[cx+s,cy],[cx,cy+s*.55],[cx-s,cy]];
        line(pts,'#80e2cb'); g.fillStyle=k===0?'#346a66':'#142f34'; g.fill();
      }
    }
  } else {
    for(let n=0;n<22;n++) {
      const pts=[];
      for(let i=0;i<=180;i++) {
        const t=i/180, v=Math.sin(t*13+n*.07)*.10 + Math.cos(t*7-n*.055)*.075 + Math.sin(t*30)*.022;
        pts.push([w*t,h*(.62-t*.15+v+n*.006)]);
      }
      line(pts,`hsl(${244+n*2.8} 86% ${64+n*.55}%)`,1.4);
    }
  }
}
const artObserver = new ResizeObserver(entries => entries.forEach(entry => paintArt(entry.target)));
function observeArt() { document.querySelectorAll('canvas[data-art]').forEach(c => artObserver.observe(c)); }
