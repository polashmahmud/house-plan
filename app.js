{
const $ = id => document.getElementById(id);
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const ft = v => { const i = Math.round(v*12); return Math.floor(i/12)+"'-"+(i%12)+'"'; };
const byId = Object.fromEntries(PLANS.map(p => [p.id, p]));
const CATS = [['all','সব'],['g','নিচতলা'],['u','১ম থেকে ৪র্থ তলা'],['fav','পছন্দ']];
const VIEWS = [['draw','ড্রয়িং'],['2d','২ডি'],['3d','৩ডি'],['all','পুরো বিল্ডিং']];
const FILL = {bed:'#f6e7cf',kit:'#f3c9b3',bath:'#c4e1ec',hall:'#eceae4',live:'#dfe6c8',bal:'#dcd6ea',stair:'#e4e4e4',park:'#d9d9d6'};
const THEMES = {
  brick:{n:'লাল ইট ও সাদা',wall:0xa8482f,acc:0xf1ede6,slab:0xf1ede6,rail:'bars',rc:0x2b2b2b},
  white:{n:'সাদা ও কাঠ রং',wall:0xf2f1ec,acc:0x9a6a40,slab:0xffffff,rail:'glass',rc:0x8fc4cf},
  grey:{n:'ধূসর ও হলুদ',wall:0x8b9194,acc:0xe0a526,slab:0x5a6063,rail:'solid',rc:0xe0a526},
  green:{n:'টেরাকোটা ও সবুজ গ্রিল',wall:0xe7d5bd,acc:0xbf5f3a,slab:0xf7f0e4,rail:'bars',rc:0x1f6b4a}
};
const S = {cat:'all', id:'a', view:'2d', zoom:1, mep:{e:false,s:false}, sun:{on:false,h:9,m:'dec'}, tab:'about', ctab:'floors', draw:{dim:true,fur:false}, '2d':{dim:false,fur:true}, full:false, theme:'brick', top:5, fl:['g1','a','a','a','a']};

/* ---------- ইলেকট্রিক্যাল ও স্যানিটারি চিহ্ন ---------- */
const RED='#c0261c', EC={sock:'#b35c00',pow:'#b35c00',ac:'#6b3fa0',gey:'#6b3fa0',ex:'#a01a6b'}, PC={sp:'#7a4a1e',wp:'#1f7a3d',cw:'#1766c2',main:'#7a4a1e'}, PW={sp:3.4,wp:2.2,cw:1.7,main:3.4};
function sign(t,x,y) {
  const c=EC[t]||RED, tag=(s,w,col,fill='#fff')=>`<rect x="${x-w/2}" y="${y-6.5}" width="${w}" height="13" rx="2" fill="${fill}" stroke="${col}" stroke-width="1.3"/><text x="${x}" y="${y+.7}" font-size="9" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="${fill=='#fff'?col:'#fff'}">${s}</text>`;
  const dot=(s,col,r=7.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${col}" stroke-width="1.6"/><text x="${x}" y="${y+.7}" font-size="8" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="${col}">${s}</text>`;
  switch(t) {
    case 'light': return `<circle cx="${x}" cy="${y}" r="6" fill="#ffe27a" stroke="${c}" stroke-width="1.3"/><path d="M${x-4.2} ${y-4.2}l8.4 8.4m0 -8.4l-8.4 8.4" stroke="${c}" stroke-width="1.2"/>`;
    case 'fan': return `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="1.2" fill="#fff">${[0,120,240].map(a=>`<ellipse cx="0" cy="-9.5" rx="3.4" ry="7.5" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="${c}"/></g>`;
    case 'ex': return `<rect x="${x-6.5}" y="${y-6.5}" width="13" height="13" fill="#fff" stroke="${c}" stroke-width="1.3"/><path d="M${x-4} ${y-4}l8 8m0 -8l-8 8" stroke="${c}" stroke-width="1.8"/>`;
    case 'sb': return `<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="${RED}"/><text x="${x}" y="${y+.7}" font-size="8" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="#fff">S</text>`;
    case 'sock': return `<path d="M${x-5.5} ${y+3}a5.5 5.5 0 0 1 11 0z" fill="#fff" stroke="${c}" stroke-width="1.5"/><path d="M${x} ${y-2.5}v-4" stroke="${c}" stroke-width="1.5"/>`;
    case 'pow': return `<path d="M${x-5.5} ${y+3}a5.5 5.5 0 0 1 11 0z" fill="${c}" stroke="${c}" stroke-width="1.5"/><path d="M${x} ${y-2.5}v-4" stroke="${c}" stroke-width="1.5"/>`;
    case 'ac': return tag('AC',17,c); case 'gey': return tag('G',12,c); case 'db': return tag('DB',19,RED,RED); case 'mdb': return tag('MDB',26,RED,RED); case 'meter': return tag('M',14,RED); case 'pump': return tag('P',14,RED);
    case 'bell': return dot('B',RED,6.5);
    case 'sp': return dot('SP',PC.sp); case 'wp': return dot('WP',PC.wp); case 'cw': return `<circle cx="${x}" cy="${y}" r="4.5" fill="${PC.cw}" stroke="#fff"/>`;
    case 'rise': return `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${PC.cw}" stroke-width="1.6"/><path d="M${x} ${y+4}v-8m-3 3l3 -3l3 3" fill="none" stroke="${PC.cw}" stroke-width="1.5"/>`;
    case 'ft': return `<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="#fff" stroke="${PC.wp}" stroke-width="1.5"/><path d="M${x-5} ${y-5}l10 10m0 -10l-10 10" stroke="${PC.wp}"/>`;
    case 'sh': return `<circle cx="${x}" cy="${y}" r="5.5" fill="#fff" stroke="${PC.cw}" stroke-width="1.5"/>${[[-2,-1.5],[2,-1.5],[0,2]].map(q=>`<circle cx="${x+q[0]}" cy="${y+q[1]}" r="1.1" fill="${PC.cw}"/>`).join('')}`;
    case 'sink': return `<circle cx="${x}" cy="${y}" r="2.6" fill="${PC.wp}"/>`;
    case 'ic': return `<rect x="${x-8}" y="${y-8}" width="16" height="16" fill="#fff" stroke="${PC.sp}" stroke-width="1.6"/><text x="${x}" y="${y+.7}" font-size="9" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="${PC.sp}">IC</text>`;
  } return ''; }
const NAMES={light:'বাতি',fan:'সিলিং ফ্যান',ex:'এগজস্ট ফ্যান',sb:'সুইচ বোর্ড',sock:'সকেট, 5A',pow:'পাওয়ার সকেট, 15A',ac:'এসি পয়েন্ট',gey:'গিজার পয়েন্ট',db:'ডিস্ট্রিবিউশন বোর্ড',mdb:'মেইন বোর্ড',meter:'মিটার বোর্ড',pump:'পাম্পের সুইচ',bell:'কলিং বেল',
  sp:'পায়খানার খাড়া পাইপ, 4"',wp:'ময়লা পানির খাড়া পাইপ, 3"',cw:'ছাদের ট্যাংক থেকে পানি',rise:'ছাদের ট্যাংকে পানি ওঠার পাইপ',ft:'ফ্লোর ট্র্যাপ',sh:'শাওয়ার',ic:'ইন্সপেকশন পিট'};
const ELS=['light','fan','ex','sb','sock','pow','ac','gey','db','mdb','meter','pump','bell'], SAS=['sp','wp','cw','rise','ft','sh','ic'];
function legend(p,all){ const on=true, M={n:t=>all?S.fl.reduce((n,f)=>n+MEP(byId[f]).n(t),0):MEP(p).n(t)}, it=(t)=>M.n(t)?`<span><svg viewBox="-18 -18 36 36" width="32" height="32" aria-hidden="true">${sign(t,0,0)}</svg>${NAMES[t]}</span>`:'', ln=(c,w,d,n)=>`<span><svg viewBox="0 0 28 10" width="28" height="10" aria-hidden="true"><path d="M1 5H27" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/></svg>${n}</span>`;
  const h=(on&&S.mep.e?'<div><b>ইলেকট্রিক্যাল</b>'+ELS.map(it).join('')+ln(RED,1.3,'5 3','সুইচ থেকে বাতি, ফ্যান')+ln('#b35c00',1,'none','সকেটের লাইন')+ln(RED,2,'none','বোর্ডের মূল লাইন')+'</div>':'')+(on&&S.mep.s?'<div><b>স্যানিটারি</b>'+SAS.map(it).join('')+ln(PC.sp,3.4,'none','পায়খানার লাইন')+ln(PC.wp,2.2,'none','ময়লা পানির লাইন')+ln(PC.cw,1.7,'none','ঠান্ডা পানির লাইন')+(S.view=='3d'||all?'<span>মেঝের পাইপ একটু উপরে দেখানো, আসলে মেঝের নিচে থাকবে</span>':'')+'</div>':''); return h; }
function key(){ const h=legend(byId[S.id],S.view=='all'); $('key').innerHTML=h; $('key').hidden=!h; }
/* ---------- ২ডি / ড্রয়িং ---------- */
const K = 20, OX = 9.5, OY = 7.6, VW = 55.5*K, VH = 39.2*K;
const mini0 = v => v=='mini';
function svg(p, mode, o = {}) {
  const mep = !mini0(mode)&&(S.mep.e||S.mep.s), M = mep&&MEP(p), m = p.m, cad = mode=='draw', mini = mode=='mini', out = [];
  const big=o.big||1; // ছোট পর্দায় লেখা বড়
  const X = v => +((v+OX)*K).toFixed(1), Y = v => +((v+OY)*K).toFixed(1);
  const rect = (r,a) => out.push(`<rect x="${X(r[0])}" y="${Y(r[1])}" width="${+((r[2]-r[0])*K).toFixed(1)}" height="${+((r[3]-r[1])*K).toFixed(1)}" ${a}/>`);
  const line = (a,b,c,d,s) => out.push(`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" ${s}/>`);
  const text = (x,y,s,z,a='',rot=0) => out.push(`<text x="${X(x)}" y="${Y(y)}" font-size="${z}" text-anchor="middle" dominant-baseline="central" ${rot?`transform="rotate(${rot} ${X(x)} ${Y(y)})"`:''} ${a}>${s}</text>`);
  if (!mini) {
    out.push(`<polygon points="${[[-5,-2.08],[41.58,-5.08],[41.58,27.92],[-5,27.92]].map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="${cad?'none':'#f7f8f5'}" stroke="#a8371f" stroke-width="1.4" stroke-dasharray="9 5"/>`);
    rect([-9.2,-7,-5,31],`fill="${cad?'none':'#e2e3e2'}" ${cad?'stroke="#888"':''}`); text(-7.1,13,'রাস্তা',18,'fill="#555"',-90);
    out.push(`<g transform="translate(${X(-7.1)} ${Y(-4)})"><path d="M0 -20L8 12L0 6L-8 12Z" fill="#a8371f"/><text y="-28" text-anchor="middle" font-size="15" font-weight="800">N</text></g>`);
  }
  if (m.ramp&&!mini) { const [a,b,y1,y2,y3,y4]=m.ramp; out.push(`<polygon points="${[[a,y1],[b,y2],[0,y2],[0,y3],[b,y3],[a,y4]].map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="${cad?'none':'#dcdedb'}" stroke="#777"/>`); for(let x=b;x<-.1;x+=.4) line(x,y2,x,y3,'stroke="#999"'); text(-1.2,(y2+y3)/2,'র‍্যাম্প',12,'font-weight="600" fill="#1b1f20" paint-order="stroke" stroke="#fff" stroke-width="4"',-90); }
  [...m.rooms].sort((a,b)=>(a.k=='bed'?0:1)-(b.k=='bed'?0:1)).forEach(r => r.rects.forEach(q => rect(q,`fill="${cad?'#fff':FILL[r.k]}"`)));
  if (!cad && !mini) m.rooms.filter(r=>r.k=='bath').forEach(r=>{ const q=r.rects[0]; for(let x=q[0]+1;x<q[2];x++) line(x,q[1],x,q[3],'stroke="#fff" stroke-width=".8"'); for(let y=q[1]+1;y<q[3];y++) line(q[0],y,q[2],y,'stroke="#fff" stroke-width=".8"'); });
  const st = 'stroke="#777" stroke-width="1"';
  const sx=m.sx, sy=m.st+2.2; for (let i=0;i<=m.nt;i++) line(15.23+sx,m.fy+i*.831,22.42+sx,m.fy+i*.831,st);
  rect([18.7+sx,m.fy-.1,18.95+sx,10.6],'fill="#fff" stroke="#777"');
  if (!mini) { out.push(`<path d="M${X(20.7+sx)} ${Y(10.9)}V${Y(sy)}H${X(17+sx)}V${Y(9.6)}m-4 -7l4 7l4 -7" fill="none" stroke="#a8371f" stroke-width="1.4"/>`); text(21.5+sx,11,'UP',11,'fill="#a8371f" font-weight="600"'); }
  if (o.fur||mep&&S.mep.s) m.furn.filter(f=>o.fur||['wc','basin','counter'].includes(f[0])).forEach(f => {
    const a='fill="#fff" stroke="#8d8a82" stroke-width="1"', [t,x,y,c,d]=f;
    if (t=='bed') { rect([x,y,x+c,y+6.5],a+' rx="4"'); const py=d?y+.25:y+5.05; rect([x+.25,py,x+c/2-.12,py+1.15],a+' rx="4"'); rect([x+c/2+.12,py,x+c-.25,py+1.15],a+' rx="4"'); const by=d?y+1.9:y+4.6; line(x,by,x+c,by,'stroke="#8d8a82"'); }
    else if (t=='counter') { rect([x,y,c,d],a); const v=d-y>c-x; [0,1].forEach(i=>out.push(`<circle cx="${X(v?(x+c)/2:x+.9+i*1.05)}" cy="${Y(v?y+.9+i*1.05:(y+d)/2)}" r="7" fill="none" stroke="#a8371f" stroke-width="1.4"/>`)); rect(v?[x+.4,d-1.3,c-.4,d-.25]:[c-1.5,y+.45,c-.3,d-.45],'fill="#c4e1ec" stroke="#3b7d96" rx="3"'); }
    else if (t=='wc') { rect([x-.6,y-.95,x+.6,y-.45],a); out.push(`<ellipse cx="${X(x)}" cy="${Y(y+.2)}" rx="11" ry="14" fill="#fff" stroke="#3b7d96" stroke-width="1.2"/>`); }
    else if (t=='basin') rect([x-.55,y-.45,x+.55,y+.45],'fill="#fff" stroke="#3b7d96" rx="7"');
    else if (t=='moto') { rect([x+.55,y+.4,x+1.25,y+5.4],'fill="#5a6063" rx="7"'); line(x+.1,y+1.4,x+1.7,y+1.4,'stroke="#5a6063" stroke-width="3"'); }
    else { rect([x,y,c,d],a+' rx="4"'); if (t=='sofa') rect([x+.4,y+.4,c-.4,d-.4],a+' rx="4"'); }
  });
  m.rails.forEach(r => line(...r,`stroke="${cad?'#222':'#5e4f86'}" stroke-width="2.5" stroke-dasharray="${cad?'none':'5 2'}"`));
  m.walls.forEach(w => rect(w,`fill="${cad?'#222':'#3d4446'}"`));
  m.ops.forEach(q => {
    const r=q.r, h=r[2]-r[0]>r[3]-r[1];
    if (q.t=='win') { rect(r,'fill="#fff" stroke="#2a83a8" stroke-width="1.3"'); h?line(r[0],(r[1]+r[3])/2,r[2],(r[1]+r[3])/2,'stroke="#2a83a8"'):line((r[0]+r[2])/2,r[1],(r[0]+r[2])/2,r[3],'stroke="#2a83a8"'); }
    else { rect(h?[r[0],r[1]-.03,r[2],r[3]+.03]:[r[0]-.03,r[1],r[2]+.03,r[3]],'fill="#fff"'); }
    if (q.t=='gate') { line(.2,r[1],.2,r[3],'stroke="#a8371f" stroke-width="3" stroke-dasharray="6 3"'); if(!mini) text(1,(r[1]+r[3])/2,'গেট',12,'font-weight="600" fill="#a8371f" paint-order="stroke" stroke="#fff" stroke-width="3"',-90); }
    if (q.t=='door' && !mini) { const R=Math.hypot(q.p[0]-q.h[0],q.p[1]-q.h[1])*K, c=(q.e[0]-q.h[0])*(q.p[1]-q.h[1])-(q.e[1]-q.h[1])*(q.p[0]-q.h[0]);
      line(...q.h,...q.e,'stroke="#1b1f20" stroke-width="2.4"'); out.push(`<path d="M${X(q.e[0])} ${Y(q.e[1])}A${R} ${R} 0 0 ${c>0?1:0} ${X(q.p[0])} ${Y(q.p[1])}" fill="none" stroke="#1b1f20" stroke-width=".9"/>`); }
  });
  m.cols.forEach(c => rect(c,cad?'fill="#a8371f" stroke="#000"':'fill="#a8371f"'));
  if (mep) {
    out.push('<rect width="100%" height="100%" fill="#fff" opacity=".42"/>'); const pl=(q,a)=>out.push(`<polyline points="${q.map(z=>X(z[0])+','+Y(z[1])).join(' ')}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${a}/>`), put=l=>l.forEach(([t,x,y])=>out.push(sign(t,X(x),Y(y))));
    const busy=[], lab=(s,x,y,z,c)=>text(x,y,s,z,`fill="${c}" font-weight="600" paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"`);
    if (S.mep.s) { M.sa.box.forEach(([t,...b])=>rect(b,t=='tank'?`fill="#d5e7fa" fill-opacity=".85" stroke="${PC.cw}" stroke-width="1.8" stroke-dasharray="7 4"`:t=='septic'?`fill="#efe3d5" stroke="${PC.sp}" stroke-width="1.8" stroke-dasharray="7 4"`:`fill="#fff" stroke="#222" stroke-width="1.4"`));
      ['main','sp','wp','cw'].forEach(t=>M.sa.pipe.filter(q=>q[0]==t).forEach(q=>pl(q[1],`stroke="${PC[t]}" stroke-width="${PW[t]}"`))); put(M.sa.node); M.sa.node.forEach(q=>busy.push([q[1],q[2],.45]));
      M.sa.box.forEach(([t,a,b,c,d])=>{ const x=(a+c)/2, y=(b+d)/2; if(t=='tank') { lab('মাটির নিচে',x,y-.45,12,PC.cw); lab('পানির ট্যাংক',x,y+.45,12,PC.cw); } else if(t=='septic') { lab('সেপটিক',x,y-2.45,12,PC.sp); lab('ট্যাংক',x,y-1.55,12,PC.sp); out.push(`<path d="M${X(-6.4)} ${Y(21)}l7 -5v10z" fill="${PC.sp}"/>`); lab('ড্রেন / সোক পিট',-7,22,10,PC.sp); } }); }
    if (S.mep.e) { M.el.run.forEach(q=>pl(q,`stroke="${RED}" stroke-width="2"`));
      M.el.wire.forEach(([a,b,k])=>{ const dx=b[0]-a[0], dy=b[1]-a[1], f=.16; out.push(`<path d="M${X(a[0])} ${Y(a[1])}Q${X((a[0]+b[0])/2-dy*f)} ${Y((a[1]+b[1])/2+dx*f)} ${X(b[0])} ${Y(b[1])}" fill="none" stroke="${k?'#b35c00':RED}" stroke-width="${k?1:1.3}" ${k?'opacity=".75"':'stroke-dasharray="5 3"'}/>`); });
      put(M.el.sym); M.el.sym.forEach(q=>busy.push([q[1],q[2],q[0]=='fan'?.9:.42])); }
    // ঘরের নাম: চিহ্ন এড়িয়ে সবচেয়ে ফাঁকা জায়গায়
    m.rooms.forEach(r=>{ if(r.k=='stair') return; let c=[...r.rects[0]]; m.rooms.forEach(o=>{ const q=o.rects[0]; if(o!=r&&(q[2]-q[0])*(q[3]-q[1])<(c[2]-c[0])*(c[3]-c[1])&&Math.min(q[2],c[2])-Math.max(q[0],c[0])>.1&&Math.min(q[3],c[3])-Math.max(q[1],c[1])>.1) q[0]+q[2]<c[0]+c[2]?c[0]=q[2]:c[2]=q[0]; });
      const w=c[2]-c[0], h=c[3]-c[1], z=w<5||h<5?10.5:12.5, L=r.n.length*z*.46/K; let b;
      for (const v of [0,1]) { const hw=(v?.8:L)/2, hh=(v?L:.8)/2; for(let x=c[0]+hw+.1;x<=Math.max(c[2]-hw-.1,c[0]+hw+.1);x+=.2) for(let y=c[1]+hh+.1;y<=Math.max(c[3]-hh-.1,c[1]+hh+.1);y+=.2) {
        let s=v*.5+Math.hypot(x-(c[0]+c[2])/2,y-(c[1]+c[3])/2)*.04+(hw*2>w?(hw*2-w)*2:0)+(hh*2>h?(hh*2-h)*2:0); busy.forEach(q=>{ const ox=hw+q[2]-Math.abs(x-q[0]), oy=hh+q[2]-Math.abs(y-q[1]); if(ox>0&&oy>0) s+=1+Math.min(ox,oy); });
        if(S.mep.s) M.sa.pipe.forEach(P=>P[1].slice(1).forEach((e,i)=>{ const a=P[1][i]; if(Math.min(a[0],e[0])<x+hw&&Math.max(a[0],e[0])>x-hw&&Math.min(a[1],e[1])<y+hh&&Math.max(a[1],e[1])>y-hh) s+=.5; })); if(!b||s<b[0]) b=[s,x,y,v]; } }
      text(b[1],b[2],r.n,z,'font-weight="600" fill="#1b1f20" paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"',b[3]?-90:0); });
  }
  if (!mini&&!mep) {
    m.rooms.forEach(r => { if (r.k=='stair') return; const q=r.rects[0], w=q[2]-q[0], h=q[3]-q[1], [x,y]=r.at||[(q[0]+q[2])/2,(q[1]+q[3])/2], v=r.rot||w<3.2&&h>5;
      const lim=(r.at&&w>6?Math.min(w,6.2):v?h:w)*K-6, z=Math.min(14*big,Math.max(9,lim/(r.n.length*.52))), hl='paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" ';
      const main=r.k!='bal'&&r.k!='hall', size=ft(w)+' × '+ft(h);
      const words=r.n.includes(': ')?r.n.split(': '):(r.n.length*z*.5>lim?r.n.split(' + '):[r.n]);
      if (v) { text(x,y,r.n,12*Math.min(big,1.3),hl,-90); return; }
      const lines=[...words.map(s=>[s,z,'font-weight="600" fill="#1b1f20"'])];
      if (main) (w<4.8&&!r.at||w<5||w*K<ft(w).length*2.6*5.4*big?[ft(w)+' ×',ft(h)]:[size]).forEach(s=>lines.push([s,Math.min(11.5*big,w*K/6),'fill="#a8371f"'])); else if (r.k=='hall') lines.push([ft(h)+' চওড়া',11,'fill="#a8371f"']);
      lines.forEach((l,i)=>text(x,y+(i-(lines.length-1)/2)*.78*(big>1?1.35:1),l[0],l[1],hl+l[2])); });
    text(18.8+sx,m.st+1,'সিঁড়ি',13,'font-weight="600" paint-order="stroke" stroke="#fff" stroke-width="4"');
  }
  if (o.dim) {
    const G='stroke="#27637a" stroke-width="1"', D='fill="#27637a" paint-order="stroke" stroke="#fff" stroke-width="5"';
    const dh=(a,b,y)=>{ line(a,y,b,y,G); [a,b].forEach(q=>line(q-.18,y+.18,q+.18,y-.18,G)); text((a+b)/2,b-a<2.2?y-.45:y,ft(b-a),11.5,D); };
    const dv=(a,b,x)=>{ line(x,a,x,b,G); [a,b].forEach(q=>line(x-.18,q+.18,x+.18,q-.18,G)); text(b-a<2.2?x+.5:x,(a+b)/2,ft(b-a),11.5,D,-90); };
    m.rooms.filter(r=>r.dim=='s').forEach(r=>dh(r.rects[0][0],r.rects[0][2],28.6)); m.rooms.filter(r=>r.dim=='n').forEach(r=>dh(r.rects[0][0],r.rects[0][2],-6));
    const {L,R,top:t,bot:b}=m;
    dh(-5,L,29.7); dh(L,R,29.7); dh(R,41.58,29.7); dh(-5,41.58,30.8);
    (m.rows||[[m.ny,9.81],[10.23,14.08],[14.5,m.si]]).forEach(q=>dv(...q,42.6)); dv(-5.08,t,43.9); dv(t,b,43.9); dv(b,27.92,43.9); dv(-5.08,27.92,45.1);
  }
  const vb = mini?`${(-3.4+OX)*K} ${(-2.7+OY)*K} ${43.9*K} ${29.5*K}`:o.big?[-5.6+OX,(o.dim?-6.8:-5.6)+OY,o.dim?51.4:47.8,o.dim?38.4:34.2].map(q=>q*K).join(' '):`0 0 ${VW} ${VH}`;
  return `<svg viewBox="${vb}" role="img" aria-label="${p.name}: ${p.sub}" font-family="'Anek Bangla','Nirmala UI',sans-serif">${out.join('')}</svg>`;
}
function fit() { const e=$('paper').firstElementChild; if(!e) return; const b=$('paper').getBoundingClientRect(); if(!b.width) return; const {width:W,height:H}=e.viewBox.baseVal, s=Math.min(b.width/W,b.height/H)*S.zoom; e.style.width=W*s+'px'; e.style.height=H*s+'px'; e.style.marginTop=Math.max(0,(b.height-H*s)/2)+'px'; if(R0.on) tapeDraw(); }
const slim=()=>innerWidth<700;
// আঙুল বা মাউসের জায়গাটা স্থির রেখে বড়-ছোট
function zoomAt(f,x,y){ const e=$('paper'), b=e.getBoundingClientRect(), g=e.firstElementChild, r=g.getBoundingClientRect(), u=(x-r.left)/r.width, v=(y-r.top)/r.height; S.zoom=Math.min(6,Math.max(1,S.zoom*f)); fit(); const n=g.getBoundingClientRect(); e.scrollLeft+=n.left+u*n.width-x; e.scrollTop+=n.top+v*n.height-y; }

/* ---------- ৩ডি ---------- */
let G3 = null, loading = null;
const load3 = () => loading ||= new Promise((ok,no) => { const s=document.createElement('script'); s.src='three.js'; s.onload=ok; s.onerror=()=>{loading=null;no(Error('three.js লোড হয়নি'))}; document.body.append(s); });
function init3() {
  const c=$('gl'), r=new THREE.WebGLRenderer({canvas:c,antialias:true}); r.setPixelRatio(Math.min(2,devicePixelRatio)); r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFSoftShadowMap;
  const sc=new THREE.Scene(); sc.background=new THREE.Color(0xdbe7ec);
  const hemi=new THREE.HemisphereLight(0xffffff,0xb9b2a4,1.7); sc.add(hemi); const sun=new THREE.DirectionalLight(0xfff3df,2.3); sun.position.set(-45,80,55); sun.target.position.set(18,10,12); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); Object.assign(sun.shadow.camera,{left:-55,right:55,top:60,bottom:-50,near:1,far:220}); sun.shadow.bias=-.0006; sun.shadow.normalBias=.06; sc.add(sun,sun.target);
  const cam=new THREE.PerspectiveCamera(38,1,1,900), v={az:-.6,el:.9,d:80,t:new THREE.Vector3(18.5,0,12)};
  const draw=()=>{ const b=c.getBoundingClientRect(); if(!b.width) return; r.setSize(b.width,b.height,false); cam.aspect=b.width/b.height; cam.near=W0.on?.15:1; cam.fov=W0.on?(cam.aspect<1?82:66):38; if(C0.on&&C0.bill) cam.setViewOffset(b.width,b.height,innerWidth<900?0:-b.width*.085,innerWidth<900?b.height*.3:0,b.width,b.height); else cam.clearViewOffset(); cam.updateProjectionMatrix(); if(W0.on) { cam.position.set(W0.x,EYE,W0.z); cam.rotation.set(W0.pitch,W0.yaw,0,'YXZ'); return r.render(sc,cam); } const d=v.d*Math.min(2.6,Math.max(1,1.35/cam.aspect));
    cam.position.set(v.t.x+d*Math.cos(v.el)*Math.sin(v.az),v.t.y+d*Math.sin(v.el),v.t.z+d*Math.cos(v.el)*Math.cos(v.az)); cam.lookAt(v.t); r.render(sc,cam); };
  let q=0; const ask=()=>{ if(!q) q=requestAnimationFrame(()=>{q=0;draw()}) };
  const P=new Map(); let gap=0;
  const pan=(dx,dy)=>{ const k=v.d*.0014; v.t.x-=(dx*Math.cos(v.az)+dy*Math.sin(v.az))*k; v.t.z-=(-dx*Math.sin(v.az)+dy*Math.cos(v.az))*k; };
  c.addEventListener('pointerdown',e=>{ c.setPointerCapture(e.pointerId); P.set(e.pointerId,[e.clientX,e.clientY]); gap=0; });
  c.addEventListener('pointermove',e=>{ const o=P.get(e.pointerId); if(!o) return; const dx=e.clientX-o[0], dy=e.clientY-o[1]; P.set(e.pointerId,[e.clientX,e.clientY]); if(W0.on) { W0.yaw+=dx*.005; W0.pitch=Math.max(-1.1,Math.min(1.1,W0.pitch+dy*.004)); walkHud(); return ask(); }
    if (P.size==2) { const [a,b]=[...P.values()], g=Math.hypot(a[0]-b[0],a[1]-b[1]); if(gap) zoom(gap/g); gap=g; pan(dx/2,dy/2); }
    else if (e.buttons&2||e.shiftKey) pan(dx,dy); else { v.az-=dx*.007; v.el=Math.min(1.55,Math.max(.04,v.el+dy*.006)); } ask(); });
  const up=e=>{P.delete(e.pointerId);gap=0}; c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up); c.addEventListener('contextmenu',e=>e.preventDefault());
  const zoom=f=>{ if(W0.on) return; v.d=Math.min(190,Math.max(14,v.d*f)); ask(); }; c.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))},{passive:false});
  const box=new THREE.BoxGeometry(1,1,1), mats={}; 
  const mat=(col,op=1)=>mats[col+'_'+op]||=new THREE.MeshStandardMaterial({color:col,roughness:.85,transparent:op<1,opacity:op,depthWrite:op==1});
  // x1,z1,x2,z2 প্ল্যানের মাপ, y = উচ্চতা
  const B=(g,x1,z1,x2,z2,y1,y2,col,op=1)=>{ if(y2-y1<.005) return; const o=new THREE.Mesh(box,mat(col,op)); o.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2); o.scale.set(x2-x1,y2-y1,z2-z1); o.castShadow=op==1; o.receiveShadow=true; g.add(o); return o; };
  const label=(g,s,x,y,z,big)=>{ const k=document.createElement('canvas'), t=k.getContext('2d'), f='600 44px "Anek Bangla","Nirmala UI",sans-serif'; t.font=f; k.width=Math.ceil(t.measureText(s).width)+36; k.height=70; t.font=f; t.fillStyle='rgba(27,31,32,.86)'; t.beginPath(); t.roundRect(0,0,k.width,70,12); t.fill(); t.fillStyle='#fff'; t.textBaseline='middle'; t.fillText(s,18,38);
    const tx=new THREE.CanvasTexture(k); tx.colorSpace=THREE.SRGBColorSpace; const o=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false})); o.position.set(x,y,z); const sc1=big?26:S.view=='3d'&&(S.mep.e||S.mep.s)?80:46; o.scale.set(k.width/sc1,70/sc1,1); o.renderOrder=9; g.add(o); };
  // পাইপ ও তার: দুই বিন্দুর মাঝে গোল নল
  const cyl=new THREE.CylinderGeometry(1,1,1,12), ball=new THREE.SphereGeometry(1,14,10), Y=new THREE.Vector3(0,1,0), Q=new THREE.Quaternion(), pool=new Map();
  const add=(geo,col,m4)=>{ const k=(geo==cyl?'c':'b')+col; pool.get(k)?.l.push(m4)||pool.set(k,{geo,col,l:[m4]}); };
  const ballAt=(g,q,rad,col,sy=1)=>add(ball,col,new THREE.Matrix4().compose(new THREE.Vector3(...q),new THREE.Quaternion(),new THREE.Vector3(rad,rad*sy,rad)));
  const tube=(g,a,b,rad,col)=>{ const p=new THREE.Vector3(...a), d=new THREE.Vector3(...b).sub(p), n=d.length(); if(n<.02) return; p.addScaledVector(d,.5); Q.setFromUnitVectors(Y,d.normalize()); add(cyl,col,new THREE.Matrix4().compose(p,Q,new THREE.Vector3(rad,n,rad))); };
  const flush=g=>{ pool.forEach(({geo,col,l})=>{ const o=new THREE.InstancedMesh(geo,mat(col),l.length); l.forEach((m,i)=>o.setMatrixAt(i,m)); o.userData.keep=true; g.add(o); }); pool.clear(); };
  const run=(g,q,rad,col)=>q.forEach((z,i)=>{ if(i) tube(g,q[i-1],z,rad,col); if(i&&i<q.length-1) ballAt(g,z,rad,col); });
  G3={r,sc,cam,sun,hemi,v,ask,zoom,B,label,draw,run,ballAt,flush,root:null};
  new ResizeObserver(ask).observe(c);
}
function floor3(g, p, y0, o) { // o: h দেয়ালের উচ্চতা, th রং, up সিঁড়ি উপরে যাবে কি না, labels
  const {B,label}=G3, m=p.m, h=o.h, th=o.th, C={bed:0xd9b98c,kit:0xd99a7c,bath:0x9cc7d6,hall:0xd6d2c8,live:0xc2cb9c,bal:0xb9b1cc,park:0xaeb0ad,stair:0xcfcfcf};
  if (m.ground) B(g,-.2,-.6,38.7,25,y0-.5,y0,0xb8b5ad); else m.slab.forEach(r=>B(g,...r,y0-.5,y0,th?th.slab:0xe6e4de,th&&o.ghost?.3:1));
  [...m.rooms].sort((a,b)=>(a.k=='bed'?0:1)-(b.k=='bed'?0:1)).forEach(r=>{ if(r.k=='stair') return; r.rects.forEach(q=>B(g,...q,y0,y0+(r.k=='bath'||r.k=='kit'?.07:.04),C[r.k],th&&o.ghost?.35:1)); if(o.labels){const q=r.rects[0],[x,z]=r.at||[(q[0]+q[2])/2,(q[1]+q[3])/2]; label(g,r.n,x,y0+Math.min(h,5)+.6,z);} });
  if (m.ramp) for(let i=0;i<12;i++) B(g,m.ramp[0]*(1-i/12),m.ramp[3],m.ramp[0]*(1-(i+1)/12),m.ramp[4],y0-1,y0-.95+(i+1)*.075,0xb5b0a5);
  m.walls.forEach(w=>{ const H=w[2]-w[0]>w[3]-w[1], a=H?0:1, col=th&&w[4]?((w[0]<-.5||w[2]>39)?th.acc:th.wall):w[4]?0xe9e6df:0xf6f4ef, i=w[4]?0:.012;
    const seg=(s,e,y1,y2,c=col,op=o.ghost?(th?.1:.2):1,n=i)=>{ if(th&&o.ghost&&c==col) c=0xe4e9ea; y2=Math.min(y2,h); if(e-s<.01||y2<=y1) return; H?B(g,s,w[1]+n,e,w[3]-n,y0+y1,y0+y2,c,op):B(g,w[0]+n,s,w[2]-n,e,y0+y1,y0+y2,c,op); };
    let at=w[a]; m.ops.filter(q=>{const r=q.r; return (r[2]-r[0]>r[3]-r[1])==H && Math.abs(r[1-a]-w[1-a])<.03 && r[a]>=w[a]-.02 && r[a+2]<=w[a+2]+.02}).sort((x,y)=>x.r[a]-y.r[a]).forEach(q=>{ const s=q.r[a], e=q.r[a+2]; seg(at,s,0,h);
      if (q.t=='win') { const sill=q.hi?5:3; seg(s,e,0,sill); seg(s,e,7,h); seg(s,e,sill,7,0x86b9cc,.45,.17); const f=th?th.rc:0x4a5254; seg(s,s+.12,sill,7,f,1,.08); seg(e-.12,e,sill,7,f,1,.08); seg((s+e)/2-.05,(s+e)/2+.05,sill,7,f,1,.12); if(th) seg(s-.2,e+.2,7,7.25,th.slab,1,-.5); }
      else { seg(s,e,q.t=='gate'?8:7,h); if(q.t=='gate') for(let k=s;k<e;k+=.7) seg(k,k+.12,0,7.6,th?th.rc:0x4a5254,1,.15); }
      at=e; }); seg(at,w[a+2],0,h); });
  m.ops.filter(q=>q.t=='door').forEach(q=>{ const [x1,z1]=q.h,[x2,z2]=q.e, n=.06; B(g,Math.min(x1,x2)-n,Math.min(z1,z2)-n,Math.max(x1,x2)+n,Math.max(z1,z2)+n,y0+.1,y0+Math.min(6.9,h),0x8a5a34,th&&o.ghost?.25:1); });
  m.cols.forEach(c=>B(g,c[0]-.02,c[1]-.02,c[2]+.02,c[3]+.02,y0,y0+h+.02,th?th.slab:0xa8371f));
  m.rails.forEach(r=>{ const H=r[0]!=r[2], n=.07, bar=(s,e,y1,y2,c,op=1)=>H?B(g,s,r[1]-n,e,r[1]+n,y0+y1,y0+y2,c,op):B(g,r[0]-n,s,r[0]+n,e,y0+y1,y0+y2,c,op), a=H?r[0]:r[1], b=H?r[2]:r[3], t=th||{rail:'glass',rc:0x8fc4cf};
    if (t.rail=='solid') bar(a,b,0,3.2,t.rc); else if (t.rail=='glass') { bar(a,b,.2,3.1,t.rc,.45); bar(a,b,3.1,3.3,0x555d60); } else { [.3,1.7,3.1].forEach(y=>bar(a,b,y,y+.16,t.rc)); for(let k=a;k<b;k+=.75) bar(k,k+.1,.3,3.1,t.rc); } });
  m.furn.filter(f=>!(th&&o.ghost)||['wc','basin','counter'].includes(f[0])).forEach(([t,x,y,c,d])=>{ const b=(x1,z1,x2,z2,y1,y2,k)=>B(g,x1,z1,x2,z2,y0+y1,y0+y2,k);
    if (t=='bed') { b(x,y,x+c,y+6.5,.1,1,0x7a5232); b(x+.1,y+.1,x+c-.1,y+6.4,1,1.6,0xf5f3ee); const py=d?y+.3:y+5; b(x+.3,py,x+c/2-.1,py+1.2,1.6,1.9,0xffffff); b(x+c/2+.1,py,x+c-.3,py+1.2,1.6,1.9,0xffffff); b(x+.05,d?y+2:y+.1,x+c-.05,d?y+6.45:y+4.5,1.6,1.72,0x3f7f8c); b(x,d?y-.02:y+6.35,x+c,d?y+.15:y+6.52,0,3,0x7a5232); }
    else if (t=='counter') { b(x,y,c,d,0,2.6,0xeae6dd); b(x,y,c,d,2.6,2.8,0x3c4143); const v=d-y>c-x; v?b(x+.5,y+.5,c-.4,y+2.5,2.8,2.95,0x9aa1a3):b(x+.5,y+.5,x+2.5,d-.4,2.8,2.95,0x9aa1a3); }
    else if (t=='wc') { b(x-.6,y-.95,x+.6,y-.35,0,2.4,0xffffff); b(x-.5,y-.4,x+.5,y+.9,0,1.3,0xffffff); }
    else if (t=='basin') { b(x-.15,y-.15,x+.15,y+.15,0,2.4,0xffffff); b(x-.55,y-.45,x+.55,y+.45,2.4,2.8,0xffffff); }
    else if (t=='sofa') { const v=d-y>c-x; b(x,y,c,d,.2,1.4,0xb8653f); v?b(x,y,x+.6,d,1.4,2.6,0xa5552f):b(x,d-.6,c,d,1.4,2.6,0xa5552f); }
    else if (t=='table') { b(x,y,c,d,2.2,2.4,0x8a5a34); b((x+c)/2-.4,(y+d)/2-.4,(x+c)/2+.4,(y+d)/2+.4,0,2.2,0x6d4526); }
    else if (t=='ward') b(x,y,c,d,0,Math.min(6.5,h),0x8a5a34);
    else if (t=='moto') { b(x+.7,y+.2,x+1.1,y+1.9,0,1.8,0x26292a); b(x+.7,y+3.7,x+1.1,y+5.4,0,1.8,0x26292a); b(x+.5,y+1.6,x+1.3,y+4.4,1.2,2.6,0xa8371f); b(x,y+1.4,x+1.8,y+1.6,2.9,3.1,0x26292a); } });
  const n=o.up?m.nt:4, sx=m.sx, rs=5/(m.nt+1); for(let i=0;i<n;i++) B(g,18.95+sx,9.67-i*.831,22.42+sx,10.5-i*.831,y0+(o.up?Math.max(0,i*rs-.4):0),y0+(i+1)*rs,0xc9c5bb);
  if (o.up) { B(g,15.23+sx,m.st,22.42+sx,m.fy,y0+4.5,y0+5,0xc9c5bb); for(let i=0;i<m.nt;i++) B(g,15.23+sx,m.fy+i*.831,18.7+sx,m.fy+(i+1)*.831,y0+4.6+i*rs,y0+5+(i+1)*rs,0xc9c5bb); }
}
/* ৩ডি-তে ইলেকট্রিক্যাল ও স্যানিটারি। উচ্চতা ফুটে, মেঝে = 0 */
function mep3(g, p, y0=0, all=false) {
  const {ballAt:bl,run:rn,B:Bx,label}=G3, up=z=>[z[0],z[1]+y0,z[2]], run=(g,q,r,c)=>rn(g,q.map(up),all&&r<.08?r*2:r,c), ballAt=(g,q,...a)=>bl(g,up(q),...a), B=(g,a,b,c,d,y1,y2,...r)=>Bx(g,a,b,c,d,y1+y0,y2+y0,...r), M=MEP(p), at=(q,y)=>[q[0],y,q[1]], hex=c=>parseInt(c.slice(1),16), box=(q,w,y1,y2,c,op)=>B(g,q[0]-w,q[1]-w,q[0]+w,q[1]+w,y1,y2,c,op);
  if (S.mep.e) { const red=hex(RED), top=9, low=8.75, org=hex(EC.sock), type=new Map(M.el.sym.map(q=>[q[1]+','+q[2],q[0]])), wet=q=>p.m.rooms.some(r=>r.k=='kit'&&r.rects.some(x=>q[0]>x[0]&&q[0]<x[2]&&q[1]>x[1]&&q[1]<x[3]));
    const H={sb:4.2,db:5.2,mdb:5.2,meter:5.2,pump:4.2,bell:4.5,ac:7.6,gey:6.6,ex:7.6,light:8.75,fan:8.3}, hy=(t,q)=>H[t]||(wet(q)?3.9:1.4);
    M.el.run.forEach(q=>run(g,q.map(z=>at(z,top)),.07,red));
    M.el.wire.forEach(([a,b,k])=>{ const y=k?low-.2:low, h=hy(type.get(b[0]+','+b[1]),b); run(g,[at(a,y),[b[0],y,a[1]],at(b,y),at(b,Math.min(y,h))],k?.03:.04,k?org:red); });
    M.el.sym.forEach(([t,...q])=>{ const y=hy(t,q), c=hex(EC[t]||RED);
      if (t=='light') { ballAt(g,at(q,y-.1),.36,0xffd23c,.6); run(g,[at(q,y),at(q,top)],.05,red); }
      else if (t=='fan') { run(g,[at(q,y),at(q,top)],.06,red); ballAt(g,at(q,y),.32,red,.6); [0,1,2].forEach(i=>{ const a=i*2.094+.4, d=[Math.cos(a),Math.sin(a)]; const o=B(g,q[0]-.95,q[1]-.2,q[0]+.95,q[1]+.2,y-.04,y+.04,0xe58f84); o.position.x+=d[0]*1.2; o.position.z+=d[1]*1.2; o.rotation.y=-a; }); }
      else if (t=='sb'||t=='db'||t=='mdb') { const w=t=='sb'?.2:.42; box(q,w,y-w,y+w,red); run(g,[at(q,y),at(q,top)],.07,red); }
      else if (t=='ex') { box(q,.42,y-.42,y+.42,c); box(q,.44,y-.15,y+.15,0xffffff); }
      else if (t=='ac') B(g,q[0]-.7,q[1]-.24,q[0]+.7,q[1]+.24,y-.35,y+.35,c); else if (t=='gey') run(g,[at(q,y-.7),at(q,y+.7)],.38,c); else box(q,t=='meter'?.35:.17,y-.2,y+.2,c); });
    if (!all) M.el.sym.filter(q=>q[0]=='db'||q[0]=='mdb').forEach(q=>label(g,q[0]=='db'?'DB':'MDB',q[1],6.6,q[2])); }
  if (S.mep.s) { const C=k=>hex(PC[k]), Y={sp:.32,wp:.24,main:.1,cw:2.5}, W={sp:.17,wp:.12,main:.2,cw:.06}, hi=9.5, G=p.lvl=='g', z0=G?-.6:-1.2;
    M.sa.pipe.forEach(([t,q])=>run(g,q.map(z=>at(z,Y[t])),W[t],C(t)));
    M.sa.node.forEach(([t,...q])=>{ if(t=='sp'||t=='wp') run(g,[at(q,z0),at(q,hi)],W[t]*1.3,C(t)); else if(t=='cw') run(g,[at(q,G?2.5:z0),at(q,hi)],.09,C('cw')); else if(t=='rise') run(g,[at(q,G?.1:z0),at(q,hi)],.12,0x5aa5ee);
      else if(t=='ft') box(q,.28,.05,.16,C('wp')); else if(t=='sink') run(g,[at(q,Y.wp),at(q,2.7)],W.wp,C('wp')); else if(t=='sh') { run(g,[at(q,2.5),at(q,6.8)],.06,C('cw')); ballAt(g,at(q,6.8),.3,C('cw'),.4); } else if(t=='ic') box(q,.62,-.6,.34,0xb58a5e); });
    p.m.furn.filter(f=>f[0]=='basin').forEach(f=>run(g,[[f[1],Y.wp,f[2]],[f[1],2.3,f[2]]],.1,C('wp')));
    M.sa.box.forEach(([t,a,b,c,d])=>{ if(t=='duct') return B(g,a,b,c,d,0,hi,0x333333,.25); const k=t=='tank'; B(g,a,b,c,d,-.6,k?.3:.2,k?C('cw'):0x9a6b3c,k?.6:1); label(g,k?'মাটির নিচে পানির ট্যাংক':'সেপটিক ট্যাংক',(a+c)/2,all?-3:1.6,(b+d)/2,all); }); }
}
/* পুরো বিল্ডিং: তলাগুলোর মাঝের সংযোগ, নিচে ড্রেন আর উপরে ছাদের ট্যাংক */
function risers(g, last, roof, tx) {
  const {run,ballAt}=G3, hex=c=>parseInt(c.slice(1),16), G=byId[S.fl[0]], g0=MEP(G), near=q=>{ let b; g0.sa.pipe.filter(z=>z[0]=='main').forEach(([,l])=>l.slice(1).forEach((e,i)=>{ const a=l[i], x=Math.max(Math.min(a[0],e[0]),Math.min(Math.max(a[0],e[0]),q[0])), y=Math.max(Math.min(a[1],e[1]),Math.min(Math.max(a[1],e[1]),q[1])), d=Math.hypot(x-q[0],y-q[1]); if(!b||d<b[0]) b=[d,x,y]; })); return b; };
  if (S.mep.e) { const c=hex(RED), m=g0.el.sym.find(q=>q[0]=='mdb'); let top=5; for(let i=1;i<=last;i++) MEP(byId[S.fl[i]]).el.sym.filter(q=>q[0]=='db').forEach(d=>{ top=i*10+9.2; run(g,[[m[1],top,m[2]],[d[1],top,m[2]],[d[1],top,d[2]],[d[1],i*10+5.2,d[2]]],.12,c); }); run(g,[[m[1],5,m[2]],[m[1],top,m[2]]],.16,c); }
  if (!S.mep.s) return; const W={sp:.22,wp:.16};
  // প্রতিটি আলাদা খাড়া পাইপ সবচেয়ে নিচের তলা থেকে একবারই নামে
  const seen=[], north=[.1,.6,1.1], south=[14.3,14.8,15.3,15.8,16.3,16.8,21.9,22.4,22.9,23.4,23.9,24.4]; for(let i=1;i<=last;i++) MEP(byId[S.fl[i]]).sa.node.forEach(([t,x,z])=>{ if(!W[t]&&t!='cw') return; if(seen.some(s=>s[0]==t&&Math.hypot(s[1]-x,s[2]-z)<.1)) return; seen.push([t,x,z,i]); if(t=='cw') return;
    const y=i*10-1.2, c=hex(PC[t]), inside=x>0&&x<38.6&&z>0&&z<24.9, s=g0.sa.box.find(b=>b[0]=='septic'); let q=[x,z];
    if (inside) { run(g,[[x,y,z],[x,9,z],[x,9,27],[x,.1,27]],W[t],c); q=[x,27]; }
    // পশ্চিমে (রাস্তার দিকে): মূল দরজা, গেট ও জানালা এড়িয়ে নিচতলার দেয়াল ঘেঁষে নামে
    else if (x<-1) { const w=(z<8&&north.length?north:south).shift()??z; run(g,[[x,y,z],[x,9,z],[-.4,9,z],[-.4,9,w],[-.4,.1,w]],W[t],c); q=[-.4,w]; }
    else run(g,[[x,y,z],[x,.1,z]],W[t],c);
    if (!(q[0]>s[1]&&q[0]<s[3]&&q[1]>s[2]&&q[1]<s[4])) { const n=near(q); run(g,[[q[0],.1,q[1]],[n[1],.1,q[1]],[n[1],.1,n[2]]],W[t],c); } });
  // এক তলার পাইপ উপরের তলায় না থাকলেও ছাদ পর্যন্ত ওঠে
  const cw=[...g0.sa.node.filter(q=>q[0]=='cw').map(q=>[...q,0]),...seen.filter(s=>s[0]=='cw')], blue=hex(PC.cw), T=last*10+9.5;
  cw.forEach(([,x,z,i])=>run(g,[[x,i*10+9.5,z],[x,roof?53.3:T,z],...(roof?[[x,53.3,14.5],[tx,53.3,14.5],[tx,53.3,5]]:[])],.09,blue)); seen.filter(s=>W[s[0]]).forEach(([t,x,z,i])=>run(g,[[x,i*10+9.5,z],[x,roof&&t=='sp'?54.5:T,z]],W[t],hex(PC[t])));
  if (roof) { const r=g0.sa.node.find(q=>q[0]=='rise'); run(g,[[r[1],49,r[2]],[r[1],56,r[2]],[tx,56,r[2]],[tx,56,4.5],[tx,55,4.5]],.12,0x5aa5ee); }
}
function site(g, op=1, ramp) { const {B,sc}=G3;
  B(g,-80,-60,120,85,-1.6,-1,0xa9b58f); B(g,-19,-60,-5,85,-1,-.8,0x74797b); for(let z=-56;z<84;z+=9) B(g,-12.2,z,-11.8,z+4,-.8,-.77,0xf0ede4);
  B(g,-5,-2,41.6,27.9,-1,-.5,0xcbc7bc); B(g,-5,27.7,41.6,28.1,-1,4,0xd8cfc0,op); B(g,41.4,-5,41.8,28.1,-1,4,0xd8cfc0,op);
  const n=B(g,-23.34,-.2,23.34,.2,-1,4,0xd8cfc0,op); n.position.set(18.29,1.5,-3.58); n.rotation.y=Math.atan2(3,46.58); 
  if (!ramp) B(g,-3.6,10.3,0,14,-1,-.25,0xb5b0a5);
  [[-1,38],[24,40],[50,34],[52,-6],[14,-16],[34,-18]].forEach(([x,z],i)=>{ B(g,x-.4,z-.4,x+.4,z+.4,-1,8,0x6d4f35); const t=new THREE.Mesh(new THREE.IcosahedronGeometry(4+i%3,1),new THREE.MeshStandardMaterial({color:0x5e8748,roughness:1,flatShading:true})); t.position.set(x,11+i%3,z); t.castShadow=true; g.add(t); }); }
