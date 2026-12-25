/* ইলেকট্রিক্যাল ও স্যানিটারি লেয়ার। plans.js-এর দেয়াল, দরজা, জানালা ও ফিক্সচার থেকে হিসাব করে বসানো হয়।
   সব মাপ ফুটে। ফল: {el:{sym,wire,run}, sa:{pipe,node,box}, warn} */
var MEP = p => {
  if (p.mep) return p.mep;
  const T=.42, m=p.m, warn=[], el={sym:[],wire:[],run:[]}, sa={pipe:[],node:[],box:[]};
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const inR=(q,r,e=0)=>q[0]>r[0]-e&&q[0]<r[2]+e&&q[1]>r[1]-e&&q[1]<r[3]+e, area=r=>(r[2]-r[0])*(r[3]-r[1]);
  const best=(l,f)=>l.reduce((a,b)=>{ const v=f(b); return !a||v<a[0]?[v,b]:a; },null)?.[1];
  const roomAt=q=>best(m.rooms.filter(r=>r.rects.some(x=>inR(q,x))),r=>area(r.rects[0]));
  // ঘরের ভিতরে আরেক ঘর (স্টুডিও ৪, ৫-এর বাথ/কিচেন) থাকলে খালি অংশটুকু
  const main=r=>{ const c=[...r.rects[0]]; m.rooms.forEach(o=>{ const q=o.rects[0]; if(o==r||area(q)>=area(c)||Math.min(q[2],c[2])-Math.max(q[0],c[0])<.1||Math.min(q[3],c[3])-Math.max(q[1],c[1])<.1) return; if((q[0]+q[2])<(c[0]+c[2])) c[0]=Math.max(c[0],q[2]+T); else c[2]=Math.min(c[2],q[0]-T); }); return c; };
  const swing=o=>[Math.min(o.h[0],o.p[0],o.e[0]),Math.min(o.h[1],o.p[1],o.e[1]),Math.max(o.h[0],o.p[0],o.e[0]),Math.max(o.h[1],o.p[1],o.e[1])];
  const doors=m.ops.filter(o=>o.t=='door'), used=[];
  // ঘরের দেয়াল বরাবর সম্ভাব্য বিন্দু; বাইরের বিন্দু out
  const along=(c,d,step=.25)=>{ const l=[]; [['W',0,1,-1],['E',2,1,1],['N',1,0,-1],['S',3,0,1]].forEach(([s,i,a,g])=>{ for(let t=c[a]+.25;t<=c[a+2]-.2;t+=step){ const P=k=>a?[c[i]+g*k,t]:[t,c[i]+g*k], w=m.walls.find(w=>inR(P(.15),w)); if(w) l.push({s,q:P(-d),mid:P(.2),out:P(T+.35),ext:w[4],a}); } }); return l; };
  const sink=f=>f[4]-f[2]>f[3]-f[1]?[(f[1]+f[3])/2,f[4]-.77]:[f[3]-.9,(f[2]+f[4])/2];
  const inOp=(c,e)=>m.ops.some(o=>inR(c.mid,o.r,e));
  const spots=c=>along(c,.24).filter(k=>!m.ops.some(o=>o.t!='win'&&inR(k.mid,o.r,.3))&&!m.cols.some(o=>inR(k.q,o,.15)));
  const put=(c,target,gap=.85)=>{ const f=k=>dist(k.q,target)+(doors.some(d=>inR(k.q,swing(d)))?6:0)+(m.furn.some(q=>q[0]=='ward'&&inR(k.q,q.slice(1),.1))?6:0)+(m.furn.some(q=>q[0]=='counter'&&dist(k.q,sink(q))<1.15)?2:0), l=spots(c).filter(k=>used.every(u=>dist(u,k.q)>gap)), k=best(l,f); if(!k) return null; if(f(k)>=6) warn.push('জায়গা '+k.q); used.push(k.q); return k.q; };
  const sym=(t,q)=>{ if(q) el.sym.push([t,...q]); return q; };

  /* ---------- ইলেকট্রিক্যাল ---------- */
  const halls=m.rooms.filter(r=>r.k=='hall'), stair=m.rooms.find(r=>r.k=='stair'), link=new Map();
  const edges=m.ops.filter(o=>o.t=='door'||o.t=='open').map(o=>{ const h=o.r[2]-o.r[0]>o.r[3]-o.r[1], x=(o.r[0]+o.r[2])/2, y=(o.r[1]+o.r[3])/2; return {o,a:roomAt(h?[x,y-.7]:[x-.7,y]),b:roomAt(h?[x,y+.7]:[x+.7,y])}; });
  halls.forEach(h=>link.set(h,null)); for(const q=[...halls];q.length;){ const r=q.shift(); edges.forEach(e=>{ const o=e.a==r?e.b:e.b==r?e.a:null; if(o&&!link.has(o)){ link.set(o,{from:r,o:e.o}); q.push(o); } }); }
  // দরজা ছাড়া খোলা কিচেন: পাশের রুমের সাথে ধরা হয়
  m.rooms.filter(r=>r!=stair&&!link.has(r)).forEach(r=>{ let hit; m.rooms.filter(o=>link.has(o)&&(o.k=='bed'||o.k=='live')).forEach(o=>r.rects.forEach(a=>o.rects.forEach(b=>{ const z=[Math.max(a[0],b[0])-.05,Math.max(a[1],b[1]),Math.min(a[2],b[2])+.05,Math.min(a[3],b[3])]; if(!hit&&z[2]>z[0]&&z[3]-z[1]>1) hit={from:o,o:{r:z}}; }))); if(hit) link.set(r,hit); });
  const kids=h=>[...link.values()].filter(v=>v&&v.from==h).length, spineY=12.155, sx=m.sx, dbs=[];
  const own=halls.length>1&&p.fam>1?halls.filter(kids):[best(halls,h=>Math.abs((h.rects[0][0]+h.rects[0][2])/2-18.8-sx))];
  own.forEach(h=>{ const c=h.rects[0], q=put(c,[clamp(14.5+sx,c[0]+.6,c[2]-.6),10.5]); sym(p.lvl=='g'?'mdb':'db',q); dbs.push([h,q]); });
  // এক লবিতে একাধিক ভাড়াটিয়া (ভার্সন B): প্রত্যেকের আলাদা DB, পাশাপাশি
  const more=[]; if(p.lvl=='u'&&own.length==1) for(let i=1;i<(p.fam||1);i++){ const c=own[0].rects[0], q=put(c,[dbs[0][1][0]+i*1.1,dbs[0][1][1]],1); if(sym('db',q)) more.push(q); }
  const sb=new Map();
  link.forEach((v,r)=>{ const c=main(r), w=c[2]-c[0], h=c[3]-c[1], cx=(c[0]+c[2])/2, cy=(c[1]+c[3])/2, lit=[], plug=[];
    const L=(...q)=>lit.push(sym('light',q)), F=(...q)=>lit.push(sym('fan',q)), wins=m.ops.filter(o=>o.t=='win'&&[[c[0]-.2,cy,0],[c[2]+.2,cy,0],[cx,c[1]-.2,1],[cx,c[3]+.2,1]].some(z=>z[2]?Math.abs((o.r[1]+o.r[3])/2-z[1])<.1&&o.r[0]>c[0]-.1&&o.r[2]<c[2]+.1:Math.abs((o.r[0]+o.r[2])/2-z[0])<.1&&o.r[1]>c[1]-.1&&o.r[3]<c[3]+.1));
    let s;
    if (r.k=='hall') { const d=dbs.find(q=>q[0]==r); s=put(c,d?[d[1][0]-1.3,d[1][1]]:[clamp(14+sx,c[0]+.6,c[2]-.6),10.5]); }
    else { const out=r.k=='bath'||r.k=='bal', o=v.o, tgt=o.p||[(o.r[0]+o.r[2])/2,(o.r[1]+o.r[3])/2]; s=put(out?main(v.from):r.sb||c,tgt); // sb = L আকারের রুমে দরজার পাশের অংশ
      if(!s){ s=put(out?c:main(v.from),tgt); } }
    if (!s) { warn.push('সুইচ নেই '+r.n); return; } sb.set(r,s); sym('sb',s);
    if (r.k=='hall') { const n=Math.max(1,Math.round(w/9.5)); for(let i=0;i<n;i++) L(c[0]+w*(i+.5)/n,cy+.75); }
    else if (r.k=='bed'||r.k=='live') { const n=w>14?2:1; for(let i=0;i<n;i++) F(c[0]+w*(i+.5)/n,cy); L(c[0]+w*.17,cy-h*.14); L(c[2]-w*.17,cy-h*.14);
      const b=m.furn.find(f=>f[0]=='bed'&&inR([f[1]+f[3]/2,f[2]+3],c)); 
      if (b) { const hy=b[4]?b[2]:b[2]+6.5, l=b[1]-.5, rr=b[1]+b[3]+.5; plug.push(['sock',[rr<c[2]-.2?rr:l,hy]],['sock',[cx,b[4]?c[3]:c[1]]]); } else plug.push(['sock',[c[0],cy]],['sock',[c[2],cy]]);
      const W=best(wins,o=>-(o.r[2]-o.r[0]+o.r[3]-o.r[1])); if(W) plug.push(['ac',W.r[2]-W.r[0]>1?[W.r[2]+.7,W.r[1]]:[W.r[0],W.r[3]+.7]]); }
    else if (r.k=='bal') L(w>h?c[0]+w*.2:cx,w>h?cy:c[1]+h*.18);
    else if (r.k=='park') { L(c[0]+w*.25,cy); L(c[0]+w*.8,cy); }
    else L(cx,cy+(r.k=='bath'&&h>7?2.2:h>5?1.4:0));
    const ctr=m.furn.find(f=>f[0]=='counter'&&inR([(f[1]+f[3])/2,(f[2]+f[4])/2],c));
    if (ctr) plug.push(['sock',[(ctr[1]+ctr[3])/2,(ctr[2]+ctr[4])/2]],['pow',[cx,c[3]]]);
    if (r.k=='bath') plug.push(['gey',[cx,cy]]);
    if (r.k=='bath'||r.k=='kit') { const o=wins[0]; const q=o?[clamp((o.r[0]+o.r[2])/2,c[0]+.45,c[2]-.45),clamp((o.r[1]+o.r[3])/2,c[1]+.45,c[3]-.45)]:r.ex||[c[0]+.6,c[1]+.6]; used.push(q); lit.push(sym('ex',q)); }
    lit.forEach(q=>el.wire.push([s,q,0])); plug.forEach(([t,q])=>{ const z=put(c,q); if(z){ sym(t,z); el.wire.push([s,z,1]); } else warn.push(t+' বসেনি '+r.n); });
  });
  if (p.lvl=='g') { const c=halls[0].rects[0]; sym('meter',put(c,[clamp(5.2,c[0]+.6,c[2]-.6),10.5],1.4)); sym('pump',put(c,[clamp(13+sx,c[0]+.6,c[2]-.6),10.5],1.2)); const d=doors.find(o=>o.r[0]<.1&&o.r[1]>10); if(d) sym('bell',[-.35,d.r[1]-.5]); }
  { const q=sym('light',[16.1+sx,m.st+1]), h=best(halls.filter(h=>sb.has(h)),h=>Math.abs((h.rects[0][0]+h.rects[0][2])/2-18.8-sx)); if(h) el.wire.push([sb.get(h),q,0]); }
  const zone=r=>{ while(link.get(r)) r=link.get(r).from; return r; };
  dbs.forEach(([h,d])=>{ const mine=[...sb].filter(([r])=>dbs.length==1||zone(r)==h), xs=[d[0]];
    mine.forEach(([r,s])=>{ const v=link.get(r); if(!v||v.from.k=='hall') { xs.push(s[0]); el.run.push([s,[s[0],spineY]]); } else { const u=sb.get(v.from); if(u) el.run.push([s,[s[0],u[1]],u]); } });
    more.forEach(q=>{ xs.push(q[0]); el.run.push([q,[q[0],spineY]]); }); el.run.push([d,[d[0],spineY]],[[Math.min(...xs),spineY],[Math.max(...xs),spineY]]); });
  m.rooms.forEach(r=>{ if(r!=stair&&!link.has(r)) warn.push('দরজা নেই '+r.n); });

  /* ---------- স্যানিটারি ---------- */
  const g=p.lvl=='g', taken=[], RX=40.5, RY=27, NE=-1.9, NW=-1.35, exits=[];
  // পাইপ কলামের ভিতর দিয়ে যাবে না: ঘরের দিকের কিনারা ঘেঁষে ঘুরে যায়
  let mid0=[19,12];
  const dodge=q=>{ m.cols.forEach(k=>{ const c=[k[0]-.12,k[1]-.12,k[2]+.12,k[3]+.12], ex=mid0[0]>(c[0]+c[2])/2?c[2]:c[0], ey=mid0[1]>(c[1]+c[3])/2?c[3]:c[1];
      q=q.flatMap((z,i)=>i&&i<q.length-1&&inR(z,c)?(q[i-1][1]==z[1]||Math.abs(q[i-1][1]-z[1])<.01?[[ex,z[1]],[ex,ey],[z[0],ey]]:[[z[0],ey],[ex,ey],[ex,z[1]]]):[z]);
      const o=[q[0]]; for(let i=1;i<q.length;i++){ const a=q[i-1], b=q[i], H=Math.abs(a[1]-b[1])<.01, j=H?0:1, lo=c[j], hi=c[j+2], v=a[1-j]; if(v>c[1-j]+.001&&v<c[3-j]-.001&&Math.min(a[j],b[j])<lo+.001&&Math.max(a[j],b[j])>hi-.001){ const e=H?ey:ex, u=a[j]<b[j]?[lo,hi]:[hi,lo], P=(t,w)=>H?[t,w]:[w,t]; o.push(P(u[0],v),P(u[0],e),P(u[1],e),P(u[1],v)); } o.push(b); } q=o; }); return q; };
  const cross=q=>q.slice(1).reduce((n,b,i)=>n+m.cols.filter(c=>Math.min(q[i][0],b[0])<c[2]&&Math.max(q[i][0],b[0])>c[0]&&Math.min(q[i][1],b[1])<c[3]&&Math.max(q[i][1],b[1])>c[1]).length,0);
  const pipe=(t,...q)=>{ if(cross(q)&&q.length==3&&t!='main'&&t!='cw'){ const alt=[q[0],[q[0][0]+q[2][0]-q[1][0],q[0][1]+q[2][1]-q[1][1]],q[2]]; if(!cross(alt)) q=alt; } q=dodge(q); if(cross(q)) warn.push('পাইপ কলামে '+t+' '+JSON.stringify(q)); sa.pipe.push([t,q]); }, node=(t,q)=>sa.node.push([t,...q]);
  const ell=(a,b,horizLast)=>horizLast?[a,[a[0],b[1]],b]:[a,[b[0],a[1]],b];
  const outs=c=>along(c,.24,.1).filter(k=>k.ext&&!m.walls.some(w=>inR(k.out,w,.1))&&!m.cols.some(w=>inR(k.out,w,.1))&&!m.rooms.some(r=>r.k!='bal'&&r.rects.some(x=>inR(k.out,x,.1))));
  const drop=(l,t)=>{ const bal=k=>m.rooms.some(r=>r.k=='bal'&&r.rects.some(x=>inR(k.out,x)))?8:0, pickIn=(e,d)=>best(l.filter(k=>!inOp(k,e)&&taken.every(u=>dist(u,k.out)>d)),k=>dist(k.q,t)+bal(k)), k=pickIn(.1,.62)||pickIn(-.01,.4)||pickIn(-.01,.28); if(k) taken.push(k.out); return k; };
  // ঠান্ডা পানি: দেয়াল ঘেঁষে, দরজা এড়িয়ে
  const cold=(c,from,ends)=>{ const i=.17, a=[c[0]+i,c[1]+i,c[2]-i,c[3]-i], w=a[2]-a[0], h=a[3]-a[1], P=2*(w+h);
    const at=t=>{ t=(t%P+P)%P; return t<w?[a[0]+t,a[1]]:t<w+h?[a[2],a[1]+t-w]:t<2*w+h?[a[2]-(t-w-h),a[3]]:[a[0],a[3]-(t-2*w-h)]; };
    const pr=q=>{ const x=clamp(q[0],a[0],a[2]), y=clamp(q[1],a[1],a[3]); return best([[y-a[1],x-a[0]],[a[2]-x,w+y-a[1]],[a[3]-y,w+h+a[2]-x],[x-a[0],2*w+h+a[3]-y]],z=>z[0])[1]; };
    const D=best(doors.filter(o=>inR([(o.r[0]+o.r[2])/2,(o.r[1]+o.r[3])/2],c,.6)),o=>-(o.r[2]-o.r[0]+o.r[3]-o.r[1])), cut=D?pr([(D.r[0]+D.r[2])/2,(D.r[1]+D.r[3])/2]):0;
    const ts=[from.q,...ends].map(q=>(pr(q)-cut+P)%P), lo=Math.min(...ts), hi=Math.max(...ts), cor=[0,w,w+h,2*w+h].map(t=>(t-cut+P)%P).filter(t=>t>lo&&t<hi);
    pipe('cw',...[lo,...cor.sort((x,y)=>x-y),hi].map(t=>at(t+cut))); pipe('cw',from.out||from.q,at(ts[0]+cut)); ends.forEach((q,n)=>{ const s=at(ts[n+1]+cut); if(dist(s,q)>.1) pipe('cw',s,q); }); };
  const drain=(t,q,c)=>{ // নিচতলা: সোজা দেয়াল ভেদ করে বাইরের মূল লাইনে
    const k=best(outs(c),k=>k.a?Math.abs(k.q[1]-q[1])*3+Math.abs(k.q[0]-q[0]):Math.abs(k.q[0]-q[0])*3+Math.abs(k.q[1]-q[1])); if(!k) return warn.push('বের হওয়ার পথ নেই');
    const e=k.s=='E'?[RX,q[1]]:k.s=='S'?[q[0],RY]:k.s=='N'?[q[0],q[0]<15?NW:NE]:[-1.6,q[1]]; pipe(t,q,e); exits.push(e); if(!sa.node.some(n=>n[0]=='ic'&&dist(n.slice(1),e)<1.1)) node('ic',e); };
  m.rooms.forEach(r=>{ const c=r.k=='live'?r.rects[0]:main(r); mid0=[(c[0]+c[2])/2,(c[1]+c[3])/2]; const ctrs=m.furn.filter(f=>f[0]=='counter'&&inR([(f[1]+f[3])/2,(f[2]+f[4])/2],r.rects[0])&&roomAt([(f[1]+f[3])/2,(f[2]+f[4])/2])==r), l=outs(c);
    if (r.k=='bath') { const F=t=>m.furn.find(f=>f[0]==t&&inR([f[1],f[2]],c)), wc=F('wc'), bs=F('basin'); if(!wc||!bs) return warn.push('ফিক্সচার নেই '+r.n); const W=[wc[1],wc[2]], B=[bs[1],bs[2]];
      const ds=doors.filter(o=>inR([(o.r[0]+o.r[2])/2,(o.r[1]+o.r[3])/2],c,.6)), gey=el.sym.filter(q=>q[0]=='gey').map(q=>q.slice(1)), clear=q=>Math.min(dist(q,W)-.6,...gey.map(z=>dist(q,z)-.5),dist(q,B)-.3,...ds.map(d=>dist(q,d.h)-Math.hypot(d.p[0]-d.h[0],d.p[1]-d.h[1])));
      const sh=best(along(c,.35).filter(k=>!m.ops.some(o=>o.t!='win'&&inR(k.mid,o.r,.2))&&!m.cols.some(o=>inR(k.q,o,.1))),k=>-Math.min(2,clear(k.q))+.04*dist(k.q,W)).q; if(clear(sh)<.3) warn.push('শাওয়ার চাপা '+r.n+' '+clear(sh).toFixed(2));
      const grid=[]; for(let x=c[0]+.55;x<c[2]-.5;x+=.25) for(let y=c[1]+.55;y<c[3]-.5;y+=.25) { if(!m.cols.some(o=>inR([x,y],o,.2))) grid.push([x,y]); }
      const ft=best(grid,q=>-2*Math.min(.8,dist(q,W)-.7,dist(q,B)-.4)+.4*Math.abs(dist(q,sh)-.95)+(dist(q,sh)<.6?1:0)); node('sh',sh); node('ft',ft); pipe('wp',...ell(B,ft,true));
      if (g) { drain('sp',W,c); drain('wp',ft,c); }
      else if (l.length) { const a=drop(l,W), b=drop(l,ft); if(!a||!b) return warn.push('স্ট্যাক বসেনি '+r.n); node('sp',a.out); node('wp',b.out); pipe('sp',...ell(W,a.out,a.a)); pipe('wp',...ell(ft,b.out,b.a)); }
      else { // বাইরের দেয়াল নেই: ভিতরের কোণায় ডাক্ট
        const D=best([[c[0],c[1],1,1],[c[2]-.9,c[1],-1,1],[c[0],c[3]-1.9,1,-1],[c[2]-.9,c[3]-1.9,-1,-1],[c[2]-.9,c[1]+.65],[c[0],c[1]+.65]].map(q=>[q[0],q[1],q[0]+.9,q[1]+1.9]).filter(b=>!m.cols.some(o=>Math.min(b[2],o[2])-Math.max(b[0],o[0])>.05&&Math.min(b[3],o[3])-Math.max(b[1],o[1])>.05)),b=>{ const o=[(b[0]+b[2])/2,(b[1]+b[3])/2]; return dist(o,W)*.3-Math.min(1.2,clear(o))*3-4*Math.min(1.1,dist(o,sh))-4*Math.min(1.1,dist(o,ft)); });
        sa.box.push(['duct',...D]); { const e=el.sym.find(z=>z[0]=='ex'&&inR(z.slice(1),c)), o=e&&el.wire.find(z=>z[1][0]==e[1]&&z[1][1]==e[2]), X0=(D[0]+D[2])/2;
          const n=best(grid.filter(z=>!inR(z,D,.4)&&inR(z,D,1.3)),z=>-Math.min(.9,dist(z,sh),dist(z,ft),dist(z,W),...gey.map(y=>dist(y,z)))+.1*dist(z,[X0,D[1]])); if(e&&n){ e[1]=n[0]; e[2]=n[1]; if(o) o[1]=n; } }
        const X=(D[0]+D[2])/2, a=[X,D[1]+.4], b=[X,D[1]+.95], w=[X,D[1]+1.5]; node('sp',a); node('wp',b); node('cw',w); pipe('sp',...ell(W,a,true)); pipe('wp',...ell(ft,b,true)); cold(c,{q:w},[W,B,sh]); return; }
      const k=drop(l,B); if(!k) return warn.push('পানির পাইপ বসেনি '+r.n); node('cw',k.out); cold(c,k,[W,B,sh]); }
    ctrs.forEach(f=>{ const v=f[4]-f[2]>f[3]-f[1], q=v?[(f[1]+f[3])/2,f[4]-.77]:[f[3]-.9,(f[2]+f[4])/2]; node('sink',q);
      if (!l.length) { // বাইরের দেয়াল নেই: দক্ষিণের লাগোয়া টয়লেটের ভিতর দিয়ে
        const b=m.rooms.find(o=>o.k=='bath'&&Math.abs(o.rects[0][1]-c[3]-T)<.05&&o.rects[0][0]<q[0]&&o.rects[0][2]>q[0]), B=b&&b.rects[0], k=b&&drop(outs(B).filter(k=>k.s=='S'),[B[2]-.6,B[3]]);
        if (!k) return warn.push('কিচেনে বাইরের দেয়াল নেই '+r.n);
        const x=B[2]-.17; if (g) { const e=[q[0],RY]; pipe('wp',q,e); exits.push(e); if(!sa.node.some(n=>n[0]=='ic'&&dist(n.slice(1),e)<1.1)) node('ic',e); }
        else { const w=drop(outs(B).filter(k=>k.s=='S'),[q[0],B[3]]); if(!w) return warn.push('কিচেন স্ট্যাক '+r.n); node('wp',w.out); pipe('wp',q,[q[0],B[3]-.6],[w.out[0],B[3]-.6],w.out); }
        node('cw',k.out); pipe('cw',k.out,[k.out[0],B[3]-.9],[x,B[3]-.9],[x,c[3]-.17]); cold(c,{q:[x,c[3]-.17]},[q]); return; }
      if (g) drain('wp',q,c); else { const b=drop(l,q); if(!b) return warn.push('কিচেন স্ট্যাক '+r.n); node('wp',b.out); pipe('wp',...ell(q,b.out,b.a)); }
      const k=drop(l,q); if(!k) return warn.push('কিচেন পানি '+r.n); node('cw',k.out); cold(c,k,[q]); });
  });
  if (g) { const e=exits.filter(q=>q[1]==NE), w=exits.filter(q=>q[1]==NW), x0=Math.min(RX,...e.map(q=>q[0]));
    pipe('main',[x0,NE],[RX,NE],[RX,RY],[-2.7,RY],[-2.7,25.6]); pipe('main',...(w.length?[[Math.max(...w.map(q=>q[0])),NW],[-1.6,NW]]:[[-1.6,2]]),[-1.6,16.4]);
    [[RX,NE],[RX,RY],[19,RY],[-2.7,RY],[-1.6,w.length?NW:2],[-1.6,9]].forEach(q=>{ if(!sa.node.some(n=>n[0]=='ic'&&dist(n.slice(1),q)<1.6)) node('ic',q); });
    sa.box.push(['septic',-4.6,16.4,-.9,25.6],['tank',15.6+sx,1,22+sx,7.4]); pipe('main',[-4.6,21],[-6.4,21]); }
  const up=[15.75+sx,m.st-T-.35]; node('rise',up); if (g) sa.pipe.push(['cw',[[up[0],1],up]]);
  const count=(l,t)=>l.filter(q=>q[0]==t).length;
  return p.mep={el,sa,warn,n:t=>count(el.sym,t)+count(sa.node,t)};
};
if (typeof module!='undefined') module.exports=MEP;
