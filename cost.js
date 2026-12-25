/* আনুমানিক খরচ। plans.js-এর দেয়াল, দরজা, জানালা ও mep.js-এর লাইন মেপে মালামাল বের করা হয়, তারপর দর দিয়ে গুণ।
   দর বদলালে শুধু RATES বদলান। src:1 = ডিসেম্বর ২০২৬-এর বাজারদর থেকে, src:0 = ধরে নেওয়া দর। মাপ ফুটে, টাকা BDT */
var COST = (() => {
const GROUPS = {st:'কাঠামো (রড, ঢালাই)',wl:'ইটের দেয়াল ও প্লাস্টার',fi:'দরজা, জানালা, টাইলস, রং',el:'ইলেকট্রিক্যাল',sa:'স্যানিটারি',lb:'নির্মাণ মজুরি'};
const RATES = {
  rod:{n:'রড',u:'কেজি',r:92,src:1}, cem:{n:'সিমেন্ট (ঢালাই, গাঁথুনি, প্লাস্টার)',u:'বস্তা',r:540,src:1}, brick:{n:'ইট, ১ নম্বর',u:'টি',r:13.5,src:1}, stone:{n:'পাথর',u:'ঘনফুট',r:215,src:1}, sandc:{n:'মোটা বালু',u:'ঘনফুট',r:39,src:1}, sandf:{n:'চিকন বালু',u:'ঘনফুট',r:20,src:1}, wire:{n:'বাঁধার তার',u:'কেজি',r:170,src:1},
  door:{n:'রুমের দরজা, চৌকাঠসহ',u:'টি',r:15000,src:1}, pvc:{n:'বাথের প্লাস্টিক দরজা',u:'টি',r:4500,src:1}, thai:{n:'থাই জানালা',u:'বর্গফুট',r:480,src:1}, grill:{n:'জানালার গ্রিল',u:'বর্গফুট',r:180,src:0}, rail:{n:'বারান্দার রেলিং',u:'ফুট',r:700,src:0}, gate:{n:'পার্কিংয়ের গেট',u:'বর্গফুট',r:650,src:0},
  ftile:{n:'মেঝের টাইলস',u:'বর্গফুট',r:90,src:1}, wtile:{n:'দেয়ালের টাইলস',u:'বর্গফুট',r:80,src:1}, tlab:{n:'টাইলসের মজুরি ও মসলা',u:'বর্গফুট',r:45,src:0}, top:{n:'কিচেনের পাথরের তাক',u:'বর্গফুট',r:750,src:0}, pin:{n:'ভিতরের রং, পুটি ও মজুরি',u:'বর্গফুট',r:30,src:0}, pout:{n:'বাইরের রং ও মজুরি',u:'বর্গফুট',r:28,src:0}, terr:{n:'ছাদের পানিরোধী ঢালাই',u:'বর্গফুট',r:70,src:0},
  w15:{n:'তার 1.5 rm (বাতি, ফ্যান)',u:'মিটার',r:51,src:1}, w25:{n:'তার 2.5 rm (সকেট, বোর্ড)',u:'মিটার',r:81.5,src:1}, w4:{n:'তার 4 rm (এসি, গিজার, পাওয়ার)',u:'মিটার',r:127,src:1}, w6:{n:'তার 6 rm (মিটার থেকে DB)',u:'মিটার',r:189,src:1}, cond:{n:'তারের পাইপ',u:'ফুট',r:14,src:0},
  light:{n:'LED বাতি, হোল্ডারসহ',u:'টি',r:300,src:0}, fan:{n:'সিলিং ফ্যান',u:'টি',r:3200,src:0}, ex:{n:'এগজস্ট ফ্যান',u:'টি',r:1500,src:0}, sb:{n:'সুইচ বোর্ড',u:'টি',r:800,src:0}, sock:{n:'সকেট, 5A',u:'টি',r:220,src:0}, pow:{n:'পাওয়ার সকেট, 15A',u:'টি',r:350,src:0}, ac:{n:'এসি পয়েন্ট (এসি ছাড়া)',u:'টি',r:700,src:0}, gey:{n:'গিজার পয়েন্ট (গিজার ছাড়া)',u:'টি',r:450,src:0},
  db:{n:'ডিস্ট্রিবিউশন বোর্ড, ব্রেকারসহ',u:'টি',r:6500,src:0}, mdb:{n:'মেইন বোর্ড, ব্রেকারসহ',u:'টি',r:15000,src:0}, meter:{n:'মিটার বোর্ড',u:'টি',r:6000,src:0}, pump:{n:'পাম্পের সুইচ',u:'টি',r:2500,src:0}, bell:{n:'কলিং বেল',u:'টি',r:600,src:0}, elab:{n:'ইলেকট্রিক মিস্ত্রির মজুরি',u:'পয়েন্ট',r:250,src:0},
  wc:{n:'কমোড, ফ্ল্যাশসহ',u:'টি',r:9000,src:0}, basin:{n:'বেসিন',u:'টি',r:2850,src:1}, sink:{n:'কিচেন সিংক',u:'টি',r:2900,src:1}, sh:{n:'শাওয়ার, কলসহ',u:'সেট',r:3500,src:0}, tap:{n:'কল',u:'টি',r:1000,src:0}, ft:{n:'ফ্লোর ট্র্যাপ',u:'টি',r:300,src:0},
  p4:{n:'পাইপ 4" (পায়খানা)',u:'ফুট',r:105,src:1}, p3:{n:'পাইপ 3" (ময়লা পানি)',u:'ফুট',r:65,src:1}, pw:{n:'পানির পাইপ',u:'ফুট',r:40,src:0}, fit:{n:'পাইপের জোড়া ও আঠা',u:'ফুট',r:25,src:0}, ic:{n:'ইন্সপেকশন পিট',u:'টি',r:4000,src:0}, slab:{n:'স্যানিটারি মিস্ত্রির মজুরি',u:'বাথ/কিচেন',r:7000,src:0},
  sep:{n:'সেপটিক ট্যাংক',u:'টি',r:180000,src:0}, ug:{n:'মাটির নিচে পানির ট্যাংক',u:'টি',r:130000,src:0}, motor:{n:'পানির পাম্প',u:'টি',r:15000,src:0}, tank:{n:'ছাদের পানির ট্যাংক, 2000 লিটার',u:'টি',r:20000,src:0},
  lab:{n:'রাজ, রড ও সেন্টারিং মজুরি',u:'বর্গফুট',r:330,src:0}, flab:{n:'ফাউন্ডেশনের ঢালাই মজুরি',u:'ঘনফুট',r:70,src:0}, dig:{n:'মাটি কাটা ও ভরাট',u:'ঘনফুট',r:14,src:0}
};
// জিনিসের মান: [কম দাম, ভালো] দর; মাঝারি = উপরের RATES। দরজা, টাইলস, কমোডের সীমা ডিসেম্বর ২০২৬-এর অনলাইন দর দেখে, বাকিগুলো ধরে নেওয়া
const QUAL=[
  {k:'door',n:'দরজা',ids:{door:[9000,30000],pvc:[3500,7500]},d:['ফ্লাশ দরজা, মেহগনি চৌকাঠ','কাঠের দরজা, চৌকাঠসহ','সেগুন কাঠের দরজা ও চৌকাঠ']},
  {k:'win',n:'জানালা, গ্রিল ও রেলিং',ids:{thai:[380,650],grill:[150,250],rail:[500,1100]},d:['পাতলা ফ্রেম ও কাচ','সাধারণ থাই জানালা','মোটা ফ্রেম, রঙিন কাচ, নকশার গ্রিল']},
  {k:'tile',n:'টাইলস',ids:{ftile:[60,150],wtile:[55,130]},d:['দেশি সিরামিক','ভালো দেশি টাইলস','পোরসেলিন, চকচকে পালিশ']},
  {k:'top',n:'কিচেনের তাক',ids:{top:[500,1100]},d:['সাধারণ মার্বেল','গ্রানাইট','মোটা ভালো গ্রানাইট']},
  {k:'paint',n:'রং',ids:{pin:[22,45],pout:[20,42]},d:['ডিস্টেম্পার, সাধারণ বাইরের রং','প্লাস্টিক পেইন্ট','ধোয়া যায় এমন দামি রং']},
  {k:'bath',n:'বাথ ও কিচেনের ফিটিংস',ids:{wc:[6000,18000],basin:[2000,6500],sink:[2000,6000],sh:[2200,8000],tap:[600,2200]},d:['সাধারণ দেশি কমোড ও কল','মাঝারি দেশি ব্র্যান্ড','এক পিসের কমোড, ভারী কল']},
  {k:'elec',n:'বাতি, ফ্যান ও সুইচ',ids:{light:[200,500],fan:[2500,4500],ex:[1100,2500],sb:[550,1400],sock:[150,380],pow:[250,550]},d:['সাধারণ দেশি','ভালো দেশি ব্র্যান্ড','দামি সুইচ, কম বিদ্যুতের ফ্যান']}
];
const T=.42, WH=8.5, sum=(l,f)=>l.reduce((s,q)=>s+f(q),0), inR=(x,y,r)=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3];
const bag = () => { const m=new Map(), add=(g,id,q)=>{ if(!RATES[id]) throw Error('দর নেই '+id); if(q>0) m.set(g+' '+id,(m.get(g+' '+id)||0)+q); };
  // ঢালাই 1:1.5:3, প্রতি ১০০ ঘনফুটে; kg = প্রতি ঘনফুটে রড
  add.conc=(v,kg)=>{ v*=1.03; add('st','cem',v*.224); add('st','sandc',v*.42); add('st','stone',v*.84); add('st','rod',v*kg); add('st','wire',v*kg*.01); };
  add.brick=v=>{ add('wl','brick',v*12); add('wl','cem',v*.047); add('wl','sandf',v*.29); };
  add.plas=(a,thick)=>{ add('wl','cem',a*(thick?.0145:.008)); add('wl','sandf',a*(thick?.072:.05)); };
  add.items=()=>[...m].map(([k,q])=>{ const [g,id]=k.split(' '); return {g,id,q}; }); return add; };
// ক্ষেত্রগুলোর মিলিত মাপ: একটার উপর আরেকটা পড়লেও একবারই গোনে
function sweep(m, f) { const u=i=>[...new Set([...m.walls,...m.cols,...m.ops.map(o=>o.r),...m.rooms.flatMap(r=>r.rects)].flatMap(r=>[r[i],r[i+2]]))].sort((a,b)=>a-b), X=u(0), Y=u(1);
  for(let i=1;i<X.length;i++) for(let j=1;j<Y.length;j++){ const x=(X[i]+X[i-1])/2, y=(Y[j]+Y[j-1])/2, a=(X[i]-X[i-1])*(Y[j]-Y[j-1]); if(a>1e-9) f(x,y,a); } }
const len=q=>q.slice(1).reduce((s,b,i)=>s+Math.abs(b[0]-q[i][0])+Math.abs(b[1]-q[i][1]),0), ra=r=>(r[2]-r[0])*(r[3]-r[1]);
const slabArea=m=>sum(m.slab,ra), BEAM=230; // বিম: ৩ সারি পূর্ব-পশ্চিম, ৪ লাইন উত্তর-দক্ষিণ, আর বারান্দার কিনারা; 10"×18"
const BSEC=.9, COLA=sum(PLANS[0].m.cols,ra);
const cache=new Map();
function floor(p) { if(cache.has(p.id)) return cache.get(p.id);
  const m=p.m, g=p.lvl=='g', add=bag(), M=MEP(p); let vol=0, ext=0, area=0;
  sweep(m,(x,y,a)=>{ const w=m.walls.filter(w=>inR(x,y,w)), c=m.cols.some(c=>inR(x,y,c)); if(w.length||c||m.rooms.some(r=>r.rects.some(q=>inR(x,y,q)))) area+=a; if(!w.length||c) return;
    const o=m.ops.find(o=>inR(x,y,o.r)), h=WH-(o?(o.t=='win'?(o.hi?2:4):o.t=='gate'?8:7):0); vol+=a*h; if(w.some(q=>q[4])) ext+=a*h; });
  const by=k=>m.rooms.filter(r=>r.k==k), ar=l=>sum(l,r=>sum(r.rects,ra)), w=o=>Math.max(o.r[2]-o.r[0],o.r[3]-o.r[1]);
  // কাঠামো
  add.conc(COLA*10,6.5); add.conc(75,2.6); add.conc(sum(m.ops,o=>(w(o)+1)*T*.5),2.2);
  if (g) { const f=area; add('st','brick',f*3); add('st','sandf',f*.6); add('st','cem',f*.25*.17); add('st','sandc',f*.25*.45); add('st','stone',f*.25*.9); }
  else { add.conc(slabArea(m)*5/12,2.2); add.conc(BEAM*BSEC,4.2); }
  // দেয়াল
  add.brick(vol); const out=ext/T, inn=2*vol/T-out, ceil=ar(m.rooms.filter(r=>r.k!='bal'||1)); add.plas(out,1); add.plas(inn+ceil*1.1);
  // ফিনিশিং
  const at=(x,y)=>m.rooms.filter(r=>r.rects.some(q=>inR(x,y,q))), ds=m.ops.filter(o=>o.t=='door'), wet=ds.filter(o=>{ const h=o.r[2]-o.r[0]>o.r[3]-o.r[1], x=(o.r[0]+o.r[2])/2, y=(o.r[1]+o.r[3])/2; return (h?[...at(x,y-.7),...at(x,y+.7)]:[...at(x-.7,y),...at(x+.7,y)]).some(r=>r.k=='bath'); }), win=sum(m.ops.filter(o=>o.t=='win'),o=>w(o)*(o.hi?2:4));
  add('fi','door',ds.length-wet.length); add('fi','pvc',wet.length); add('fi','thai',win); add('fi','grill',win); add('fi','rail',sum(m.rails,r=>len([[r[0],r[1]],[r[2],r[3]]]))); add('fi','gate',sum(m.ops.filter(o=>o.t=='gate'),o=>w(o)*8));
  const cs=m.furn.filter(f=>f[0]=='counter').map(f=>[f[3]-f[1],f[4]-f[2]]), ft=ar(m.rooms.filter(r=>r.k!='park'&&r.k!='stair'))+(8*11), wt=sum(by('bath'),r=>{ const q=r.rects[0]; return 2*(q[2]-q[0]+q[3]-q[1])*7-2.4*7; })+sum(cs,([a,b])=>(a+b)*2.5);
  add('fi','ftile',ft*1.07); add('fi','wtile',wt*1.07); add('fi','tlab',ft+wt); add('fi','top',sum(cs,([a,b])=>a*b)); add('fi','pin',inn+ceil-wt); add('fi','pout',out);
  // ইলেকট্রিক্যাল: লাইনের দৈর্ঘ্য + ওঠানামা
  const type=new Map(M.el.sym.map(q=>[q[1]+','+q[2],q[0]])), mt=.3048; let pipe=0;
  M.el.wire.forEach(([a,b])=>{ const t=type.get(b[0]+','+b[1]), big=['ac','gey','pow'].includes(t), l=len([a,b])+5+(t=='sock'?6:big?3:0); pipe+=l; add('el',big?'w4':t=='sock'?'w25':'w15',l*(big||t=='sock'?3:2)*mt); });
  M.el.run.forEach(q=>{ const l=len(q)+1; pipe+=l; add('el','w25',l*3*mt); }); const db=M.n('db'); add('el','w6',db*40*3*mt); add('el','cond',pipe+db*40);
  let pts=0; ['light','fan','ex','sb','sock','pow','ac','gey','db','mdb','meter','pump','bell'].forEach(t=>{ add('el',t,M.n(t)); pts+=M.n(t); }); add('el','elab',pts);
  // স্যানিটারি: খাড়া পাইপ প্রতি তলায় ১০ ফুট
  const P=t=>sum(M.sa.pipe.filter(q=>q[0]==t),q=>len(q[1])), F=t=>m.furn.filter(f=>f[0]==t).length, p4=P('sp')+P('main')+M.n('sp')*10, p3=P('wp')+M.n('wp')*10, pw=P('cw')+(M.n('cw')+M.n('rise'))*10, nb=by('bath').length, nk=by('kit').length;
  add('sa','wc',F('wc')); add('sa','basin',F('basin')); add('sa','sink',M.n('sink')); add('sa','sh',M.n('sh')); add('sa','tap',F('basin')+F('wc')+M.n('sink')); add('sa','ft',M.n('ft')); add('sa','p4',p4); add('sa','p3',p3); add('sa','pw',pw); add('sa','fit',p4+p3+pw); add('sa','ic',M.n('ic')); add('sa','slab',nb+nk*.4);
  add('lb','lab',area*(g?.75:1)); // নিচতলায় ছাদ ঢালাই নেই, সেটা উপরের তলায় ধরা
  const r={area,items:add.items()}; cache.set(p.id,r); return r; }
// ভিত্তি: ১১টি ফুটিং 7'×7'×1.5', মাটির নিচের কলাম আর গ্রেড বিম। সব সময় ৫ তলার জন্য
function base() { const a=bag(), ft=11*7*7*1.5, col=COLA*5, gb=214*10/12*1.5; a.conc(ft,2); a.conc(col,6.5); a.conc(gb,4.2); a('lb','dig',11*9*9*6.5+214*2*2); a('lb','flab',ft+col+gb); a('sa','sep',1); a('sa','ug',1); a('sa','motor',1); return {area:0,items:a.items()}; }
// ছাদ: সবচেয়ে উপরের তলার মাপে ঢালাই, প্যারাপেট, সিঁড়িঘর ও ট্যাংক
function roof(p) { const a=bag(), m=p.m, s=p.lvl=='g'?PLANS[0].m.R*24.92:slabArea(m), sh=8.05*13.5; a.conc((s+sh)*5/12,2.2); a.conc(BEAM*BSEC,4.2);
  const par=p.lvl=='g'?127*T*3:sum(m.par,ra)*3, hut=43*T*7.5, v=par+hut; a.brick(v); a.plas(2*v/T,1); a('fi','pout',2*v/T); a('fi','terr',s); a('fi','door',1); a('sa','tank',1); a('sa','pw',45); a('lb','lab',(s+sh)*.55); return {area:0,items:a.items()}; }
const price=(rates,items)=>{ const t={all:0}; Object.keys(GROUPS).forEach(g=>t[g]=0); items.forEach(({g,id,q})=>{ const c=q*(rates[id]??RATES[id].r); t[g]+=c; t.all+=c; }); return t; };
const merge=l=>{ const m=new Map(); l.flat().forEach(({g,id,q})=>{ const k=g+' '+id, o=m.get(k); o?o.q+=q:m.set(k,{g,id,q}); }); return [...m.values()]; };
// fl: নিচতলা থেকে উপরে, খালি তলা null
function building(fl, byId) { const ps=fl.filter(Boolean).map(i=>byId[i]), n=['নিচতলা','১ম তলা','২য় তলা','৩য় তলা','৪র্থ তলা'];
  return [{k:'base',n:'মাটির নিচের কাজ',...base()},...ps.map((p,i)=>({k:'f'+i,n:n[i],p,...floor(p)})),{k:'roof',n:'ছাদ',...roof(ps[ps.length-1])}]; }
return {GROUPS,RATES,QUAL,EXTRA:.05,floor,base,roof,price,merge,building};
})();
if (typeof module!='undefined') module.exports=COST;