function wipe(o) { o.traverse(k=>{ if(k.userData.keep) return k.dispose(); if(k.isSprite){k.material.map.dispose();k.material.dispose();} else if(k.isMesh&&k.geometry.type!='BoxGeometry'){k.geometry.dispose();k.material.dispose();} }); }
// ছাদ, প্যারাপেট, সিঁড়িঘর ও ট্যাংক। উচ্চতা ৫ তলা ধরে, কম তলা হলে গ্রুপ নামিয়ে বসে
function roof3(g,tm,th,op,wall=th.wall) { const dx=tm.sx, nt=tm.st-.42;
      tm.slab.filter(r=>r[0]>-3||r[2]>0).forEach(r=>G3.B(g,...r,49.5,50,th.slab,op)); tm.par.forEach(r=>G3.B(g,...r,50,53,wall,op));
      const s=(a,b,c,d,y=50)=>G3.B(g,a+dx,b,c+dx,d,y,58.5,wall,op); s(14.8,nt,15.23,13); s(22.42,nt,22.85,13); s(14.8,nt,22.85,nt+.42); s(14.8,12.6,17,13); s(20,12.6,22.85,13); s(17,12.6,20,13,57); G3.B(g,14.2+dx,nt-.5,23.4+dx,13.8,58.5,59,th.slab,op);
      const t=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,5,28),new THREE.MeshStandardMaterial({color:0x2c3335,roughness:.7})); t.position.set(dx>5?22:30,53,4.5); t.castShadow=true; g.add(t); [[4,20],[8,20],[12,20]].forEach(([x,z])=>G3.B(g,x,z,x+2.6,z+2.6,50,51.4,0x5e8748)); }
function build3(cam) {
  if (G3.root) { G3.sc.remove(G3.root); wipe(G3.root); } const g=G3.root=new THREE.Group(), v=G3.v; sunLight();
  if (S.view=='3d'&&W0.on) { const p=byId[S.id], q=new THREE.Group(); q.position.y=p.lvl=='g'?0:-10; g.add(q); site(q,1,p.m.ramp); floor3(g,p,0,{h:9.5,up:true}); slabOver(p).concat(p.m.slab).forEach(r=>G3.B(g,...r,9.5,10,0xf7f5ef)); G3.sc.add(g); walkStart(); return G3.ask(); }
  if (S.view=='3d') { floor3(g,byId[S.id],0,{h:S.full?9.5:4,labels:true,ghost:S.full&&(S.mep.e||S.mep.s)}); mep3(g,byId[S.id]); if(S.sun.on) shades(g,byId[S.id]); G3.B(g,-80,-60,120,85,-1.2,-.6,0xe6e9e6); if(cam) Object.assign(v,{az:-.45,el:S.sun.on?1.2:.98,d:S.sun.on?76:66}), v.t.set(18.5,0,12); if(cam&&S.sun.on) { const k=slim()?[0,17]:[-8,2]; v.t.x+=Math.cos(v.az)*k[0]+Math.sin(v.az)*k[1]; v.t.z+=-Math.sin(v.az)*k[0]+Math.cos(v.az)*k[1]; } }
  else { const th=THEMES[S.theme], X=S.mep.e||S.mep.s, op=X?.25:1; site(g,op,byId[S.fl[0]].m.ramp); const wall=X?0xe4e9ea:th.wall; for(let i=0;i<5&&i<=S.top;i++) floor3(g,byId[S.fl[i]],i*10,{h:9.5,th,ghost:X,up:i<S.top||i==4&&S.top>4}), X&&mep3(g,byId[S.fl[i]],i*10,true);
    if (S.top>4) roof3(g,byId[S.fl[4]].m,th,op,wall);
    if (X) risers(g,Math.min(4,S.top),S.top>4,byId[S.fl[4]].m.sx>5?22:30);
    if(cam) Object.assign(v,{az:-.95,el:.3,d:128}), v.t.set(17,24,12); }
  G3.flush(g); G3.sc.add(g); G3.ask(); }

/* ---------- পেজ ---------- */
const btn=(id,t,on)=>`<button type="button" data-k="${id}" ${on==null?'':`aria-pressed="${on}"`}>${t}</button>`;
/* পছন্দের স্টার: এই ব্রাউজারের localStorage-এ থাকে */
const FAV='floorplan-stars';
const readFav=()=>{ try { const v=JSON.parse(localStorage.getItem(FAV)); return new Set(Array.isArray(v)?v:[]); } catch { return new Set(); } };
let fav=readFav();
const favs=()=>PLANS.filter(p=>fav.has(p.key)).length;
const starLabel=p=>p.name+(fav.has(p.key)?': পছন্দ থেকে বাদ দিন':': পছন্দে রাখুন');
const cats=()=>{ $('cats').innerHTML=CATS.map(([k,t])=>btn(k,k=='fav'?`★ ${t}${favs()?' ('+bn(favs())+')':''}`:t,S.cat==k)).join(''); };
function star(id){ const p=byId[id], now=readFav(); let ok=true; if(now.has(p.key)) now.delete(p.key); else now.add(p.key);
  try { localStorage.setItem(FAV,JSON.stringify([...now])); } catch { ok=false; } fav=now; $('saved').textContent=ok?'':'এই ব্রাউজারে সেভ করা গেল না, পেজ বন্ধ করলে স্টার মুছে যাবে।';
  if (S.cat=='fav') { list(); ($('list').querySelector('.star')||$('cats').querySelector('[data-k=fav]')).focus(); } else { cats(); const b=$('list').querySelector(`[data-star="${id}"]`); b.setAttribute('aria-pressed',fav.has(p.key)); b.setAttribute('aria-label',starLabel(p)); b.title=starLabel(p); } }
const shown=()=>PLANS.filter(p=>S.cat=='all'||(S.cat=='fav'?fav.has(p.key):p.lvl==S.cat));
const count=(p,k)=>p.m.rooms.filter(r=>r.k==k).length;
function list(){ cats(); $('list').innerHTML=shown().map(p=>`<div class="item"><button type="button" class="card" data-k="${p.id}" aria-pressed="${p.id==S.id&&!C0.on&&!V0.on}">${svg(p,'mini')}<div><b>${p.name}</b><span>${p.sub}</span></div></button><button type="button" class="star" data-star="${p.id}" aria-pressed="${fav.has(p.key)}" aria-label="${starLabel(p)}" title="${starLabel(p)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg></button></div>`).join('')||'<p class="mut">এখনও কিছু পছন্দ করা হয়নি। প্ল্যানের নামের পাশে স্টারে চাপুন।</p>'; }
const SUNBOX=()=>`<label><input type="checkbox" id="sunOn" ${S.sun.on?'checked':''}>রোদ-ছায়া</label>`;
function tools(){ const v=S.view, t=$('tools'); 
  if (v=='draw'||v=='2d') t.innerHTML=`<label><input type="checkbox" id="dim" ${S[v].dim?'checked':''}>মাপ</label><label><input type="checkbox" id="fur" ${S[v].fur?'checked':''}>আসবাব</label><label><input type="checkbox" id="mepE" ${S.mep.e?'checked':''}>ইলেকট্রিক্যাল</label><label><input type="checkbox" id="mepS" ${S.mep.s?'checked':''}>স্যানিটারি</label>`+btn('out','ছোট করুন')+btn('in','বড় করুন')+btn('fit','পুরোটা')+btn('tape','ফিতা দিয়ে মাপুন',R0.on)+(R0.on?btn('wipe','মাপ মুছুন'):'');
  else if (v=='3d'&&W0.on) t.innerHTML='<span class="mut">ঘরের ভিতরে আছেন। বের হতে "হাঁটা শেষ" চাপুন।</span>';
  else if (v=='3d') t.innerHTML=btn('walk','ভিতরে হাঁটুন')+SUNBOX()+`<label><input type="checkbox" id="mepE" ${S.mep.e?'checked':''}>ইলেকট্রিক্যাল</label><label><input type="checkbox" id="mepS" ${S.mep.s?'checked':''}>স্যানিটারি</label>`+btn('full','পুরো উঁচু দেয়াল',S.full)+btn('top','উপর থেকে')+btn('cor','কোণ থেকে')+btn('in','কাছে')+btn('out','দূরে');
  else t.innerHTML=SUNBOX()+`<label><input type="checkbox" id="mepE" ${S.mep.e?'checked':''}>ইলেকট্রিক্যাল</label><label><input type="checkbox" id="mepS" ${S.mep.s?'checked':''}>স্যানিটারি</label><label>রং <select id="theme">${Object.entries(THEMES).map(([k,x])=>`<option value="${k}" ${k==S.theme?'selected':''}>${x.n}</option>`).join('')}</select></label><label>দেখান <select id="topf">${['শুধু নিচতলা','১ম তলা পর্যন্ত','২য় তলা পর্যন্ত','৩য় তলা পর্যন্ত','৪র্থ তলা পর্যন্ত','ছাদসহ পুরোটা'].map((x,i)=>`<option value="${i}" ${i==S.top?'selected':''}>${x}</option>`).join('')}</select></label>`+
    '<div class="floors">'+S.fl.map((f,i)=>`<label>${['নিচতলা','১ম','২য়','৩য়','৪র্থ'][i]} <select data-fl="${i}" id="fl${i}">${PLANS.filter(p=>p.lvl==(i?'u':'g')&&(!i||p.st==byId[S.fl[0]].st)).map(p=>`<option value="${p.id}" ${p.id==f?'selected':''}>${p.name.replace(/ভার্সন |নিচতলা /,'')}</option>`).join('')}</select></label>`).join('')+'</div>'+btn('road','রাস্তা থেকে')+btn('cor','কোণ থেকে'); }
// ইলেকট্রিক্যাল ও স্যানিটারির মালামাল ও খরচ, প্রতিটি প্ল্যানের নিচে
function mepInfo(p,part,only){ const all=!only&&S.view=='all', ps=all?S.fl.map(f=>byId[f]):[p], n=t=>ps.reduce((s,q)=>s+MEP(q).n(t),0), g=all||p.lvl=='g', where=all?'পাঁচ তলা মিলিয়ে':'এই তলায়', items=COST.merge(ps.map(q=>COST.floor(q).items)), U=l=>'<ul>'+l.filter(Boolean).map(x=>`<li>${x}</li>`).join('')+'</ul></div>';
  const T=(h,k)=>{ const l=items.filter(x=>x.g==k); return `<div class="narrow"><h3>${h}, ${where}</h3><table><thead><tr><th>জিনিস</th><th>পরিমাণ</th><th>খরচ, টাকা</th></tr></thead><tbody>${l.map(({id,q})=>`<tr><td>${COST.RATES[id].n}</td><td>${num(q)} ${COST.RATES[id].u}</td><td>${num(q*rate(id))}</td></tr>`).join('')}<tr class="on"><td colspan="2">মোট, আনুমানিক</td><td>${num(COST.price(RT(),l)[k])}</td></tr></tbody></table>`; };
  const up=Object.entries({sp:'পায়খানা (4")',wp:'ময়লা পানি (3")',cw:'ছাদের ট্যাংকের পানি'}).filter(([t])=>n(t)).map(([t,s])=>s+' '+num(n(t))+'টি').join(', '), db=n('db');
  return part=='el'?T('ইলেকট্রিক্যাল','el')+U(['তারের দৈর্ঘ্য নকশার লাইন মেপে আনুমানিক। তারের সাইজ, ব্রেকার ও মোট লোড ইঞ্জিনিয়ার হিসাব করে দেবেন।','বাথ ও কিচেনের লাইনে আর্থিং ও আর্থ লিকেজ ব্রেকার (RCCB) লাগবে।',db&&!all&&p.fam>1&&`${num(p.fam)} ভাড়াটিয়ার জন্য ${num(db)}টি আলাদা বোর্ড (DB) ধরা। প্রত্যেকের মিটার নিচতলায় বসবে।`,'এসি ও গিজার মেশিনের দাম ধরা নেই, শুধু লাইন।']):
    T('স্যানিটারি','sa')+U([up&&`খাড়া পাইপ: ${up}।`,...(g?['সেপটিক ট্যাংক, মাটির নিচের পানির ট্যাংক ও পাম্প এই হিসাবে নেই। "আনুমানিক খরচ" পাতায় "মাটির নিচের কাজ"-এ আছে।','সেপটিক ট্যাংকের জায়গা দেখানো হয়েছে, মাপ চূড়ান্ত নয়। কতজন থাকবে তা ধরে ইঞ্জিনিয়ার মাপ দেবেন, এই জায়গা কম পড়তে পারে।','পানির ট্যাংক সিঁড়ির নিচে, সেপটিক ট্যাংক থেকে দূরে রাখা। দুটিই কলামের ফাউন্ডেশনের সাথে মিলিয়ে দেখতে হবে।','উপরের তলার খাড়া পাইপ বাইরের বাদামি লাইনে এসে মিশবে।']:['চার তলায় একই ভার্সন রাখলে খাড়া পাইপগুলো সোজা নামে।','পায়খানার পাইপের মাথা ছাদের উপরে তুলে ভেন্ট রাখতে হবে।'])]); }
const tabBar=(id,l,cur)=>`<div class="tabs" id="${id}" role="tablist">${l.map(([k,t])=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${k==cur}">${t}</button>`).join('')}</div>`;
const roomTable=p=>{ const area=r=>Math.round(r.rects.reduce((s,q)=>s+(q[2]-q[0])*(q[3]-q[1]),0));
  const rows=p.m.rooms.filter(r=>!['stair','hall'].includes(r.k)).map(r=>{ const q=r.rects[0]; return `<tr><td>${r.n}${r.duct?' (ডাক্ট লাগবে)':''}</td><td>${ft(q[2]-q[0])} × ${ft(q[3]-q[1])}</td><td>${bn(area(r))}</td></tr>`; }).join('');
  return `<table><thead><tr><th>ঘর</th><th>ভিতরের মাপ</th><th>বর্গফুট</th></tr></thead><tbody>${rows}</tbody></table>`; };
function info(){ const p=byId[S.id];
  const T=[['about','সুবিধা ও অসুবিধা'],['rooms','ঘরের মাপ'],['el','ইলেকট্রিক্যাল'],['sa','স্যানিটারি']], body={about:()=>`<div class="two"><div><h3>সুবিধা</h3><ul class="good">${p.good.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h3>অসুবিধা</h3><ul class="bad">${p.bad.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`,rooms:()=>`<div class="narrow">${roomTable(p)}</div>`,el:()=>mepInfo(p,'el'),sa:()=>mepInfo(p,'sa')};
  $('info').innerHTML=`<h2>${p.name}</h2>${tabBar('iTabs',T,S.tab)}<div role="tabpanel">${body[S.tab]()}</div>`;
  $('cmp').innerHTML='<thead><tr><th>ভার্সন</th><th>শোবার রুম</th><th>বাথ</th><th>কিচেন</th><th>আলাদা ভাড়া</th><th>৪ তলায় মোট</th></tr></thead><tbody>'+PLANS.filter(p=>p.lvl=='u').map(p=>`<tr class="${p.id==S.id?'on':''}"><td>${p.name}</td><td>${bn(count(p,'bed'))}</td><td>${bn(count(p,'bath'))}</td><td>${bn(count(p,'kit'))}</td><td>${bn(p.fam)}</td><td>${bn(p.fam*4)}</td></tr>`).join('')+'</tbody>'; }
async function ready3(){
  if (!G3) { $('msg').textContent='৩ডি মডেল লোড হচ্ছে…'; try { await load3(); await Promise.race([document.fonts.load('600 44px "Anek Bangla"','স্টুডিও ১ A').catch(()=>{}), new Promise(r=>setTimeout(r,2500))]); if(!G3) init3(); } catch(e) { $('msg').textContent='এই ব্রাউজারে ৩ডি চালু করা গেল না। Chrome বা Edge দিয়ে খুলে দেখুন। ('+e.message+')'; return false; } }
  return true; }
async function stage(cam=true){ const three=S.view=='3d'||S.view=='all', p=byId[S.id]; $('paper').hidden=three; $('gl').hidden=!three;
  $('ttl').textContent=S.view=='all'?'পুরো বিল্ডিং':p.name; $('sub').textContent=S.view=='all'?'নিচতলা + ৪ তলা। প্রতি তলার ভার্সন আলাদা করে বাছা যায়।':p.sub;
  if (!three) { $('msg').textContent=''; $('paper').innerHTML=svg(p,S.view,{...S[S.view],big:slim()?1.55:0}); fit(); tapeSay(); return; }
  if (!await ready3()||C0.on||V0.on) return;
  if (S.view!='3d'&&S.view!='all') return; build3(cam); if(!W0.on) $('msg').textContent=S.sun.on?'':'টেনে ঘোরান, স্ক্রল বা দুই আঙুলে কাছে-দূরে, Shift চেপে টানলে সরবে'; }
function all(cam){ if(W0.on&&(S.view!='3d'||C0.on||V0.on)) { W0.on=false; W0.keys.clear(); document.body.classList.remove('walk'); } if(R0.on) { Object.assign(R0,{on:false,a:null,b:null,done:[]}); $('paper').classList.remove('tape'); } sunUI(); document.body.classList.toggle('flat',!C0.on&&!V0.on&&(S.view=='2d'||S.view=='draw')); $('costBtn').setAttribute('aria-pressed',C0.on); $('vsBtn').setAttribute('aria-pressed',V0.on); document.body.classList.toggle('cost',C0.on); document.body.classList.toggle('vs',V0.on); if(V0.on) return vsView(); if(C0.on) return costView(cam); $('views').innerHTML=VIEWS.map(x=>btn(...x,S.view==x[0])).join(''); tools(); key(); info(); stage(cam); }
const setHash=()=>{ try { history.replaceState(null,'','#'+S.id+'-'+S.view+(S.mep.e||S.mep.s?'-'+(S.mep.e?'e':'')+(S.mep.s?'s':''):'')); } catch {} };
// সিঁড়ি সব তলায় এক জায়গায় থাকতে হবে, তাই নিচতলা ও উপরের তলা মিলিয়ে নেওয়া হয়
const BASE={mid:['g1','a']};
function pick(id){ S.id=id; const p=byId[id]; if (p.lvl=='g') setGround(id); else S.fl=[byId[S.fl[0]].st==p.st?S.fl[0]:BASE[p.st][0],id,id,id,id]; }
function setGround(id){ const st=byId[id].st; S.fl=S.fl.map((f,i)=>i?(byId[f].st==st?f:BASE[st][1]):id); }
/* কলামের নকশা: লাইন, সবচেয়ে লম্বা ফাঁক */
function grids(){ $('grids').innerHTML=[[byId.a.m,'কলামের নকশা (সব ভার্সনে)']].map(([m,n])=>{ const c=m.cols.map(q=>[(q[0]+q[2])/2,(q[1]+q[3])/2]), rows=[c.filter(q=>q[1]<5),c.filter(q=>q[1]>5&&q[1]<20),c.filter(q=>q[1]>20)].map(r=>r.sort((a,b)=>a[0]-b[0]));
  const P=q=>[(q[0]+4)*7,(q[1]+4)*7], sp=rows.flatMap(r=>r.slice(1).map((q,i)=>[q[0]-r[i][0],r[i],q])), mx=sp.reduce((a,b)=>b[0]>a[0]+.01?b:a), sx=m.sx;
  return `<figure><svg viewBox="0 0 312 222" role="img" aria-label="${n}"><rect x="${(m.L+4)*7}" y="${(m.top+4)*7}" width="${(m.R-m.L)*7}" height="${(m.bot-m.top)*7}" fill="#f3f4f2" stroke="#b9bfbd"/><rect x="${(14.8+sx+4)*7}" y="${(m.st-.42+4)*7}" width="56" height="${(10.5-m.st)*7}" fill="#d5d9d7"/><text x="${(18.8+sx+4)*7}" y="70" text-anchor="middle" font-size="13" fill="#1b1f20">সিঁড়ি</text>${rows.map(r=>`<polyline points="${r.map(P).join(' ')}" fill="none" stroke="#7d8785" stroke-width="1.5"/>`).join('')}<path d="M${P(mx[1])}L${P(mx[2])}" stroke="#a8371f" stroke-width="4"/><text x="${(P(mx[1])[0]+P(mx[2])[0])/2}" y="${P(mx[1])[1]-8}" text-anchor="middle" font-size="15" font-weight="600" fill="#a8371f">${ft(mx[0])}</text>${m.cols.map(q=>`<rect x="${(q[0]+4)*7}" y="${(q[1]+4)*7}" width="${(q[2]-q[0])*7}" height="${(q[3]-q[1])*7}" fill="#1b1f20"/>`).join('')}</svg><figcaption><b>${n}</b><br>${bn(m.cols.length)}টি কলাম, সবচেয়ে লম্বা ফাঁক ${ft(mx[0])}</figcaption></figure>`; }).join(''); }
function route(){ C0.on=location.hash=='#cost'; { const [k,a,b]=location.hash.slice(1).split('-'); V0.on=k=='cmp'; if(V0.on&&byId[a]&&byId[b]&&a!=b&&byId[a].lvl==byId[b].lvl) V0.a=a, V0.b=b; } const [id,v,x='']=location.hash.slice(1).split('-'); S.mep={e:x.includes('e'),s:x.includes('s')}; if(byId[id]) pick(id); if(VIEWS.some(x=>x[0]==v)) S.view=v; list(); all(true); const c=$('list').querySelector('.card[aria-pressed=true]')?.parentElement; if(c) $('list').scrollLeft=c.offsetLeft-$('list').offsetLeft-12; }
/* ---------- আনুমানিক খরচ: টেনে বাড়ি সাজানো ---------- */
const FLN=['নিচতলা','১ম তলা','২য় তলা','৩য় তলা','৪র্থ তলা'], PTH={g1:'grey',g2:'white',g3:'green',a:'brick',b:'white'};
const jget=(k,d)=>{ try { return JSON.parse(localStorage.getItem(k))??d; } catch { return d; } }, jset=(k,v)=>{ try { localStorage.setItem(k,JSON.stringify(v)); } catch {} };
const C0={fl:['g1','a','a','a','a'],rates:{},on:false,sel:null,part:'all',shown:0,drag:null,hi:null,budget:0,bill:null,bOpen:new Set(),q:{}};
{ const b=jget('floorplan-budget',0); if(Number.isFinite(b)&&b>0) C0.budget=b; }
{ const f=jget('floorplan-build',null); if(Array.isArray(f)&&f.length==5&&f.every((id,i)=>id===null?i>0:byId[id]?.lvl==(i?'u':'g'))&&f.every((id,i)=>!id||f.slice(0,i).every(Boolean))) C0.fl=f;
  const r=jget('floorplan-rates',{}); if(r&&typeof r=='object') Object.keys(COST.RATES).forEach(k=>{ if(Number.isFinite(r[k])&&r[k]>=0) C0.rates[k]=r[k]; });
  const q=jget('floorplan-quality',{}); if(q&&typeof q=='object') COST.QUAL.forEach(({k})=>{ if(q[k]===0||q[k]===2) C0.q[k]=q[k]; }); }
// দরের ক্রম: নিজের লেখা দর, না হলে বাছাই করা মান, না হলে মাঝারি
const QOF=Object.fromEntries(COST.QUAL.flatMap(q=>Object.keys(q.ids).map(id=>[id,q]))), lev=k=>C0.q[k]??1, atQ=(id,l)=>l==1||!QOF[id]?COST.RATES[id].r:QOF[id].ids[id][l/2], base0=id=>QOF[id]?atQ(id,lev(QOF[id].k)):COST.RATES[id].r;
const RT=()=>({...Object.fromEntries(Object.keys(QOF).map(id=>[id,base0(id)])),...C0.rates}), sure=id=>C0.rates[id]!=null||COST.RATES[id].src&&(!QOF[id]||lev(QOF[id].k)==1);
const num=n=>(n<10&&n%1>.05?+n.toFixed(1):Math.round(n)).toLocaleString('bn-BD'), tk=n=>'৳ '+Math.round(n).toLocaleString('bn-BD');
const tks=n=>{ const a=Math.abs(n), f=(v,d)=>v.toLocaleString('bn-BD',{minimumFractionDigits:d,maximumFractionDigits:d}); return '৳ '+(a>=1e7?f(a/1e7,2)+' কোটি':a>=99.95e5?f(a/1e7,2)+' কোটি':a>=1e5?f(a/1e5,1)+' লাখ':f(a,0)); };
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, filled=()=>C0.fl.filter(Boolean).length;
const planCost=p=>COST.price(RT(),COST.floor(p).items);
function totals(){ const parts=COST.building(C0.fl,byId), R=RT(), area=parts.reduce((s,x)=>s+x.area,0); parts.forEach(x=>x.c=COST.price(R,x.items)); const net=parts.reduce((s,x)=>s+x.c.all,0); return {parts,area,net,extra:net*COST.EXTRA,all:net*(1+COST.EXTRA)}; }
// কোন তলায় বসবে: নিচতলার নকশা শুধু নিচতলায়, উপরেরটা ফাঁকা থাকলে সবচেয়ে নিচের খালি তলায়
const landing=(id,i)=>byId[id].lvl=='g'?(i==0?0:-1):i<1?-1:Math.min(i,filled());
function hud(from){ const t=totals(), set=v=>{ $('gTotal').textContent=tk(Math.round(v/1000)*1000); };
  $('gMeta').innerHTML=`${num(filled())} তলা, ${num(t.area)} বর্গফুট<br>প্রতি বর্গফুট ${tk(t.all/t.area)}<br>কম-বেশি: ${tks(t.all*.85)} থেকে ${tks(t.all*1.15)}${C0.budget?`<span class="meter ${t.all>C0.budget?'over':''}"><i style="width:${Math.min(100,t.all/C0.budget*100)}%"></i></span>বাজেট ${tks(C0.budget)}, ${t.all>C0.budget?'কম পড়বে':'হাতে থাকবে'} ${tks(C0.budget-t.all)}`:''}`;
  if (from==null||calm) set(t.all); else { const s=performance.now(), a=C0.shown, me=C0.tick={}; const go=n=>{ if(C0.tick!=me) return; const k=Math.min(1,(n-s)/650); set(a+(t.all-a)*(1-(1-k)**3)); if(k<1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
  C0.shown=t.all; return t; }
function slots(t=totals()){ const n=filled(), lim=reach(), f=k=>t.parts.find(x=>x.k==k)?.c.all||0;
  const fix=(k,s,v)=>`<button type="button" class="fix" data-bill="${k}" aria-expanded="${C0.bill==k}"><span>${s}</span><b class="pr">${tks(v)}</b></button>`;
  $('gSlots').innerHTML=fix('extra','অপচয় ও খুচরা, ৫%',t.extra)+fix('roof','ছাদ ও ট্যাংক',f('roof'))+[4,3,2,1,0].map(i=>{ const id=C0.fl[i], p=byId[id], ok=C0.sel&&landing(C0.sel,i)==i;
    return `<div class="slot ${p?'':'empty'} ${ok?'ok':''} ${p&&i>=lim?'dear':''}" data-slot="${i}"><button type="button" data-put="${i}" ${p?`data-drag="${id}" data-from="${i}" aria-expanded="${C0.bill=='f'+i}"`:''} aria-label="${FLN[i]}: ${p?p.name+', '+tks(f('f'+i))+', কী কী ধরা দেখুন':'খালি'}"><span>${FLN[i]}${p&&i>=lim?', বাজেটের বাইরে':''}</span>${p?`<b>${p.name}</b><i class="pr">${tks(f('f'+i))}</i>`:'<b>খালি</b><i>এখানে টেনে আনুন</i>'}</button>${i&&i==n-1?`<button type="button" class="rm" data-rm="${i}" aria-label="${FLN[i]} বাদ দিন" title="এই তলা বাদ দিন">×</button>`:''}</div>`; }).join('')+fix('base','মাটির নিচের কাজ',f('base')); bill(t); }
/* এক তলার খরচের সামারি: কোন ভাগে কত, আর ভিতরে কী কী ধরা */
const SAYS={f0:'নিচতলার মেঝে, কলাম, দেয়াল ও ফিনিশিং ধরা। মাথার উপরের ঢালাই ১ম তলার হিসাবে।',f:'এই তলার মেঝের ঢালাই, বিম, কলাম, দেয়াল ও ফিনিশিং ধরা। মাথার উপরের ঢালাই এর উপরের তলার বা ছাদের হিসাবে।',roof:'সবচেয়ে উপরের ঢালাই, চারপাশের নিচু দেয়াল, সিঁড়িঘর ও পানির ট্যাংক।',base:'১১টি ফুটিং, মাটির নিচের কলাম, গ্রেড বিম, সেপটিক ট্যাংক, পানির ট্যাংক ও পাম্প। সব সময় ৫ তলার জন্য ধরা। পাইলিং ধরা নেই।'};
function bill(t=totals()){ const o=$('gBill'), k=C0.bill, x=t.parts.find(q=>q.k==k); if(!x&&k!='extra') { C0.bill=null; o.hidden=true; $('gHud').hidden=false; mark(); return G3?.ask(); }
  const top=o.hidden?0:o.scrollTop, head=(n,s,c,m)=>`<div class="bh"><div><h2 tabindex="-1">${n}</h2>${s?`<span class="mut">${s}</span>`:''}</div><button type="button" data-bill="" aria-label="সামারি বন্ধ করুন">×</button></div><p class="bt">${tk(c)}</p>${m?`<p class="mut">${m}</p>`:''}`;
  if (k=='extra') o.innerHTML=head('অপচয় ও খুচরা খরচ','',t.extra,'')+`<p>সব তলা, ছাদ ও মাটির নিচের কাজের যোগফল ${tk(t.net)}। তার ৫% ধরা হয়েছে ভাঙা ইট-টাইলস, কাটার অপচয়, ছোটখাটো কেনাকাটা ও আনা-নেওয়ার জন্য।</p>`;
  else { const p=x.p, n=(c,s)=>{ const v=count(p,c); return v?num(v)+'টি '+s:''; }, L=Object.keys(COST.GROUPS).map(g=>({g,c:x.c[g],l:x.items.filter(i=>i.g==g).map(i=>({...i,c:i.q*rate(i.id)})).sort((a,b)=>b.c-a.c)})).filter(q=>q.l.length).sort((a,b)=>b.c-a.c), max=Math.max(1,L[0].c);
    o.innerHTML=head(x.n,p?p.name:'',x.c.all,p?[num(x.area)+' বর্গফুট',n('bed',p.fam==2?'বেড':'রুম'),n('bath','টয়লেট'),n('kit','কিচেন'),n('bal','বারান্দা'),n('park','পার্কিং')].filter(Boolean).join(', '):'')+
      L.map(({g,c,l})=>`<details data-g="${g}" ${C0.bOpen.has(g)?'open':''}><summary><b>${COST.GROUPS[g]}</b><b>${tks(c)}</b><i style="width:${(c/max*100).toFixed(1)}%"></i><span>${num(Math.round(c/(x.c.all||1)*100))||'১-এর কম'}%: ${l.slice(0,3).map(i=>NM(i.id)).join(', ')}${l.length>3?' ও আরও '+num(l.length-3)+'টি':''}</span></summary><table><tbody>${l.map(i=>`<tr><td>${COST.RATES[i.id].n}<span class="mut">${num(i.q)}${COST.RATES[i.id].u=='টি'?'':' '}${COST.RATES[i.id].u} × ${rate(i.id).toLocaleString('bn-BD')} টাকা</span></td><td>${num(i.c)}</td></tr>`).join('')}</tbody></table></details>`).join('')+
      `<p class="mut">${SAYS[k]||SAYS.f} ৫% খুচরা খরচ আলাদা দেখানো।</p><button type="button" data-mats="${k}">দর বদলান বা পুরো তালিকা দেখুন</button>`; }
  o.hidden=false; $('gHud').hidden=true; o.scrollTop=top; mark(); }
const NM=id=>id=='lab'?'রাজ ও রডমিস্ত্রির মজুরি':COST.RATES[id].n.replace(/ \(.*\)|,.*$/g,'');
function showBill(k,focus=true){ const was=C0.bill; C0.bill=k==was?null:k||null; if(C0.bill!=was) $('gBill').scrollTop=0; $('gSay').textContent=''; slots(); if(!focus) return; const b=C0.bill?$('gBill').querySelector('h2'):$('gSlots').querySelector(was?.[0]=='f'?`[data-put="${was.slice(1)}"]`:`[data-bill="${was}"]`); b?.focus({preventScroll:true}); }
// মডেলে বাছাই করা অংশ হলুদ আভায়
const zone=k=>{ const n=filled(); return k=='base'?[-1.2,.7]:k=='roof'?[n*10-.6,n*10+9.4]:k?.[0]=='f'?[k[1]*10-.4,k[1]*10+9.6]:null; };
function mark(){ if(!G3?.root||!C0.on) return; if(C0.mk) C0.mk.visible=false; const z=zone(C0.bill); if(z) { if(C0.mk?.parent!=G3.root) { C0.mk=G3.B(G3.root,0,0,1,1,0,1,0xffb300,.42); C0.mk.castShadow=false; C0.mk.renderOrder=4; } const b=C0.bill=='base'?[-4.6,-1.8,41.2,27.5]:[-3.7,-3.1,40.7,27.1]; C0.mk.position.set((b[0]+b[2])/2,(z[0]+z[1])/2,(b[1]+b[3])/2); C0.mk.scale.set(b[2]-b[0],z[1]-z[0],b[3]-b[1]); C0.mk.visible=true; } G3.ask(); }
// ৩ডি বাড়ির কোন অংশে চাপা হলো
function partAt(x,y){ if(!G3?.cam) return null; const r=$('gl').getBoundingClientRect(), c=new THREE.Raycaster(), h=new THREE.Vector3(); c.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),G3.cam); let best=null;
  ['base',...C0.fl.map((_,i)=>'f'+i),...(filled()?['roof']:[])].forEach(k=>{ const z=zone(k), R=k=='roof', b=new THREE.Box3(new THREE.Vector3(R?0:-3,z[0],R?0:-1),new THREE.Vector3(R?38.6:39.8,R?z[0]+3.6:z[1],R?24.9:25)); if(k=='base'?0:k[0]=='f'&&+k[1]>=filled()) return; if(c.ray.intersectBox(b,h)) { const d=h.distanceTo(c.ray.origin); if(!best||d<best[0]) best=[d,k]; } }); return best&&best[1]!='base'?best[1]:null; }
{ let d0=null; const c=$('gl'); c.addEventListener('pointerdown',e=>{ d0=C0.on&&e.isPrimary&&!e.button?[e.clientX,e.clientY,performance.now()]:null; }); c.addEventListener('pointerup',e=>{ const d=d0; d0=null; if(!d||!C0.on||Math.hypot(e.clientX-d[0],e.clientY-d[1])>6||performance.now()-d[2]>600) return; const k=partAt(e.clientX,e.clientY); if(C0.sel) { const i=levelAt(e.clientX,e.clientY); if(i!=null) place(C0.sel,i); } else if(k) showBill(k,false); }); }
$('gBill').addEventListener('toggle',e=>{ const g=e.target.dataset?.g; if(g) C0.bOpen[e.target.open?'add':'delete'](g); },true);
function tray(){ $('gTray').innerHTML=PLANS.map(p=>`<button type="button" class="pc ${p.lvl}" data-drag="${p.id}" data-pick="${p.id}" aria-pressed="${C0.sel==p.id}">${svg(p,'mini')}<span><b>${p.name}</b><i>${p.lvl=='g'?'শুধু নিচতলায়':'১ম থেকে ৪র্থ তলায়'}</i><em>${tks(planCost(p).all)}</em></span></button>`).join(''); }
let sayT; const say=(s,c='')=>{ const o=$('gSay'); o.textContent=s; o.className=c; clearTimeout(sayT); sayT=setTimeout(()=>o.textContent='',3200); };
const saveB=()=>jset('floorplan-build',C0.fl);
function changed(old,i,msg){ saveB(); C0.sel=null; tray(); slots(hud(1)); costInfo(); const d=C0.shown-old; say(msg+(Math.abs(d)<1?', খরচ একই':d>0?`, খরচ বাড়ল ${tks(d)}`:`, খরচ কমল ${tks(d)}`),d>0?'up':d<0?'down':''); if(G3) buildGame(false,i); }
function place(id,i,from){ const j=landing(id,i), p=byId[id], old=C0.shown; if(j<0) return say(p.lvl=='g'?p.name+' শুধু নিচতলায় বসে':p.name+' নিচতলায় বসে না, উপরের তলায় দিন','bad');
  if (from!=null) { if(from==j) return; if(C0.fl[j]) C0.fl[from]=C0.fl[j]; } else if (C0.fl[j]==id) { C0.sel=null; tray(); slots(); return say(FLN[j]+'য় '+p.name+' আগে থেকেই আছে'); }
  C0.fl[j]=id; changed(old,[j],FLN[j]+'য় '+p.name+' বসল'); }
// একেকটি তলা আলাদা গ্রুপ, তাই নতুনটা উপর থেকে পড়তে পারে
function buildGame(cam,drop){ if(G3.root){ G3.sc.remove(G3.root); wipe(G3.root); } const g=G3.root=new THREE.Group(), v=G3.v, n=filled(), lim=reach(), fall=[]; C0.hi=null; site(g,1,true); sunLight();
  C0.fl.forEach((id,i)=>{ const q=new THREE.Group(); q.position.y=i*10; g.add(q); if(id) { floor3(q,byId[id],0,{h:9.5,th:THEMES[PTH[id]],up:true}); if(drop?.includes(i)) fall.push([q,i*10]); if(i>=lim) G3.B(q,-3.4,-2.6,40.4,26.8,0,10,0xd23a22,.22).castShadow=false; } else G3.B(q,-2.8,-1,39.8,24.8,.3,9.7,0x5f7f8c,.13).castShadow=false; });
  const r=new THREE.Group(), top=byId[C0.fl[n-1]]; r.position.y=(n-5)*10; g.add(r); roof3(r,top.m,THEMES[PTH[top.id]],1); if(fall.length&&fall[0][1]==(n-1)*10) fall.push([r,(n-5)*10]); C0.mk=null;
  if (cam) { Object.assign(v,{az:-.8,el:.27,d:innerWidth<900?125:136}); const s=innerWidth<900?6:2; v.t.set(18+Math.cos(v.az)*s,innerWidth<900?26:21,12-Math.sin(v.az)*s); }
  G3.sc.add(g); mark(); if(!fall.length||calm) return G3.ask(); const s=performance.now(); fall.forEach(([q,y])=>q.position.y=y+26);
  const go=t=>{ if(G3.root!=g) return; const k=Math.min(1,(t-s)/750), b=k<.55?1-(k/.55)**2:.09*Math.sin((k-.55)/.45*Math.PI)*(1-(k-.55)/.9); fall.forEach(([q,y])=>q.position.y=y+26*(k<1?b:0)); G3.ask(); if(k<1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
function glow(i,ok){ if(!G3?.root||!C0.on) return; if(i==null) { if(C0.hi){ C0.hi.forEach(o=>o.visible=false); G3.ask(); } return; }
  C0.hi||=[0x2f9e58,0xc0261c].map(c=>{ const o=G3.B(G3.root,-3.6,-3,40.6,27,0,10,c,.38); o.castShadow=false; o.renderOrder=5; return o; }); C0.hi.forEach((o,k)=>{ o.visible=k==(ok?0:1); o.position.y=i*10+5; }); G3.ask(); }
// মাউস/আঙুল কোন তলার উপর: ডান পাশের ঘর, না হলে ৩ডি বাড়ির উচ্চতা
function levelAt(x,y){ const e=document.elementFromPoint(x,y), s=e?.closest('[data-slot]'); if(s) return +s.dataset.slot; if(e!=$('gl')||!G3?.cam) return null; const r=$('gl').getBoundingClientRect();
  const l=[0,1,2,3,4].map(i=>{ const v=new THREE.Vector3(18.5,i*10+5,12).project(G3.cam); return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]; }), i=l.reduce((a,q,k)=>Math.abs(q[1]-y)<Math.abs(l[a][1]-y)?k:a,0), step=Math.abs(l[0][1]-l[1][1]);
  return Math.abs(l[i][1]-y)<Math.max(40,step*1.2)&&Math.abs(l[i][0]-x)<step*4.5?i:null; }
{ let noClick=false; const game=$('game');
  const end=()=>{ const d=C0.drag; C0.drag=null; if(d?.ghost) d.ghost.remove(); document.body.classList.remove('dragging'); document.querySelectorAll('.slot').forEach(s=>s.classList.remove('ok','over','no')); glow(null); return d; };
  game.addEventListener('pointerdown',e=>{ noClick=false; const b=e.target.closest('[data-drag]'); if(!b||e.button) return; C0.drag={id:b.dataset.drag,from:b.dataset.from==null?null:+b.dataset.from,x:e.clientX,y:e.clientY,pid:e.pointerId}; });
  addEventListener('pointermove',e=>{ const d=C0.drag; if(!d||e.pointerId!=d.pid) return; if(!d.ghost) { if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7) return; const p=byId[d.id]; d.ghost=document.createElement('div'); d.ghost.className='ghost'; d.ghost.innerHTML=svg(p,'mini')+`<b>${p.name}</b>`; document.body.append(d.ghost); document.body.classList.add('dragging'); document.querySelectorAll('.slot').forEach(s=>s.classList.toggle('ok',landing(d.id,+s.dataset.slot)==+s.dataset.slot)); }
    d.ghost.style.transform=`translate(${e.clientX-60}px,${e.clientY-50}px)`; const i=levelAt(e.clientX,e.clientY), j=i==null?null:landing(d.id,i); d.at=i; const on=j==null?null:j<0?i:j;
    document.querySelectorAll('.slot').forEach(s=>{ const me=+s.dataset.slot===on; s.classList.toggle('over',me&&j>=0); s.classList.toggle('no',me&&j<0); }); glow(on,j>=0); });
  addEventListener('pointerup',e=>{ if(C0.drag&&e.pointerId!=C0.drag.pid) return; const d=end(); if(!d?.ghost) return; noClick=true; setTimeout(()=>noClick=false,60); if(d.at!=null) place(d.id,d.at,d.from); });
  addEventListener('pointercancel',end); addEventListener('keydown',e=>{ if(e.key=='Escape'){ end(); if(C0.sel){ C0.sel=null; tray(); slots(); } else if(C0.on&&C0.bill&&!document.querySelector('dialog[open]')) showBill(C0.bill); } }); game.addEventListener('dragstart',e=>e.preventDefault());
  game.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||noClick) return; const k=b.dataset;
    if (k.pick) { C0.sel=C0.sel==k.pick?null:k.pick; tray(); slots(); $('gTray').querySelector(`[data-pick="${k.pick}"]`).focus(); if(C0.sel) say('এবার যে তলায় বসাবেন সেটায় চাপুন'); }
    else if (k.rm) { const old=C0.shown, i=+k.rm; C0.fl[i]=null; changed(old,null,FLN[i]+' বাদ'); $('gSlots').querySelector(`[data-put="${i}"]`).focus(); }
    else if (k.bill!=null) showBill(k.bill||C0.bill);
    else if (k.mats) { C0.part=k.mats; S.ctab='mats'; costTabs(); costInfo(); $('costs').scrollIntoView({behavior:calm?'auto':'smooth'}); $('cPart').focus({preventScroll:true}); }
    else if (k.put) { if(!C0.sel) return C0.fl[k.put]?showBill('f'+k.put):say('নিচের একটি প্ল্যান টেনে আনুন, অথবা আগে প্ল্যানে চাপুন'); place(C0.sel,+k.put); $('gSlots').querySelector(`[data-put="${k.put}"]`).focus(); }
    else if (b.id=='gReset') { const old=C0.shown; C0.fl=['g1','a','a','a','a']; changed(old,[0,1,2,3,4],'শুরুর মতো সাজানো হলো'); }
    else if (k.go) { S.ctab=k.go; costTabs(); $('costs').scrollIntoView({behavior:calm?'auto':'smooth'}); (k.go=='budget'?$('bIn'):document.querySelector(`#cTabs [data-tab=${k.go}]`)).focus({preventScroll:true}); }
    else if (b.id=='gLook') { const n=filled(); S.fl=C0.fl.map(id=>id||'a'); S.top=n==5?5:n-1; S.view='all'; S.id=C0.fl[n-1]; C0.on=false; list(); setHash(); all(true); } }); }
/* নিচের হিসাবের টেবিল */
// typing = দর লেখার সময় মালামালের টেবিল নতুন করে আঁকলে লেখার ঘর হারিয়ে যায়
const COLS_=a=>`<thead><tr><th>${a}</th><th>বর্গফুট</th>${Object.values(COST.GROUPS).map(g=>`<th>${g}</th>`).join('')}<th>মোট টাকা</th></tr></thead>`;
function floorTable(t,link){ const G=Object.keys(COST.GROUPS), row=(n,s,c,a='')=>`<tr><td>${n}${a}</td><td>${s}</td>${G.map(g=>`<td>${c[g]?num(c[g]):''}</td>`).join('')}<td><b>${num(c.all)}</b></td></tr>`, sumC=G.reduce((o,g)=>(o[g]=t.parts.reduce((s,x)=>s+x.c[g],0),o),{all:t.net});
  return COLS_('তলা')+'<tbody>'+[...t.parts].reverse().map(x=>row(x.n+(x.p?`<br><span class="mut">${x.p.name}</span>`:''),x.area?num(x.area):'',x.c,link?`<br><button type="button" class="lk" data-see="${x.k}" aria-label="${x.n}: কী কী ধরা দেখুন">কী কী ধরা</button>`:'')).join('')+row('যোগফল',num(t.area),sumC)+`<tr><td colspan="${G.length+2}">অপচয় ও খুচরা খরচ, ৫%</td><td><b>${num(t.extra)}</b></td></tr><tr class="on"><td colspan="${G.length+2}">পুরো বাড়ি</td><td><b>${num(t.all)}</b></td></tr></tbody>`; }
function costInfo(typing){ const t=totals(), row=(n,s,c)=>`<tr><td>${n}</td><td>${s}</td>${Object.keys(COST.GROUPS).map(g=>`<td>${num(c[g])}</td>`).join('')}<td><b>${num(c.all)}</b></td></tr>`; $('cFloors').innerHTML=floorTable(t,true);
  $('cPlans').innerHTML=COLS_('প্ল্যান')+'<tbody>'+PLANS.map(p=>row(p.name,num(COST.floor(p).area),planCost(p))).join('')+'</tbody>';
  if (C0.part!='all'&&!t.parts.some(x=>x.k==C0.part)) C0.part='all'; $('cPart').innerHTML=`<option value="all">পুরো বাড়ি</option>`+t.parts.map(x=>`<option value="${x.k}" ${x.k==C0.part?'selected':''}>${x.n}${x.p?', '+x.p.name:''}</option>`).join(''); if(!typing) mats(t); budgetInfo(); steps(t); rentInfo(t); quality(t); }
const matList=t=>{ const m=new Map(); COST.merge(t.parts.filter(x=>C0.part=='all'||x.k==C0.part).map(x=>x.items)).forEach(({id,q,g})=>m.has(id)?m.get(id).q+=q:m.set(id,{id,q,g})); return [...m.values()]; };
const rate=id=>C0.rates[id]??base0(id);
function mats(t=totals()){ const l=matList(t); $('cMats').innerHTML='<thead><tr><th>জিনিস</th><th>পরিমাণ</th><th>দর, টাকা</th><th>খরচ, টাকা</th></tr></thead>'+Object.keys(COST.GROUPS).map(g=>{ const r=l.filter(x=>x.g==g); return r.length?`<tbody><tr class="gh"><th colspan="4">${COST.GROUPS[g]}</th></tr>${r.map(({id,q})=>{ const R=COST.RATES[id]; return `<tr><td>${R.n}${sure(id)?'':' <span class="mut">(ধরে নেওয়া দর)</span>'}</td><td>${num(q)} ${R.u}</td><td><input type="number" min="0" step="any" inputmode="decimal" data-rate="${id}" value="${rate(id)}" aria-label="${R.n}, প্রতি ${R.u} দর"></td><td data-q="${q}" data-id="${id}">${num(q*rate(id))}</td></tr>`; }).join('')}</tbody>`:''; }).join(''); }
$('cMats').addEventListener('input',e=>{ const id=e.target.dataset.rate; if(!id) return; const v=parseFloat(e.target.value); if(v>=0&&v!=base0(id)) C0.rates[id]=v; else delete C0.rates[id]; jset('floorplan-rates',C0.rates); const c=$('cMats').querySelector(`[data-id="${id}"]`); c.textContent=num(c.dataset.q*rate(id)); tray(); slots(hud(1)); costInfo(true); });
const CT=[['floors','তলা অনুযায়ী'],['mats','মালামাল ও দর'],['qual','জিনিসের মান'],['steps','কোন ধাপে কত'],['budget','বাজেট'],['rent','ভাড়া'],['plans','প্ল্যানের তুলনা'],['notes','কী ধরা, কী ধরা নেই']];
function costTabs(){ $('cTabs').innerHTML=tabBar('x',CT,S.ctab).replace(/^<div[^>]*>|<\/div>$/g,''); document.querySelectorAll('#costs>[data-p]').forEach(s=>s.hidden=s.dataset.p!=S.ctab); }
costTabs(); document.addEventListener('click',e=>{ const b=e.target.closest('[data-tab]'); if(!b) return; const c=b.closest('#cTabs'); if(c) S.ctab=b.dataset.tab, costTabs(); else S.tab=b.dataset.tab, info(); document.querySelector(`${c?'#cTabs':'#iTabs'} [data-tab="${b.dataset.tab}"]`).focus({preventScroll:true}); });
$('cFloors').addEventListener('click',e=>{ const k=e.target.closest('[data-see]')?.dataset.see; if(!k) return; C0.bill=null; showBill(k); $('ttl').scrollIntoView(); });
$('cPart').addEventListener('change',e=>{ C0.part=e.target.value; mats(); });
$('cReset').addEventListener('click',()=>{ C0.rates={}; jset('floorplan-rates',{}); tray(); slots(hud(1)); costInfo(); say('দর আগের মতো করা হলো'); });
/* ---------- বাজেট ও ধাপ ---------- */
// নিচ থেকে n তলা পর্যন্ত বানালে মোট; খালি তলায় ভার্সন A ধরা
const upTo=n=>C0.fl.map((id,i)=>i<n?id||'a':null), costOf=fl=>COST.price(RT(),COST.building(fl,byId).flatMap(x=>x.items)).all*(1+COST.EXTRA);
const reach=()=>{ if(!C0.budget) return 5; let n=0; while(n<5&&costOf(upTo(n+1))<=C0.budget) n++; return n; };
function budgetInfo(){ const b=C0.budget, n=reach(), o=$('bOut'); $('bIn').value=b?+(b/1e5).toFixed(2):''; if(!b) { o.innerHTML='<p class="mut">উপরে টাকা লিখলে দেখাবে কত তলা পর্যন্ত হবে।</p>'; return; }
  o.innerHTML=`<p class="big">${n?`এই বাজেটে <b>${n==1?'শুধু নিচতলা':'নিচতলাসহ মোট '+num(n)+' তলা'}</b> হবে`:'এই বাজেটে নিচতলাও পুরো হবে না'}</p><div class="scroll"><table><thead><tr><th>বাড়ি</th><th>মোট খরচ</th><th>হাতে থাকবে / কম পড়বে</th><th></th></tr></thead><tbody>${[1,2,3,4,5].map(k=>{ const fl=upTo(k), c=costOf(fl), d=b-c, same=JSON.stringify(fl)==JSON.stringify(C0.fl); return `<tr class="${k==n?'on':''}"><td>${k==1?'শুধু নিচতলা':'মোট '+num(k)+' তলা'}<br><span class="mut">উপরে ${byId[fl[k-1]].name}</span></td><td>${tks(c)}</td><td class="${d>=0?'win':'lose'}">${d>=0?'✓ থাকবে ':'✕ কম পড়বে '}${tks(d)}</td><td>${same?'এখন এভাবেই আছে':`<button type="button" data-fit="${k}">এভাবে সাজান</button>`}</td></tr>`; }).join('')}</tbody></table></div><p class="mut">মাটির নিচের কাজ সব সময় ৫ তলার জন্য ধরা, যাতে পরে তলা বাড়ানো যায়। হিসাব আনুমানিক, তাই হাতে অন্তত ১৫% বাড়তি রাখুন।</p>`; }
$('bForm').addEventListener('submit',e=>e.preventDefault());
$('bIn').addEventListener('input',e=>{ const v=parseFloat(e.target.value); C0.budget=v>0?v*1e5:0; jset('floorplan-budget',C0.budget); const keep=e.target.value; budgetInfo(); e.target.value=keep; steps(); slots(hud(1)); if(G3?.root&&C0.on) buildGame(false); });
$('bOut').addEventListener('click',e=>{ const k=+e.target.closest('[data-fit]')?.dataset.fit; if(!k) return; const old=C0.shown, was=filled(); C0.fl=upTo(k); changed(old,C0.fl.map((_,i)=>i).filter(i=>i>=was&&i<k),(k==1?'শুধু নিচতলা':num(k)+' তলা')+' সাজানো হলো'); });
const ROUGH=new Set(['w15','w25','w4','w6','cond','p4','p3','pw','fit','ic']), UNDER=new Set(['dig','flab','sep','ug']);
function stepList(t=totals()){ const L=[], m=new Map(), put=(k,c)=>m.set(k,(m.get(k)||0)+c*(1+COST.EXTRA));
  t.parts.forEach(x=>x.items.forEach(({g,id,q})=>{ const c=q*rate(id); if(UNDER.has(id)) put('base',c); else if(g=='st') put(x.k,c); else if(id=='lab') { put(x.k,c*.55); put('wl',c*.45); } else if(g=='wl'||g=='fi') put(g,c); else if(ROUGH.has(id)) put('line',c); else if(id=='elab'||id=='slab') { put('line',c*.6); put('fitg',c*.4); } else put('fitg',c); }));
  t.parts.forEach(x=>L.push([x.k,x.k=='base'?'মাটির নিচের কাজ':x.k=='roof'?'ছাদ ঢালাই':x.k=='f0'?'নিচতলার মেঝে ও কলাম':x.n+'র মেঝে ঢালাই, বিম ও কলাম',x.k=='base'?'মাটি কাটা, ফুটিং, গ্রেড বিম, পানির ও সেপটিক ট্যাংক':x.k=='roof'?'ঢালাই ও বিম':'রড, সিমেন্ট, পাথর, বালু ও মজুরি']));
  L.push(['wl','ইটের দেয়াল ও প্লাস্টার','সব তলা একসাথে, মজুরিসহ'],['line','তার ও পাইপ বসানো','দেয়াল ও মেঝের ভিতরের লাইন'],['fi','দরজা, জানালা, টাইলস, রং','ছাদের পানিরোধী কাজসহ'],['fitg','বাতি, ফ্যান, সুইচ, কমোড, বেসিন','পাম্প ও ছাদের ট্যাংকসহ']);
  return L.map(([k,n,d])=>({k,n,d,c:m.get(k)||0})); }
function steps(t=totals()){ const l=stepList(t), all=l.reduce((s,x)=>s+x.c,0), top=Math.max(...l.map(x=>x.c)); let run=0, cut=false; $('sOut').innerHTML=l.map((x,i)=>{ run+=x.c; const stop=C0.budget&&run>C0.budget&&!cut; if(stop) cut=true; return `<li class="${cut?'out':''}"><span class="no">${num(i+1)}</span><div><b>${x.n}</b><span class="mut">${x.d}</span><i style="width:${Math.max(1,x.c/top*100).toFixed(1)}%"></i>${stop?`<em>বাজেট ${tks(C0.budget)} এই ধাপে শেষ হবে</em>`:''}</div><div class="amt"><b>${tks(x.c)}</b><span class="mut">এ পর্যন্ত ${tks(run)}</span></div></li>`; }).join(''); }
async function costView(cam){ document.body.classList.add('cost'); $('ttl').textContent='আনুমানিক খরচ'; $('sub').textContent='নিচের প্ল্যান টেনে যে তলায় চান সেখানে ছাড়ুন। কোনো তলার খরচে চাপলে কী কী ধরা হয়েছে দেখাবে।'; $('paper').hidden=true; $('gl').hidden=false; $('msg').textContent=''; tray(); slots(hud()); costInfo();
  if (!G3) say('৩ডি বাড়ি আসছে…'); if (!await ready3()) return say('এই ব্রাউজারে ৩ডি চলছে না, ডান পাশের তলার ঘরে টেনে সাজান','bad'); if(C0.on) { $('msg').textContent=''; if($('gSay').textContent=='৩ডি বাড়ি আসছে…') $('gSay').textContent=''; buildGame(cam); } }
$('costBtn').addEventListener('click',()=>{ C0.on=true; V0.on=false; try { history.replaceState(null,'','#cost'); } catch {} list(); all(true); if(innerWidth<900) document.querySelector('main').scrollIntoView(); });
/* ---------- জিনিসের মান ---------- */
const LV=['কম দাম','মাঝারি','ভালো'], qText=()=>COST.QUAL.filter(q=>lev(q.k)!=1).map(q=>q.n+' '+LV[lev(q.k)]).join(', ');
function quality(t=totals()){ const amt=new Map(); t.parts.forEach(x=>x.items.forEach(({id,q})=>{ if(QOF[id]) amt.set(id,(amt.get(id)||0)+q); }));
  const at=(q,l)=>Object.keys(q.ids).reduce((s,id)=>s+(amt.get(id)||0)*atQ(id,l),0)*(1+COST.EXTRA), now=q=>Object.keys(q.ids).reduce((s,id)=>s+(amt.get(id)||0)*rate(id),0)*(1+COST.EXTRA), own=q=>Object.keys(q.ids).some(id=>C0.rates[id]!=null), rest=t.all-COST.QUAL.reduce((s,q)=>s+now(q),0), diff=t.all-rest-COST.QUAL.reduce((s,q)=>s+at(q,1),0);
  $('qOut').innerHTML=`<p class="big">পুরো বাড়ি এখন <b>${tks(t.all)}</b>${Math.abs(diff)<500?'':`, সব মাঝারির চেয়ে ${tks(diff)} ${diff>0?'বেশি':'কম'}`}</p><div class="qa" role="group" aria-label="সবগুলো একসাথে">${LV.map((s,l)=>`<button type="button" data-ql="${l}" aria-pressed="${COST.QUAL.every(q=>lev(q.k)==l&&!own(q))}"><b>সব ${s}</b><span>${tks(rest+COST.QUAL.reduce((a,q)=>a+at(q,l),0))}</span></button>`).join('')}</div>`+
    COST.QUAL.map(q=>`<div class="qr"><h3>${q.n}</h3><div role="group" aria-label="${q.n}">${LV.map((s,l)=>`<button type="button" data-qk="${q.k}" data-ql="${l}" aria-pressed="${lev(q.k)==l&&!own(q)}"><b>${s}</b><i>${tks(at(q,l))}</i><span>${q.d[l]}</span></button>`).join('')}</div>${own(q)?`<p class="mut">এখন আপনার লেখা দর চলছে: ${tks(now(q))}। কোনো মান বাছলে লেখা দর মুছে যাবে।</p>`:''}</div>`).join(''); }
$('qOut').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const {qk,ql}=b.dataset, old=C0.shown; COST.QUAL.filter(q=>!qk||q.k==qk).forEach(q=>{ if(ql=='1') delete C0.q[q.k]; else C0.q[q.k]=+ql; Object.keys(q.ids).forEach(id=>delete C0.rates[id]); }); jset('floorplan-quality',C0.q); jset('floorplan-rates',C0.rates);
  tray(); slots(hud(1)); costInfo(); if(G3?.root&&C0.on&&C0.budget) buildGame(false); const d=C0.shown-old; say((qk?QKEY(qk).n+': '+LV[ql]:'সব '+LV[ql])+(Math.abs(d)<1?'':d>0?`, খরচ বাড়ল ${tks(d)}`:`, খরচ কমল ${tks(d)}`),d>0?'up':d<0?'down':''); $('qOut').querySelector(qk?`[data-qk="${qk}"][data-ql="${ql}"]`:`.qa [data-ql="${ql}"]`).focus({preventScroll:true}); });
const QKEY=k=>COST.QUAL.find(q=>q.k==k);
/* ---------- ভাড়া ---------- */
// প্রতি প্ল্যানে আলাদা ভাড়া দেওয়া যায় এমন ইউনিট: [নাম, কয়টি]
const UNITS={g1:[['রুম, নিজের কিচেন ও টয়লেটসহ',3]],g2:[['রুম, কমন কিচেন ও ১টি টয়লেট',4]],g3:[['রুম, কমন কিচেন ও ২টি টয়লেট',4]],a:[['২ বেডের ফ্ল্যাট',2]],b:[['২ রুমের ইউনিট',2],['১ রুমের ইউনিট',1]]};
const N0={r:{},self:[0,0,0,0,0],empty:1,exp:10,goal:15};
{ const o=jget('floorplan-rent',null), ok=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b; if(o&&typeof o=='object') { Object.entries(o.r||{}).forEach(([k,v])=>{ if(ok(v,0,1e8)) N0.r[k]=v; }); if(Array.isArray(o.self)&&o.self.length==5) N0.self=o.self.map(v=>v?1:0); if(ok(o.empty,0,11)) N0.empty=o.empty; if(ok(o.exp,0,90)) N0.exp=o.exp; if(ok(o.goal,1,99)) N0.goal=o.goal; } }
const rentOf=id=>UNITS[id].reduce((s,[,n],i)=>s+n*(N0.r[id+i]||0),0)+(byId[id].lvl=='g'?N0.r.park||0:0), rentSet=id=>UNITS[id].every((_,i)=>N0.r[id+i]>0);
const netYear=m=>m*(12-N0.empty)*(1-N0.exp/100), yrs=v=>v>=99.5?'১০০ বছরের বেশি':num(v<10?Math.round(v*10)/10:Math.round(v))+' বছর';
function rentForm(){ const f=(k,s,v,u,a='')=>`<label><span>${s}</span><input type="number" min="0" step="any" inputmode="decimal" data-rent="${k}" value="${v??''}" ${a}> ${u}</label>`;
  $('rForm').innerHTML='<fieldset><legend>মাসে কত ভাড়া পাবেন, একেকটির</legend>'+PLANS.map(p=>UNITS[p.id].map(([s,n],i)=>f('r.'+p.id+i,`<b>${p.name}</b>: ${s}, ${num(n)}টি`,N0.r[p.id+i],'টাকা')).join('')).join('')+f('r.park','<b>পার্কিং</b>, পুরোটা, ভাড়া দিলে',N0.r.park,'টাকা')+'</fieldset><fieldset><legend>হিসাবের নিয়ম</legend>'+f('empty','বছরে কত মাস খালি থাকতে পারে',N0.empty,'মাস','max="11"')+f('exp','মেরামত, ট্যাক্স ও অন্য খরচ, ভাড়ার কত ভাগ',N0.exp,'%','max="90"')+f('goal','কত বছরে বাড়ির খরচ তুলতে চান',N0.goal,'বছর','min="1" max="99"')+'</fieldset>'; }
function rentInfo(t=totals()){ const n=filled(), on=C0.fl.map((id,i)=>id&&!N0.self[i]?id:null), fl=on.filter(Boolean), m=fl.reduce((s,id)=>s+rentOf(id),0), miss=[...new Set(fl.filter(id=>!rentSet(id)))], y=netYear(m), need=t.all/N0.goal/((12-N0.empty)*(1-N0.exp/100)), o=[];
  if (!fl.length) o.push('<p class="big">সব তলায় নিজেরা থাকলে ভাড়া আসবে না।</p>');
  else if (m>0) o.push(`<p class="big">মাসে মোট ভাড়া <b>${tk(m)}</b>। বাড়ির খরচ উঠতে লাগবে প্রায় <b>${yrs(t.all/y)}</b>।</p><p>খালি মাস ও অন্য খরচ বাদে বছরে হাতে থাকবে ${tks(y)}। বাড়ির মোট খরচ ${tks(t.all)}।</p>`);
  if (fl.length&&miss.length) o.push(`<p class="${m>0?'lose':'big'}">${miss.map(id=>byId[id].name).join(', ')}-এর ভাড়া ${m>0?'পুরো লেখা হয়নি, তাই হিসাব কম দেখাচ্ছে।':'উপরে লিখুন, তাহলে কত বছরে খরচ উঠবে দেখাবে।'}</p>`);
  if (fl.length) o.push(`<p>${num(N0.goal)} বছরে খরচ তুলতে মাসে মোট <b>${tk(Math.ceil(need/500)*500)}</b> ভাড়া দরকার, ভাড়ার প্রতি তলায় গড়ে ${tk(Math.ceil(need/fl.length/500)*500)}।${m>0?m>=need?' <span class="win">✓ এখনকার ভাড়ায় হবে</span>':` <span class="lose">✕ মাসে আরও ${tk(Math.ceil((need-m)/500)*500)} লাগবে</span>`:''}</p>`);
  o.push(`<h3>কোন তলা থেকে কত</h3><div class="scroll"><table><thead><tr><th>তলা</th><th>কী ভাড়া হবে</th><th>মাসে, টাকা</th></tr></thead><tbody>${C0.fl.map((id,i)=>id?`<tr><td>${FLN[i]}<br><span class="mut">${byId[id].name}</span><label class="ck"><input type="checkbox" data-self="${i}" ${N0.self[i]?'checked':''} aria-label="${FLN[i]}য় নিজেরা থাকব">নিজেরা থাকব</label></td><td>${N0.self[i]?'<span class="mut">ভাড়া ধরা হয়নি</span>':UNITS[id].map(([s,c],j)=>`${s}: ${num(c)} × ${N0.r[id+j]?num(N0.r[id+j]):'?'}`).join('<br>')+(!i&&N0.r.park?`<br>পার্কিং: ${num(N0.r.park)}`:'')}</td><td>${N0.self[i]?'০':rentOf(id)?num(rentOf(id)):'লেখা হয়নি'}</td></tr>`:'').reverse().join('')}</tbody></table></div>`);
  const k=n>1?n:5, cmp=['a','b'].map(id=>{ const f=C0.fl.map((_,i)=>i>=k?null:i?id:C0.fl[0]), c=costOf(f), r=rentOf(C0.fl[0])+(k-1)*rentOf(id); return {id,c,r,y:c/netYear(r)}; }), ready=rentSet('a')&&rentSet('b')&&N0.exp<100, best=Math.abs(cmp[0].y-cmp[1].y)<.03*Math.min(cmp[0].y,cmp[1].y)?null:cmp[0].y<cmp[1].y?'a':'b';
  o.push(`<h3>উপরে ভার্সন A না B, কোনটায় আগে টাকা ওঠে</h3>`+(ready?`<div class="scroll"><table><thead><tr><th>উপরের ${num(k-1)} তলায়</th><th>বাড়ির খরচ</th><th>মাসে ভাড়া</th><th>খরচ উঠবে</th></tr></thead><tbody>${cmp.map(q=>`<tr class="${q.id==best?'on':''}"><td>${byId[q.id].name}</td><td>${tks(q.c)}</td><td>${tk(q.r)}</td><td>${q.id==best?'✓ আগে: ':''}${yrs(q.y)}</td></tr>`).join('')}</tbody></table></div>${best?'':'<p><b>দুটোই প্রায় সমান সময় নেবে।</b></p>'}<p class="mut">সব তলা ভাড়া হবে ধরে, নিচতলায় ${byId[C0.fl[0]].name}।${rentSet(C0.fl[0])?'':' নিচতলার ভাড়া লেখা হয়নি, তাই ধরা নেই।'}</p>`:'<p class="mut">ভার্সন A ও B দুটোরই ভাড়া লিখলে এখানে তুলনা দেখাবে।</p>'));
  $('rOut').innerHTML=o.join(''); }
rentForm(); const rentSave=()=>jset('floorplan-rent',N0);
$('rForm').addEventListener('submit',e=>e.preventDefault());
$('rForm').addEventListener('input',e=>{ const k=e.target.dataset.rent; if(!k) return; const v=parseFloat(e.target.value), D={empty:[1,0,11],exp:[10,0,90],goal:[15,1,99]}[k]; if(D) N0[k]=Number.isFinite(v)?Math.min(D[2],Math.max(D[1],v)):D[0]; else if(v>0) N0.r[k.slice(2)]=Math.min(v,1e8); else delete N0.r[k.slice(2)]; rentSave(); rentInfo(); });
$('rForm').addEventListener('change',e=>{ const k=e.target.dataset.rent; if(k) e.target.value=(k[1]=='.'?N0.r[k.slice(2)]:N0[k])??''; });
$('rOut').addEventListener('change',e=>{ const i=e.target.dataset.self; if(i==null) return; N0.self[i]=e.target.checked?1:0; rentSave(); rentInfo(); $('rOut').querySelector(`[data-self="${i}"]`).focus({preventScroll:true}); });
/* ---------- প্রিন্ট / PDF ---------- */
const withMep=(e,s,f)=>{ const o=S.mep; S.mep={e,s}; try { return f(); } finally { S.mep=o; } };
function printPages(what,parts){ const t=totals(), out=[], page=(h,b,c='')=>out.push(`<div class="pg ${c}"><header><b>${h}</b><span>প্রাথমিক নকশা, কাজের আগে ইঞ্জিনিয়ার দিয়ে যাচাই করুন</span></header>${b}</div>`);
  const one=(p,where)=>{ const h=p.name+(where?' ('+where+')':'')+': ';
    if(parts.draw) { page(h+'মাপসহ নকশা',withMep(false,false,()=>svg(p,'draw',{dim:true}))); if(!parts.cost||what=='all') page(h+'ঘরের মাপ',roomTable(p),'two'); }
    [['e','ইলেকট্রিক্যাল','el'],['s','স্যানিটারি','sa']].forEach(([k,n,g])=>{ if(!parts[k]) return; withMep(k=='e',k=='s',()=>page(h+n,svg(p,'draw',{})+`<div class="lg">${legend(p)}</div>`)); page(h+n+', মালামাল',mepInfo(p,g,p)); });
    if(parts.cost&&what!='all') { const c=COST.floor(p); page(h+'ঘরের মাপ',roomTable(p),'two'); page(h+'মালামাল ও আনুমানিক খরচ',matTable(c.items)+`<p><b>এক তলার মোট: ${tk(planCost(p).all)}</b> (মাটির নিচের কাজ, ছাদ ও ৫% খুচরা খরচ বাদে)</p>`,'long'); } };
  if (what!='all') one(byId[what]); else { [...new Set(C0.fl.filter(Boolean))].forEach(id=>one(byId[id],C0.fl.map((f,i)=>f==id?FLN[i]:0).filter(Boolean).join(', ')));
    if(parts.cost) { page('তলা অনুযায়ী আনুমানিক খরচ',`<table class="nums">${floorTable(t)}</table>`,'long'); page('পুরো বাড়ির মালামাল',matTable(COST.merge(t.parts.map(x=>x.items)))+`<p><b>মোট, ৫% খুচরাসহ: ${tk(t.all)}</b>। পাইলিং, জমি, অনুমোদন ও সংযোগ ফি ধরা নেই।</p>${qText()?`<p>জিনিসের মান: ${qText()}।</p>`:''}`,'long'); } }
  return out.join(''); }
const matTable=items=>{ const m=new Map(); items.forEach(({id,q})=>m.set(id,(m.get(id)||0)+q)); return `<table class="cols"><thead><tr><th>জিনিস</th><th>পরিমাণ</th><th>দর</th><th>খরচ, টাকা</th></tr></thead><tbody>${[...m].map(([id,q])=>`<tr><td>${COST.RATES[id].n}${sure(id)?'':' *'}</td><td>${num(q)} ${COST.RATES[id].u}</td><td>${rate(id).toLocaleString('bn-BD')}</td><td>${num(q*rate(id))}</td></tr>`).join('')}</tbody></table><p>* চিহ্নের দর ধরে নেওয়া, দোকান বা মিস্ত্রির কাছে যাচাই করুন।</p>`; };
$('printBtn').addEventListener('click',()=>{ const d=$('prn'); $('pWhat').innerHTML=PLANS.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')+'<option value="all">খরচের পাতায় সাজানো পুরো বাড়ি</option>'; $('pWhat').value=C0.on?'all':S.id; if(S.mep.e) d.querySelector('[name=e]').checked=true; if(S.mep.s) d.querySelector('[name=s]').checked=true; d.showModal(); });
$('prn').addEventListener('close',async()=>{ const d=$('prn'); if(d.returnValue!='ok') return; const parts=Object.fromEntries([...d.querySelectorAll('input')].map(i=>[i.name,i.checked])); if(!Object.values(parts).some(Boolean)) return; $('print').innerHTML=printPages($('pWhat').value,parts); const old=document.title; document.title='বাড়ির নকশা, '+($('pWhat').value=='all'?'পুরো বাড়ি':byId[$('pWhat').value].name); await document.fonts?.ready; print(); document.title=old; });
/* ---------- পাশাপাশি তুলনা ---------- */
const V0={on:false,a:'a',b:'b'};
// ঘরের বাইরের দিকের জানালা: মাঝের বিন্দু, বাইরের দিক, চওড়া
function windowsOf(p,r){ const m=p.m, out=[]; m.ops.filter(o=>o.t=='win').forEach(o=>{ const [a,b,c,d]=o.r, x=(a+c)/2, y=(b+d)/2; r.rects.forEach(q=>{ const n=Math.abs(c-q[0])<.1&&y>q[1]&&y<q[3]?[-1,0]:Math.abs(a-q[2])<.1&&y>q[1]&&y<q[3]?[1,0]:Math.abs(d-q[1])<.1&&x>q[0]&&x<q[2]?[0,-1]:Math.abs(b-q[3])<.1&&x>q[0]&&x<q[2]?[0,1]:null; if(!n) return;
  const ox=x+n[0]*.8, oy=y+n[1]*.8; if(m.rooms.some(z=>z.k!='bal'&&z.rects.some(t=>ox>t[0]&&ox<t[2]&&oy>t[1]&&oy<t[3]))) return; out.push({x,y,n,w:Math.max(c-a,d-b),hi:o.hi}); }); }); return out; }
const roomArea=r=>r.rects.reduce((s,q)=>s+(q[2]-q[0])*(q[3]-q[1]),0);
function vsRows(p){ const by=k=>p.m.rooms.filter(r=>r.k==k), beds=by('bed').sort((a,b)=>roomArea(b)-roomArea(a)), sz=r=>{ const q=r.rects[0]; return `${r.n}: ${ft(q[2]-q[0])} × ${ft(q[3]-q[1])}, ${num(roomArea(r))} বর্গফুট`; }, sum=l=>l.reduce((s,r)=>s+roomArea(r),0), dark=[...by('kit'),...by('bath')].filter(r=>!windowsOf(p,r).length), c=planCost(p).all, sq=v=>num(v)+' বর্গফুট';
  return [['শোবার রুম',beds.length,num(beds.length)+'টি',1],['সবচেয়ে বড় রুম',roomArea(beds[0]),sz(beds[0]),1],['সবচেয়ে ছোট রুম',roomArea(beds.at(-1)),sz(beds.at(-1)),1],['সব রুম মিলে জায়গা',Math.round(sum(beds)),sq(sum(beds)),1],['টয়লেট',by('bath').length,num(by('bath').length)+'টি',1],['কিচেন',by('kit').length,num(by('kit').length)+'টি',1],[p.lvl=='u'?'কিচেনের জায়গা, ডাইনিংসহ':'কিচেনের মোট জায়গা',Math.round(sum(by('kit'))),sq(sum(by('kit'))),1],
    ...(p.lvl=='g'?[['পার্কিং',Math.round(sum(by('park'))),sq(sum(by('park'))),1]]:[['বারান্দা',by('bal').length,num(by('bal').length)+'টি',1],['আলাদা ভাড়াটিয়া',p.fam,num(p.fam)+'টি',0]]),['বাইরের জানালা নেই এমন কিচেন, টয়লেট',dark.length,dark.length?num(dark.length)+'টি':'একটিও না',-1],['এক তলার আনুমানিক খরচ',Math.round(c/1000),tks(c),-1],['প্রতি রুমে খরচ',Math.round(c/beds.length/1000),tks(c/beds.length),-1]]; }
function vsView(){ document.body.classList.add('vs'); const A=byId[V0.a], B=byId[V0.b], a=vsRows(A), b=vsRows(B); $('ttl').textContent='পাশাপাশি তুলনা'; $('sub').textContent='দুটি প্ল্যান বাছুন। সবুজ টিক মানে ওই দিকে এগিয়ে।';
  const sel=(k,cur)=>`<label>${k=='a'?'প্রথম':'দ্বিতীয়'} প্ল্যান <select data-vs="${k}">${PLANS.map(p=>`<option value="${p.id}" ${p.id==cur?'selected':''}>${p.name}</option>`).join('')}</select></label>`, fig=p=>`<figure>${withMep(false,false,()=>svg(p,'2d',{fur:true,big:1.4}))}<figcaption>${p.sub}</figcaption></figure>`;
  $('vs').innerHTML=`<div class="vsg">${sel('a',V0.a)}${sel('b',V0.b)}${fig(A)}${fig(B)}</div><table><thead><tr><th></th><th>${A.name}</th><th>${B.name}</th></tr></thead><tbody>${a.map(([n,v,s,dir],i)=>{ const [,w,q]=b[i], win=dir*(v-w), c=(x,on)=>`<td class="${on?'win':''}">${on?'✓ ':''}${x}</td>`; return `<tr><td>${n}</td>${c(s,win>0)}${c(q,win<0)}</tr>`; }).join('')}</tbody></table><p class="mut">খরচে মাটির নিচের কাজ ও ছাদ ধরা নেই।</p>`; }
$('vs').addEventListener('change',e=>{ const k=e.target.dataset.vs, o=k=='a'?'b':'a'; if(!k) return; V0[k]=e.target.value; if(byId[V0[o]].lvl!=byId[V0[k]].lvl||V0.a==V0.b) V0[o]=PLANS.find(p=>p.lvl==byId[V0[k]].lvl&&p.id!=V0[k]).id; vsHash(); vsView(); $('vs').querySelector(`[data-vs=${k}]`).focus(); });
const vsHash=()=>{ try { history.replaceState(null,'',`#cmp-${V0.a}-${V0.b}`); } catch {} };
$('vsBtn').addEventListener('click',()=>{ if(!C0.on&&!V0.on&&S.view!='all') { V0.a=S.id; if(byId[V0.b].lvl!=byId[S.id].lvl||V0.a==V0.b) V0.b=PLANS.find(p=>p.lvl==byId[S.id].lvl&&p.id!=S.id).id; } V0.on=true; C0.on=false; vsHash(); list(); all(true); if(innerWidth<900) document.querySelector('main').scrollIntoView(); });
/* ---------- ঘরের ভিতরে হাঁটা ---------- */
const W0={on:false,x:0,z:0,yaw:0,pitch:0,keys:new Set(),run:0,last:0}, EYE=5.2, inBox=(x,z,r,e=0)=>x>r[0]-e&&x<r[2]+e&&z>r[1]-e&&z<r[3]+e;
// দেয়াল, কলাম, আলমারি ও কিচেনের তাক আটকায়; দরজা দিয়ে যাওয়া যায়। সিঁড়িতে ওঠা যায় না
function free(p,x,z){ const m=p.m, B=.55, pass=m.ops.some(o=>{ if(o.t=='win'||o.t=='gate') return false; const [a,b,c,d]=o.r, H=c-a>d-b; return H?x>a+.35&&x<c-.35&&z>b-B-.1&&z<d+B+.1:z>b+.35&&z<d-.35&&x>a-B-.1&&x<c+B+.1; });
  if(!pass&&(!m.rooms.some(r=>r.k!='stair'&&r.rects.some(q=>inBox(x,z,q)))||m.walls.some(w=>inBox(x,z,w,B)))) return false; if(m.rooms.some(r=>r.k=='stair'&&r.rects.some(q=>inBox(x,z,q)))) return false;
  return !m.cols.some(c=>inBox(x,z,c,.45))&&!m.furn.some(f=>(f[0]=='ward'||f[0]=='counter'||f[0]=='table')?inBox(x,z,f.slice(1),.35):f[0]=='bed'?inBox(x,z,[f[1],f[2],f[1]+f[3],f[2]+6.5],.15):false); }
// ঘরের যে খালি জায়গা থেকে মাঝখানটা সবচেয়ে দূরে, সেখানে দাঁড়িয়ে মাঝের দিকে তাকায়
function spot(p,r){ const q=r.rects[0], cx=(q[0]+q[2])/2, cz=(q[1]+q[3])/2; let b=null; r.rects.forEach(t=>{ for(let x=t[0]+.6;x<t[2]-.5;x+=.3) for(let z=t[1]+.6;z<t[3]-.5;z+=.3) if(free(p,x,z)){ const d=Math.min(6.5,Math.hypot(x-cx,z-cz)); if(!b||d>b[0]+.01) b=[d,x,z]; } }); return b&&{x:b[1],z:b[2],yaw:Math.atan2(-(cx-b[1]),-(cz-b[2]))}; }
const walkRooms=p=>p.m.rooms.map((r,i)=>[r,i]).filter(([r])=>r.k!='stair'&&spot(p,r));
function walkTo(i){ const p=byId[S.id], s=spot(p,p.m.rooms[i]); if(!s) return; Object.assign(W0,s,{pitch:-.08}); walkHud(); G3.ask(); }
function walkHud(){ const p=byId[S.id], m=p.m, r=m.rooms.filter(r=>r.rects.some(q=>inBox(W0.x,W0.z,q))).sort((a,b)=>roomArea(a)-roomArea(b))[0], i=m.rooms.indexOf(r); if(r) { $('wName').textContent=r.n; if(document.activeElement!=$('wRoom')) $('wRoom').value=i; }
  const d=$('wDot'); d.style.left=(W0.x+3.4)/43.9*100+'%'; d.style.top=(W0.z+2.7)/29.5*100+'%'; d.style.transform=`translate(-50%,-50%) rotate(${-W0.yaw}rad)`; }
function walk(on){ if(on==W0.on) return; W0.on=on; W0.keys.clear(); document.body.classList.toggle('walk',on); if(on) S.sun.on=false; tools(); sunUI(); stage(true); }
function walkStart(){ const p=byId[S.id], h=p.m.rooms.findIndex(r=>r.k=='hall'); $('wMap').innerHTML=svg(p,'mini')+'<i id="wDot"></i>'; $('wRoom').innerHTML=walkRooms(p).map(([r,i])=>`<option value="${i}">${r.n}${p.m.rooms.filter(o=>o.n==r.n).length>1?' '+num(p.m.rooms.filter((o,k)=>o.n==r.n&&k<=i).length)+' নং':''}</option>`).join(''); const first=walkRooms(p).find(([r])=>r.k=='bed'); walkTo(first?first[1]:h); $('msg').textContent=slim()?'বোতাম চেপে হাঁটুন, পর্দায় টেনে চারদিকে তাকান':'তীর চিহ্ন বা W A S D চেপে হাঁটুন, টেনে চারদিকে তাকান'; const s=$('msg').textContent; setTimeout(()=>{ if($('msg').textContent==s) $('msg').textContent=''; },6000); }
function step(t){ if(!W0.on||!W0.keys.size) { W0.run=0; return; } const dt=Math.min(.05,(t-W0.last)/1000), k=c=>W0.keys.has(c)?1:0, turn=k('l')-k('r'), f=k('f')-k('b'), s=k('sr')-k('sl'), v=6*dt; W0.last=t; W0.yaw+=turn*1.9*dt; const p=byId[S.id], dx=(-Math.sin(W0.yaw)*f+Math.cos(W0.yaw)*s)*v, dz=(-Math.cos(W0.yaw)*f-Math.sin(W0.yaw)*s)*v;
  if(free(p,W0.x+dx,W0.z)) W0.x+=dx; if(free(p,W0.x,W0.z+dz)) W0.z+=dz; walkHud(); G3.ask(); W0.run=requestAnimationFrame(step); }
function press(c,on){ if(!W0.on) return; on?W0.keys.add(c):W0.keys.delete(c); if(on&&!W0.run) { W0.last=performance.now(); W0.run=requestAnimationFrame(step); } }
const KEYS={ArrowUp:'f',KeyW:'f',ArrowDown:'b',KeyS:'b',ArrowLeft:'l',ArrowRight:'r',KeyA:'sl',KeyD:'sr'};
addEventListener('keydown',e=>{ if(!W0.on||/SELECT|INPUT/.test(document.activeElement.tagName)) return; if(e.key=='Escape') return walk(false); const c=KEYS[e.code]; if(c) { e.preventDefault(); press(c,true); } }); addEventListener('keyup',e=>{ const c=KEYS[e.code]; if(c) press(c,false); }); addEventListener('blur',()=>W0.keys.clear());
$('wPad').addEventListener('pointerdown',e=>{ const b=e.target.closest('[data-go]'); if(!b) return; e.preventDefault(); b.setPointerCapture(e.pointerId); press(b.dataset.go,true); }); ['pointerup','pointercancel','lostpointercapture'].forEach(n=>$('wPad').addEventListener(n,e=>{ const b=e.target.closest('[data-go]'); if(b) press(b.dataset.go,false); })); $('wPad').addEventListener('contextmenu',e=>e.preventDefault());
$('wPad').addEventListener('click',e=>{ const b=e.target.closest('[data-go]'); if(b&&!e.detail) { press(b.dataset.go,true); setTimeout(()=>press(b.dataset.go,false),250); } });
$('wRoom').addEventListener('change',e=>{ walkTo(+e.target.value); e.target.blur(); }); $('wOut').addEventListener('click',()=>walk(false));
/* ---------- রোদ-ছায়া ---------- */
const DEC={jun:23.4,mar:0,dec:-23.4}, RAD=Math.PI/180;
// ঢাকার কাছাকাছি (23.8° উত্তর)। x = পূর্ব, z = দক্ষিণ, y = উপর; সূর্যের নিজস্ব সময় ধরে
function sunAt(h,m=S.sun.m){ const f=23.8*RAD, d=DEC[m]*RAD, H=15*(h-12)*RAD; return {x:-Math.cos(d)*Math.sin(H),z:-(Math.cos(f)*Math.sin(d)-Math.sin(f)*Math.cos(d)*Math.cos(H)),y:Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(H)}; }
const slabOver=p=>(p.lvl=='g'?byId.a.m:p.m).slab.concat([[14.8,-2.27,22.85,10.5]]);
// জানালা থেকে সূর্যের দিকে হাঁটা: নিজের বাড়ির দেয়াল বা উপরের ছাদে আটকায় কি না
function beam(p,w,s){ if(s.y<.07) return false; const L=Math.hypot(s.x,s.z); if((s.x*w.n[0]+s.z*w.n[1])/Math.max(L,1e-6)<.1) return false; const over=slabOver(p); let hit=0;
  for(const o of [-.3,0,.3]) for(const y0 of w.hi?[5.5,6.5]:[3.8,6]) { let ok=true; for(let t=.6;t<48;t+=.3){ const x=w.x+(w.n[0]?0:o*w.w)+s.x*t, z=w.y+(w.n[1]?0:o*w.w)+s.z*t, y=y0+s.y*t; if(y>=9.5) { ok=!over.some(r=>inBox(x,z,r)); break; } if(p.m.walls.some(q=>inBox(x,z,q))&&!p.m.ops.some(q=>q.t=='win'&&inBox(x,z,q.r)&&y>(q.hi?5:3)&&y<7)) { ok=false; break; } if(x<-12||x>50||z<-14||z>40) break; } hit+=ok; }
  return hit>=2; }
const lit=(p,r,h,m)=>windowsOf(p,r).some(w=>beam(p,w,sunAt(h,m)));
function sunHours(p,r,m){ const t=[0,0,0]; for(let h=6;h<18;h+=.25) if(lit(p,r,h+.125,m)) t[h<11?0:h<14?1:2]+=.25; return t; }
const clock=h=>{ const H=Math.floor(h+1e-6), n=h<11?'সকাল':h<15?'দুপুর':h<17.5?'বিকাল':'সন্ধ্যা', q=(H-1)%12+1, mm=Math.round((h-H)*60); return `${n} ${num(q)}${mm?':'+num(mm):''}টা`.replace(/:(\S+)টা/,':$1'); };
let sunTick=0;
function sunUI(){ const on=S.sun.on&&!C0.on&&!V0.on&&(S.view=='3d'||S.view=='all'); $('sun').hidden=!on; if(!on) { cancelAnimationFrame(sunTick); sunTick=0; $('sPlay').textContent='▶ সারা দিন দেখুন'; return; } $('sTime').value=S.sun.h; $('sMon').value=S.sun.m; $('sLab').textContent=clock(S.sun.h); sunRooms(); }
function sunRooms(){ const el=$('sRooms'); if(S.view!='3d') { el.innerHTML='কোন রুমে কতক্ষণ রোদ, দেখতে একটি তলার ৩ডি খুলুন।'; return; } const p=byId[S.id], k=p.id+S.sun.m; if(S.sun.k!=k) { S.sun.k=k; S.sun.list=p.m.rooms.filter(r=>r.k=='bed'||r.k=='kit').map(r=>[r,sunHours(p,r,S.sun.m)]); }
  el.innerHTML=S.sun.list.map(([r,t])=>{ const s=t[0]+t[1]+t[2], when=['সকালে','দুপুরে','বিকালে'].filter((_,i)=>t[i]>=.5).join(', '); return `<li class="${lit(p,r,S.sun.h,S.sun.m)?'lit':''}"><b>${r.n}</b> ${s<.5?'সরাসরি রোদ প্রায় নেই':`${s>8?'প্রায় সারা দিন, ':''}${num(Math.round(s*2)/2)} ঘণ্টা${s>8?'':', '+(when||'অল্প করে')}`}</li>`; }).join(''); }
function sunLight(){ const L=G3.sun, on=S.sun.on&&!C0.on; if(!on||W0.on) { L.position.set(-45,80,55); L.target.position.set(18,10,12); L.intensity=2.3; L.color.set(0xfff3df); G3.hemi.intensity=W0.on?2.5:1.7; G3.sc.background.set(0xdbe7ec); return; }
  const s=sunAt(S.sun.h), up=Math.max(0,s.y), low=Math.min(1,up/.5), y=S.view=='all'?22:0; L.target.position.set(18,y,12); L.position.set(18+s.x*105,y+Math.max(s.y,.02)*105,12+s.z*105); L.intensity=up<.01?0:2.2+2.4*low; L.color.set(0xff9a4d).lerp(new THREE.Color(0xfff6e6),low); G3.hemi.intensity=.95+.45*low; G3.sc.background.set(0xe9b48c).lerp(new THREE.Color(0xdbe7ec),low); }
// দেয়াল কাটা দেখালেও ছায়া পড়বে পুরো উঁচু দেয়াল ও ছাদের
function shades(g,p){ const q=new THREE.Group(), m=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}); floor3(q,p,0,{h:9.5}); slabOver(p).forEach(r=>G3.B(q,...r,9.5,10,0xffffff)); q.traverse(o=>{ if(o.isMesh) { if(!o.castShadow) o.visible=false; o.material=m; o.receiveShadow=false; } }); g.add(q); }
const sunMove=h=>{ S.sun.h=h; $('sTime').value=h; $('sLab').textContent=clock(h); if(S.view=='3d') sunRooms(); if(G3) { sunLight(); G3.ask(); } };
$('sTime').addEventListener('input',e=>sunMove(+e.target.value)); $('sMon').addEventListener('change',e=>{ S.sun.m=e.target.value; sunMove(S.sun.h); });
$('sPlay').addEventListener('click',()=>{ if(sunTick) { cancelAnimationFrame(sunTick); sunTick=0; $('sPlay').textContent='▶ সারা দিন দেখুন'; return; } $('sPlay').textContent='❚❚ থামান'; let a=null, from=S.sun.h>17.4?6.5:S.sun.h; const go=t=>{ a??=t; const h=from+(t-a)/1000*1.1; if(h>=17.75) { sunMove(17.75); sunTick=0; $('sPlay').textContent='▶ সারা দিন দেখুন'; return; } sunMove(Math.round(h*20)/20); sunTick=requestAnimationFrame(go); }; sunTick=requestAnimationFrame(go); });
/* ---------- মাপার ফিতা ---------- */
const R0={on:false,a:null,b:null,done:[]};
// দেয়াল বা কলামের কিনারা কাছে থাকলে ঠিক সেখানে বসে
function edge(p,x,z,to){ const near=Math.min(.7,14/($('paper').firstElementChild.getBoundingClientRect().width/$('paper').firstElementChild.viewBox.baseVal.width*K)), snap=(v,i,o)=>{ let b=null; [...p.m.walls,...p.m.cols].forEach(r=>{ if(o<r[1-i]-.4||o>r[3-i]+.4) return; const inside=to&&r[i+2]-r[i]<1.6&&v>=r[i]-.02&&v<=r[i+2]+.02; (inside?[to[i]>v?r[i+2]:r[i]]:[r[i],r[i+2]]).forEach(e=>{ const d=inside?0:Math.abs(e-v); if(d<near&&(!b||d<b[0])) b=[d,e]; }); }); return b?b[1]:v; }; return [snap(x,0,z),snap(z,1,x)]; }
function tapeAt(e){ const s=$('paper').firstElementChild, q=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [q.x/K-OX,q.y/K-OY]; }
// দুই প্রান্ত একে অন্যের দিক দেখে বসে
const span=(a,b)=>{ const p=byId[S.id], d=square(a,b), A=edge(p,...a,d), B=edge(p,...d,a); return d[0]==a[0]?[[A[0],A[1]],[A[0],B[1]]]:d[1]==a[1]?[[A[0],A[1]],[B[0],A[1]]]:[A,B]; };
// প্রায় সোজা টানলে পুরো সোজা
const square=(a,b)=>{ const dx=Math.abs(a[0]-b[0]), dz=Math.abs(a[1]-b[1]); return dx<dz*.15?[a[0],b[1]]:dz<dx*.15?[b[0],a[1]]:b; };
function tapeDraw(){ const s=$('paper').firstElementChild; if(!s) return; s.querySelector('#tape')?.remove(); if(!R0.on) return; const g=document.createElementNS('http://www.w3.org/2000/svg','g'); g.id='tape'; const z=s.viewBox.baseVal.width/s.getBoundingClientRect().width, P=q=>[(q[0]+OX)*K,(q[1]+OY)*K];
  g.innerHTML=[...R0.done,...(R0.a?[R0.b?span(R0.a,R0.b):[edge(byId[S.id],...R0.a),edge(byId[S.id],...R0.a)]]:[])].map(([a,b])=>{ const [x,y]=P(a), [u,v]=P(b), d=Math.hypot(a[0]-b[0],a[1]-b[1]), n=Math.hypot(u-x,v-y)||1, ox=-(v-y)/n*16*z, oy=(u-x)/n*16*z; return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="#fff" stroke-width="${6*z}"/><line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="#0b57c4" stroke-width="${2.6*z}"/>${[[x,y],[u,v]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${5*z}" fill="#0b57c4" stroke="#fff" stroke-width="${1.6*z}"/>`).join('')}${d>.04?`<text x="${(x+u)/2+Math.abs(ox)}" y="${(y+v)/2-Math.abs(oy)}" font-size="${17*z}" font-weight="800" text-anchor="${Math.abs(ox)>Math.abs(oy)?'start':'middle'}" dominant-baseline="central" fill="#0b57c4" paint-order="stroke" stroke="#fff" stroke-width="${5*z}">${ft(d)}</text>`:''}`; }).join(''); s.append(g); }
const tapeSay=()=>$('msg').textContent=!R0.on?'':R0.a?'এবার অন্য প্রান্তে চাপুন':R0.done.length?'আরেকটি মাপতে শুরুর জায়গায় চাপুন':'যেখান থেকে মাপবেন সেখানে চাপুন, তারপর অন্য প্রান্তে';
function tape(on){ Object.assign(R0,{on,a:null,b:null,done:[]}); $('paper').classList.toggle('tape',on); tapeDraw(); tapeSay(); tools(); }
$('paper').addEventListener('click',e=>{ if(!R0.on||R0.moved) return; const q=tapeAt(e); if(!R0.a) R0.a=q; else { const [a,b]=span(R0.a,q); if(Math.hypot(b[0]-a[0],b[1]-a[1])>.08) R0.done.push([a,b]); R0.a=R0.b=null; } tapeDraw(); tapeSay(); });
$('paper').addEventListener('pointerdown',e=>{ R0.moved=false; R0.p=[e.clientX,e.clientY]; }); $('paper').addEventListener('pointermove',e=>{ if(R0.p&&e.buttons&&Math.hypot(e.clientX-R0.p[0],e.clientY-R0.p[1])>8) R0.moved=true; if(R0.on&&R0.a&&e.pointerType=='mouse'&&!e.buttons) { R0.b=tapeAt(e); tapeDraw(); } });
addEventListener('keydown',e=>{ if(e.key=='Escape'&&R0.on) { if(R0.a) { R0.a=R0.b=null; tapeDraw(); tapeSay(); } else tape(false); } });
const on=(id,f)=>$(id).addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) f(b.dataset.k,b); });
on('cats',k=>{ S.cat=k; list(); $('cats').querySelector(`[data-k=${k}]`).focus(); });
on('list',(k,b)=>{ if(b.dataset.star) return star(b.dataset.star); C0.on=V0.on=false; pick(k); document.querySelectorAll('#list .card').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k)); setHash(); all(false); });
on('views',k=>{ S.view=k; S.zoom=1; setHash(); all(true); $('views').querySelector(`[data-k="${k}"]`).focus(); });
on('tools',k=>{ const three=S.view=='3d'||S.view=='all'; if(k=='walk') return walk(true); if(k=='tape') return tape(!R0.on); if(k=='wipe') { R0.done=[]; R0.a=R0.b=null; tapeDraw(); return tapeSay(); }
  if (!three) { const b=$('paper').getBoundingClientRect(); zoomAt(k=='fit'?.01:k=='in'?1.35:1/1.35,b.left+b.width/2,b.top+b.height/2); return; } if(!G3) return; const v=G3.v;
  if (k=='full') { S.full=!S.full; tools(); build3(false); } else if (k=='in'||k=='out') G3.zoom(k=='in'?.8:1.25);
  else if (k=='cor') build3(true); else if (k=='top') { Object.assign(v,{az:0,el:1.55,d:62}); G3.ask(); } else if (k=='road') { Object.assign(v,{az:-Math.PI/2,el:.12,d:125}); v.t.set(17,26,12); G3.ask(); } });
$('tools').addEventListener('change',e=>{ const t=e.target; if(t.id=='sunOn') { S.sun.on=t.checked; $('msg').textContent=''; sunUI(); if(G3) build3(S.view=='3d'); } else if(t.id=='mepE'||t.id=='mepS') { S.mep[t.id=='mepE'?'e':'s']=t.checked; setHash(); key(); info(); stage(false); } else if(t.id=='dim'||t.id=='fur') { S[S.view][t.id]=t.checked; stage(); } else { if(t.id=='theme') S.theme=t.value; else if(t.id=='topf') S.top=+t.value; else if(t.id=='fl0') { setGround(t.value); tools(); $('fl0').focus(); } else S.fl[+t.dataset.fl]=t.value; key(); info(); if(G3) build3(false); } });
addEventListener('storage',e=>{ if(e.key==FAV||e.key===null) { fav=readFav(); list(); } }); addEventListener('hashchange',route); let wasSlim=slim(); new ResizeObserver(()=>{ if(slim()!=wasSlim) { wasSlim=slim(); if(!$('paper').hidden) stage(); } fit(); }).observe($('paper'));
{ const e=$('paper'); let gap=0, d=null;
  const two=t=>[Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2];
  e.addEventListener('touchstart',q=>{ if(q.touches.length==2) gap=two(q.touches)[0]; },{passive:true}); e.addEventListener('touchmove',q=>{ if(q.touches.length!=2) return; q.preventDefault(); const [g,x,y]=two(q.touches); if(gap) zoomAt(g/gap,x,y); gap=g; },{passive:false});
  e.addEventListener('wheel',q=>{ if(!q.ctrlKey) return; q.preventDefault(); zoomAt(Math.exp(-q.deltaY*.004),q.clientX,q.clientY); },{passive:false});
  e.addEventListener('pointerdown',q=>{ if(q.pointerType=='mouse'&&!q.button) d=[q.clientX+e.scrollLeft,q.clientY+e.scrollTop]; }); addEventListener('pointermove',q=>{ if(!d) return; e.classList.add('pan'); e.scrollLeft=d[0]-q.clientX; e.scrollTop=d[1]-q.clientY; }); addEventListener('pointerup',()=>{ d=null; e.classList.remove('pan'); }); }
grids(); route();
}
