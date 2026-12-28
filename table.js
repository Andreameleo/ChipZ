/* ---------- tavolo: motore, bot e coach. Importi in fiches intere, mostrati in BB ---------- */
const ORD=`AA KK QQ JJ TT 99 88 AKs AQs AJs 77 KQs AKo ATs KJs AQo 66 A9s QJs A8s KTs A7s AJo QTs K9s ATo A5s A6s 55 KQo A4s KJo JTs A3s A9o K8s Q9s K7s KTo J9s A2s QJo A8o K6s 44 A7o QTo Q8s T9s A5o K5s K9o A6o K4s A4o K3s JTo Q7s J8s K2s K8o A3o Q6s T8s K7o Q9o A2o J7s 33 Q5s 98s Q4s K6o J9o Q3s Q8o J6s T7s K5o 97s T9o J5s 22 Q2s 87s K4o K3o J4s T6s J8o T8o Q6o Q7o J3s 86s K2o Q5o 96s J7o T5s J2s 76s 98o Q4o T4s Q3o 95s T3s 97o J6o 75s T7o Q2o T2s 65s J5o 85s J4o 94s 87o T6o 93s 54s 92s J3o 84s J2o 86o 64s 96o 74s 76o T5o T4o 53s 83s 82s 43s 95o 73s T3o 75o 63s T2o 85o 65o 94o 72s 32s 42s 52s 62s 54o 93o 92o 84o 64o 74o 53o 83o 82o 43o 73o 63o 52o 42o 72o 32o 62o`.split(' '),PC={};{let s=0;for(const h of ORD){s+=cmb(h);PC[h]=s/1326}}
const topC={};const TOP=x=>{const k=Math.round(Math.max(0,Math.min(1,x))*1000);return topC[k]??=new Set(ORD.filter(h=>PC[h]<=k/1000))};
const ALL=new Set(ORD),NO=new Set(),both=(a,b)=>new Set([...a].filter(h=>b.has(h))),minus=(a,b)=>new Set([...a].filter(h=>!b.has(h)));
const SPEC=R('22+,A2s+,K9s+,Q9s+,J9s+,T9s,98s,87s,76s,65s');
const TIGHT=Z('KK+,AKs','66+,AQs+,AKo,KQs'),WILD=Z('TT+,AJs+,AQo+,KQs','44+,A8s+,KTs+,QTs+,JTs,T9s,98s,ATo+,KJo+');
const TIGHT3=Z('KK+','JJ+,AKs,AKo'),WILD3=Z('TT+,AQs+,AKo','77+,ATs+,KJs+,QJs,AQo');
const TY={reg:{n:'Regolare',d:'gioca range solidi e punta con criterio'},rock:{n:'Prudente',d:'gioca pochissimo: se rilancia ha una mano forte'},fish:{n:'Chiama sempre',d:'entra con quasi tutto e passa di rado'},mani:{n:'Aggressivo',d:'rilancia e bluffa troppo'}};
const KP={reg:{m:.05,bl:.2,v:0,rz:.5},rock:{m:.1,bl:.04,v:.06,rz:.5},fish:{m:-.05,bl:.03,v:.08,rz:.3},mani:{m:0,bl:.4,v:-.08,rz:.7}};
const NAMES=['Tu','Bruno','Carla','Dario','Elena','Fabio'];
const BLV=[[10,20],[15,30],[25,50],[40,80],[60,120],[100,200],[150,300],[250,500],[400,800],[600,1200]];
const nf=(x,d=1)=>String(Math.round(x*10**d)/10**d).replace('.',',');
const BB=(g,x)=>nf(x/g.bb)+' BB';
const STR=['Preflop','','','Flop','Turn','River'];
const posN=(d,n)=>n===2?(d===0?'SB':'BB'):d===0?'BTN':d===1?'SB':d===2?'BB':['CO','MP','UTG'][n-d-1];

/* range preflop per stile: [rilancia, chiama] */
function pol(t,pos,sc,op,hu,mine){
  if(hu){const k={reg:1,rock:.7,fish:1,mani:1.15}[t],F=t==='fish';
    if(sc==='open')return F?[TOP(.15),TOP(.85)]:[TOP(Math.min(.92,.75*k)),NO];
    if(sc==='limped')return[TOP(.25*k),ALL];
    if(sc==='vs')return[TOP(.1*k),TOP(F?.8:.55*k)];
    if(sc==='v3')return[TOP(.04*k),TOP(F?.4:.2*k)];return[TOP(.02),TOP(.05*k)]}
  if(t==='rock')return{open:[both(OPEN[pos]||OPEN.CO,TOP(.13)),NO],limped:[TOP(.05),TOP(.12)],vs:[R('KK+,AKs'),TOP(.07)],v3:[R('KK+'),R('QQ,JJ,AKs,AKo')],v4:[R('KK+'),NO]}[sc];
  if(t==='fish')return{open:[TOP(.05),TOP(.5)],limped:[TOP(.05),TOP(.6)],vs:[TOP(.02),TOP(.38)],v3:[R('KK+'),TOP(.14)],v4:[R('AA'),TOP(.05)]}[sc];
  if(t==='mani')return{open:[TOP(.45),NO],limped:[TOP(.33),TOP(.5)],vs:[TOP(.13),TOP(.33)],v3:[TOP(.05),TOP(.18)],v4:[TOP(.025),TOP(.06)]}[sc];
  if(sc==='open')return[OPEN[pos]||NO,NO];
  if(sc==='limped')return[both(OPEN[pos]||OPEN.CO,TOP(.18)),['CO','BTN','SB'].includes(pos)?SPEC:NO];
  if(sc==='vs')return VS[op]?.[pos]||TIGHT;
  if(sc==='v3')return mine?V3[pos]||TIGHT3:[R('KK+'),R('QQ,AKs,AKo')];
  return[R('KK+'),R('QQ,AKs,AKo')];
}
/* ---------- stato ---------- */
function mkTable(o){
  const T={mix:['reg','fish','rock','mani','reg'],amici:['fish','mani','fish','rock','fish'],reg:['reg','reg','reg','reg','reg']}[o.mix],n=o.n||6,ts=shuf([...T]).slice(0,n-1);
  return{v:2,o:{...o,n},tour:o.mode==='tour',hn:0,btn:rnd(n),bb:2,sb:1,s:NAMES.slice(0,n).map((nm,i)=>({nm,t:i?ts[i-1]:'reg',st:o.mode==='tour'?1500:200,out:0})),over:1,co:[],place:0};
}
const alive=g=>g.s.filter(x=>!x.out).length;
const nxt=(g,i,f)=>{const N=g.s.length;for(let k=1;k<=N;k++){const j=(i+k)%N;if(f(g.s[j]))return j}return -1};
function dealHand(g){
  g.hn++;if(g.tour){const l=Math.min(BLV.length-1,Math.floor((g.hn-1)/8));[g.sb,g.bb]=BLV[l];g.lev=l+1}
  const ok=x=>!x.out;g.btn=nxt(g,g.btn,ok);g.n=alive(g);const d=shuf([...Array(52).keys()]);
  for(const x of g.s){if(!g.tour)x.st=200;Object.assign(x,{in:!x.out,h:x.out?[]:[d.pop(),d.pop()],bet:0,tot:0,ac:0,rz:0,rg:null,cb:null,la:'',pos:'',s0:x.st})}
  let i=g.btn;for(let k=0;k<g.n;k++){g.s[i].pos=posN(k,g.n);g.s[i].k=k;i=nxt(g,i,ok)}
  Object.assign(g,{b:[],d:d.slice(0,5),pot:0,cur:g.bb,lr:g.bb,nr:0,limp:0,agg:-1,over:0,show:0,msg:'',co:[],log:[],rec:null,tip:0,dec:[],wins:null,ns:0});
  const sbi=g.n===2?g.btn:nxt(g,g.btn,ok),bbi=nxt(g,sbi,ok);
  const post=(j,a)=>{const x=g.s[j],m=Math.min(a,x.st);x.st-=m;x.bet=x.tot=m;g.pot+=m};post(sbi,g.sb);post(bbi,g.bb);
  g.to=nxt(g,bbi,x=>x.in&&x.st>0);if(!needs(g,g.to))advance(g,bbi);
}
const canBet=g=>g.s.filter(x=>x.in&&x.st>0).length;
const needs=(g,i)=>{const x=g.s[i];return x&&x.in&&x.st>0&&(x.bet<g.cur||!x.ac&&canBet(g)>1)};
const scen=g=>g.nr===0?(g.limp?'limped':'open'):g.nr===1?'vs':g.nr===2?'v3':'v4';
const minTo=(g,p)=>Math.min(g.cur+g.lr,g.s[p].bet+g.s[p].st);
const canRaise=(g,p)=>{const s=g.s[p];return s.bet+s.st>g.cur&&g.s.some((x,i)=>i!==p&&x.in&&x.st>0)};
const fit=(g,p,a)=>{const s=g.s[p],max=s.bet+s.st;a=Math.max(minTo(g,p),Math.round(a));return a>=max*.72&&a-s.bet>g.bb*3||a>=max?max:a};
const effMax=(g,p)=>Math.max(...g.s.filter((x,i)=>i!==p&&x.in).map(x=>x.bet+x.st));
const label=(g,p,a)=>{const s=g.s[p],tc=Math.min(g.cur-s.bet,s.st);return a==='f'?'Fold':a==='c'?(tc>0?'Call '+BB(g,tc):'Check'):a>=s.bet+s.st?'All-in '+BB(g,a):(g.cur>0?'Raise a ':'Punta ')+BB(g,a)};

function play(g,p,a){
  const s=g.s[p],tc=Math.min(g.cur-s.bet,s.st);
  if(typeof a==='number'&&!canRaise(g,p))a='c';if(typeof a==='number')a=Math.min(Math.max(a,minTo(g,p)),s.bet+s.st);
  const t=label(g,p,a);g.log.push([g.b.length,p,t]);s.la=t;
  if(!g.b.length&&p){const[r,c]=polNow(g,p),all=s.rg?new Set(s.rg):ALL;s.rg=[...(typeof a==='number'?r:a==='c'?(tc>0?new Set([...c,...(c.size?[]:r)]):minus(all,r)):NO)];if(!s.rg.length)s.rg=[...TOP(.1)]}
  else if(p&&a!=='f')narrow(g,s,a,tc);
  if(a==='f')s.in=false;
  else if(a==='c'){s.st-=tc;s.bet+=tc;s.tot+=tc;g.pot+=tc;if(!g.b.length&&!g.nr&&tc>0)g.limp++}
  else{const add=a-s.bet;g.lr=Math.max(g.lr,a-g.cur);g.cur=a;s.st-=add;s.bet=a;s.tot+=add;g.pot+=add;g.agg=p;g.nr++;g.ns++;s.rz=1;for(const x of g.s)x.ac=0}
  s.ac=1;advance(g,p);
}
function advance(g,p){
  if(g.s.filter(x=>x.in).length===1)return settle(g);
  const N=g.s.length;for(let k=1;k<=N;k++){const j=(p+k)%N;if(needs(g,j)){g.to=j;return}}
  if(g.b.length===5||canBet(g)<2){g.b=g.d.slice();return settle(g)}
  g.b=g.d.slice(0,g.b.length?g.b.length+1:3);if(g.b.length===3)g.pfa=g.agg;
  for(const x of g.s){x.bet=0;x.ac=0;if(x.in&&x.st>0)x.la=''}
  Object.assign(g,{cur:0,lr:g.bb,agg:-1,ns:0});g.to=nxt(g,g.btn,x=>x.in&&x.st>0);
}
function settle(g){
  const L=g.s.filter(x=>x.in);g.over=1;g.wins={};
  if(L.length===1){L[0].st+=g.pot;g.wins[g.s.indexOf(L[0])]=g.pot;g.msg=(L[0]===g.s[0]?'Vinci':L[0].nm+' vince')+' '+BB(g,g.pot)+', gli altri hanno passato.'}
  else{g.show=1;const hi=Math.max(...L.map(x=>x.tot));for(const x of g.s)if(x.tot>hi){x.st+=x.tot-hi;g.pot-=x.tot-hi;x.tot=hi}const v=new Map(L.map(x=>[x,ev([...x.h,...g.b])]));let pr=0;
    for(const lv of [...new Set(L.map(x=>x.tot))].sort((a,b)=>a-b)){
      const m=g.s.reduce((a,x)=>a+Math.max(0,Math.min(x.tot,lv)-pr),0),e=L.filter(x=>x.tot>=lv),top=Math.max(...e.map(x=>v.get(x))),w=e.filter(x=>v.get(x)===top);
      w.forEach((x,i)=>{const q=Math.floor(m/w.length)+(i<m%w.length?1:0);x.st+=q;if(e.length>1){const k=g.s.indexOf(x);g.wins[k]=(g.wins[k]||0)+q}});pr=lv}
    g.msg=Object.entries(g.wins).map(([k,q])=>(k==='0'?'Vinci ':g.s[k].nm+' vince ')+BB(g,q)+' con '+cat([...g.s[k].h,...g.b])).join('. ')+'.'}
  g.res=g.s[0].st-g.s[0].s0;
  if(g.tour){const a=alive(g),b=g.s.filter(x=>!x.out&&x.st<=0);const hero=!g.s[0].out&&g.s[0].st<=0;b.forEach(x=>x.out=1);if(hero)g.place=a-b.filter(x=>x!==g.s[0]&&x.s0>g.s[0].s0).length;else if(alive(g)===1)g.place=1}
}
/* ---------- bot ---------- */
const polNow=(g,p)=>{const s=g.s[p],sc=scen(g),x=pol(s.t,s.pos,sc,g.agg>=0?g.s[g.agg].pos:'',g.n===2,s.rz);
  const eff=Math.min(s.bet+s.st,effMax(g,p));
  if(g.tour&&eff<=12*g.bb){
    if(g.nr===0){const T=g.n===2?TOP(.6):PUSH[s.pos]||TOP(.25);const r=s.t==='rock'?both(T,TOP(.2)):s.t==='fish'?TOP(.25):s.t==='mani'?TOP(.5):T;return[r,NO]}
    return[TOP({reg:.13,rock:.08,fish:.25,mani:.2}[s.t]*(g.n===2?2:1)),NO]}
  const tc=g.cur-s.bet;
  if(g.nr>0&&(tc>=.45*s.st||g.s[g.agg].st===0)){const sm=g.cur<=12*g.bb;return[NO,TOP({reg:.045,rock:.025,fish:.1,mani:.08}[s.t]*(sm?2.8:1)*(g.n===2?1.8:1))]}
  return x};
const after=(g,p,q)=>((g.s[p].k-1+g.n)%g.n)>((g.s[q].k-1+g.n)%g.n);
function openTo(g,p,sc){const s=g.s[p],a=g.agg;
  if(sc==='open')return(s.pos==='SB'&&g.n>2?3:2.5)*g.bb;
  if(sc==='limped')return(3+g.limp)*g.bb;
  const callers=g.s.filter((x,i)=>i!==p&&i!==a&&x.in&&x.bet===g.cur).length;
  return sc==='vs'?g.cur*((after(g,p,a)?3:4)+callers):sc==='v3'?g.cur*2.3:1e9}
function botAct(g){
  const p=g.to,s=g.s[p],tc=Math.min(g.cur-s.bet,s.st),k=KP[s.t],u=Math.random();
  if(!g.b.length){const h=hn(...s.h),[r,c]=polNow(g,p),sc=scen(g);
    if(r.has(h)&&canRaise(g,p)){const eff=Math.min(s.bet+s.st,effMax(g,p));return g.tour&&eff<=12*g.bb?s.bet+s.st:fit(g,p,openTo(g,p,sc)*(s.t==='mani'&&!g.nr?1.2:1))}
    return tc<=0||c.has(h)||r.has(h)?'c':'f'}
  const L=g.s.filter(x=>x.in).length,vt=.6*Math.sqrt(2/L)+k.v;let e=eqM(s.h,null,g.b,L-1,220);const D=desc(s.h,g.b),dr=D.fd||D.sd===8;
  if(tc>0){const need=tc/(g.pot+tc),e2=e-Math.min(.16,.05+.06*tc/Math.max(1,g.pot-tc))-.04*(g.ns-1);
    if(canRaise(g,p)&&(e2>vt+.1&&g.ns<3&&u<k.rz||dr&&g.ns<2&&u<k.bl*.4))return fit(g,p,g.cur*3);
    if(e2>need+k.m||s.t==='fish'&&(D.made>0&&D.own||dr)&&need<.34)return'c';return'f'}
  const bet=f=>fit(g,p,Math.max(g.bb,g.pot*f));
  if(e>vt&&u<(s.t==='fish'?.5:.8))return bet(e>vt+.18?.75:.5);
  if(L<4&&u<k.bl*(dr?2:1)*(g.b.length===3&&g.pfa===p?1.6:1)&&e<vt)return bet(.5);
  return'c'}
/* ---------- lettura di mano e board ---------- */
function sdr(h,b){let m=0,q=0;for(const c of b)q|=1<<(c>>2);m=q;for(const c of h)m|=1<<(c>>2);if(str(m)>=0)return 0;let n=0;for(let r=0;r<13;r++)if(!(m>>r&1)&&str(m|1<<r)>=0&&str(q|1<<r)<0)n++;return n>1?8:n?4:0}
function desc(h,b){
  const all=[...h,...b],k=Math.floor(ev(all)/371293),kb=b.length>4?Math.floor(ev(b)/371293):(()=>{const n={};b.forEach(c=>n[c>>2]=(n[c>>2]||0)+1);const v=Object.values(n).sort((x,y)=>y-x);return v[0]===4?7:v[0]===3?3:v[0]===2?(v[1]===2?2:1):0})();
  const br=[...new Set(b.map(c=>c>>2))].sort((x,y)=>y-x),r=h.map(c=>c>>2),own=k>kb||b.length>4&&ev(all)>ev(b)&&k>3;let t=CAT[k];
  if(k===1){if(!own)t='solo la coppia del board';else if(r[0]===r[1])t=r[0]>br[0]?'overpair (coppia più alta del board)':r[0]>br[1]?'coppia in mano sotto la carta più alta':'coppia in mano bassa';
    else{const q=r.find(x=>br.includes(x)),i=br.indexOf(q);t=i===0?'top pair':i===1?'seconda coppia':'coppia bassa'}}
  else if(k===3&&r[0]===r[1])t='set';else if(k===0)t=r.every(x=>x>br[0])?'due overcard':'nessuna combinazione';
  else if(k===2&&kb===1&&own)t='coppia tua più coppia del board';
  let fd=0,sd=0;if(b.length<5){for(let s=0;s<4;s++){const a=h.filter(c=>(c&3)===s).length,q=b.filter(c=>(c&3)===s).length;if(a&&a+q===4)fd=1}if(k<4)sd=sdr(h,b);if(k>=5)fd=0}
  const dt=[fd&&'progetto di colore',sd===8&&'progetto di scala con 8 outs',sd===4&&'incastro di scala'].filter(Boolean).join(' e ');
  return{made:k,own,t:t+(dt?' con '+dt:''),fd,sd,outs:(fd?9:0)+(sd?sd-(fd?sd/4:0):0),nut:own&&k>1}}
function wet(b){const s=[0,0,0,0];b.forEach(c=>s[c&3]++);const r=[...new Set(b.map(c=>c>>2))];let w=Math.max(...s)>=3?2:Math.max(...s)===2&&b.length<5?1:0,m=0;for(let l=0;l<9;l++)m=Math.max(m,r.filter(x=>x>=l&&x<l+5).length);if(m>=3)w++;return Math.min(2,w)}
const WT=['asciutto','intermedio','bagnato'];

/* ---------- range stimati degli avversari ---------- */
function combos(rg){const S=new Set(rg),o=[];for(let a=0;a<52;a++)for(let b=a+1;b<52;b++)if(S.has(hn(a,b)))o.push([a,b,1]);return o}
function narrow(g,s,a,tc){
  s.cb??=combos(s.rg||[...ALL]);const dead=new Set(g.b),l=s.cb.filter(c=>!dead.has(c[0])&&!dead.has(c[1]));if(l.length<4)return;
  const v=l.map(c=>ev([c[0],c[1],...g.b])),so=[...v].sort((x,y)=>x-y),rk=x=>{let lo=0,hi=so.length;while(lo<hi){const m=lo+hi>>1;so[m]<x?lo=m+1:hi=m}return lo/so.length};
  const B={reg:[.38,.22],rock:[.28,.05],fish:[.3,.06],mani:[.45,.45]}[s.t],K={reg:[.6,.12],rock:[.45,.06],fish:[.75,.3],mani:[.65,.2]}[s.t];
  s.cb=l.map((c,i)=>{let q=rk(v[i]);if(g.b.length<5&&q<.75){const f=[0,1,2,3].some(u=>g.b.filter(x=>(x&3)===u).length+(c[0]%4===u)+(c[1]%4===u)===4),d=!f&&sdr([c[0],c[1]],g.b)===8;if(f||d)q=Math.max(q,.72)}
    const w=typeof a==='number'?(q>=1-B[0]*(g.ns?.6:1)?1:B[1]):a==='c'&&tc>0?(q>=1-K[0]?1:K[1]):(q>.88?.45:1);return[c[0],c[1],c[2]*w]}).filter(c=>c[2]>.002)}
function eqR(h,b,L,N){
  const dead=new Set([...h,...b]);const X=L.map(cb=>{const c=cb.filter(q=>!dead.has(q[0])&&!dead.has(q[1]));let t=0;return{c,w:c.map(q=>t+=q[2]),get t(){return t}}}).filter(x=>x.c.length);
  if(!X.length)return.5;const need=5-b.length;let w=0,n=0;
  for(let k=0;k<N;k++){const u=new Set(dead),vs=[];let bad=0;
    for(const x of X){let q,tr=0;do{const z=Math.random()*x.t;let lo=0,hi=x.w.length-1;while(lo<hi){const m=lo+hi>>1;x.w[m]<z?lo=m+1:hi=m}q=x.c[lo]}while((u.has(q[0])||u.has(q[1]))&&++tr<15);if(tr>=15){bad=1;break}u.add(q[0]);u.add(q[1]);vs.push(q)}
    if(bad)continue;const B=b.slice();while(B.length<5){const c=rnd(52);if(!u.has(c)){u.add(c);B.push(c)}}
    const me=ev([...h,...B]);let tie=1,lose=0;for(const q of vs){const y=ev([q[0],q[1],...B]);if(y>me){lose=1;break}if(y===me)tie++}
    if(!lose)w+=1/tie;n++}
  return n?w/n:.5}
const oppC=(g,p,only)=>g.s.filter((x,i)=>i!==p&&x.in&&(!only||only(x,i))).map(x=>x.cb||combos(x.rg||[...ALL]));

/* ---------- coach ---------- */
const near=(h,set,d)=>{const i=RK.indexOf(h[0]),j=RK.indexOf(h[1]);if(i===j){const r=RK[i+d];return r?set.has(r+r):d>0}const r=RK[j+d];return r&&j+d<i?set.has(h[0]+r+(h[2]||'')):false};
const icmM=g=>!g.tour?0:alive(g)===4?.07:alive(g)>4?.03:.05;
const SEQ={UTG:'primo a parlare',MP:'in posizione media',CO:'al cutoff',BTN:'al bottone',SB:'nel piccolo buio',BB:'nel grande buio'};
function rec(g,p=0,N=1300){
  const s=g.s[p],b=g.b,tc=Math.max(0,Math.min(g.cur-s.bet,s.st)),h=hn(...s.h),max=s.bet+s.st,W=[],hu=g.n===2,agg=g.agg>=0&&g.agg!==p?g.s[g.agg]:null,can=canRaise(g,p);
  const wp=g.s.reduce((a,x,i)=>i===p?a:a+Math.min(x.tot,s.tot+tc),0)+s.tot,need=tc>0?tc/(wp+tc):0,mg=icmM(g),eff=Math.min(max,effMax(g,p)),effB=eff/g.bb;
  let a,alt=[],e=null;const out=()=>{if(typeof a==='number'&&!can)a='c';return{a,alt:alt.filter(x=>x!==kind(a)),e,need:tc>0?need:null,why:W}},pc=x=>Math.round(x*100)+'%';
  const who=agg?`${agg.nm} (${TY[agg.t].n.toLowerCase()}) ${TY[agg.t].d}.`:'';
  if(!b.length){
    const sc=scen(g),short=g.tour&&effB<=12;
    if(short&&!g.nr){
      if(tc<=0){const r=TOP(.18);a=r.has(h)?max:'c';W.push(r.has(h)?`Con ${nf(effB)} BB e una mano forte, l'all-in incassa subito i limp o ti fa raddoppiare.`:'Vedi il flop gratis.');return out()}
      const T=hu?TOP(.6):PUSH[s.pos]||TOP(.2);a=T.has(h)?max:'f';
      W.push(`Hai ${nf(effB)} BB effettivi: a questo punto si gioca soprattutto all-in o fold.`,`${h} ${T.has(h)?'è':'non è'} nel range di all-in da ${s.pos} (${pct(T)}% delle mani).`);
      if(T.has(h)){W.push('Vinci anche quando passano tutti: è la fold equity.');if(!near(h,T,-1)&&PC[h]>.08)alt=['f']}else if(near(h,T,1))alt=['r'];return out()}
    if(g.nr&&(agg&&agg.st===0||tc>=.4*s.st||short)){
      e=eqR(s.h,[],oppC(g,p,x=>x.rz||x.bet>=g.cur),N);const push=short&&agg&&agg.st>0,risk=Math.min(s.st,agg.st+g.cur-s.bet),n2=push?risk/(g.pot+risk+Math.max(0,risk-tc))-.03:need;
      a=e>=n2+mg?(push&&can?max:'c'):'f';if(Math.abs(e-n2-mg)<.035)alt=['f','c','r'];
      W.push(who,`Contro il suo range probabile hai circa il ${pc(e)} di equity e ti serve circa il ${pc(n2)}.`);
      if(mg)W.push(`In torneo tieni un margine extra di circa ${Math.round(mg*100)} punti: essere eliminato costa più di quanto valga vincere le stesse fiches${alive(g)===4?', e siete in bolla':''}.`);
      if(push&&a!=='f')W.push('Con così pochi bui è meglio andare all-in che chiamare.');return out()}
    let r,c,note='';
    if(hu)[r,c]=pol('reg',s.pos,sc,'',1,1);
    else if(sc==='open')[r,c]=[OPEN[s.pos]||NO,NO];
    else if(sc==='limped')[r,c]=[both(OPEN[s.pos]||OPEN.CO,TOP(.2)),['CO','BTN','SB'].includes(s.pos)?SPEC:NO];
    else if(sc==='vs'){const T=agg.t;[r,c]=T==='rock'||T==='fish'?TIGHT:T==='mani'?WILD:VS[agg.pos]?.[s.pos]||TIGHT;note=T==='reg'?'':T==='mani'?'Contro di lui allarghi le mani con cui rilanci per valore e quelle con cui chiami.':'Contro di lui niente 3-bet in bluff: rilanci solo il meglio.'}
    else if(sc==='v3'){const T=agg.t;[r,c]=!s.rz?[R('QQ+,AKs,AKo'),NO]:T==='rock'||T==='fish'?TIGHT3:T==='mani'?WILD3:V3[s.pos]||TIGHT3}
    else [r,c]=[R('KK+'),R('QQ,AKs')];
    const ip=agg?after(g,p,g.agg):1;
    if(r.has(h)&&can){a=fit(g,p,openTo(g,p,sc));if(!near(h,r,-1)&&PC[h]>.06)alt=sc==='open'?['f']:['c']}
    else if(c.has(h)&&tc>0){a='c';if(!near(h,c,-1)&&!r.has(h)&&PC[h]>.05)alt=['f'];if(near(h,r,1))alt.push('r')}
    else{a=tc>0?'f':'c';if(near(h,new Set([...r,...c]),1))alt=sc==='open'?['r']:['c','r']}
    const K=kind(a);
    if(sc==='open'){const beh=g.s.filter((x,i)=>i!==p&&x.in&&!x.ac).length;W.push(`${h} ${K==='r'?'rientra':'non rientra'} nel range di apertura ${SEQ[s.pos]} (${pct(r)}% delle mani).`,K==='r'?(beh>2?`Dietro hai ancora ${beh} giocatori: apri solo mani che reggono un controrilancio o giocano bene dopo il flop.`:'Restano solo i bui o poco più: spesso vinci subito.')+' Rilancia invece di chiamare: puoi vincere senza vedere il flop.':`Con ${beh===1?'un giocatore':beh+' giocatori'} ancora da sentire, è facile trovarsi contro una mano migliore.`)}
    else if(sc==='limped')W.push(`${g.limp===1?'Un giocatore ha':g.limp+' giocatori hanno'} solo chiamato il buio: di solito è debolezza.`,K==='r'?'Rilancia forte per restare contro pochi avversari con una mano migliore della loro.':K==='f'?`${h} gioca male in un piatto con tanti giocatori.`:tc>0?`${h} costa poco e può fare mani molto forti in un piatto con più giocatori.`:'Hai già pagato il buio: vedi il flop gratis.');
    else{W.push(who);if(note)W.push(note);const nm=sc==='vs'?'3-bet':sc==='v3'?'4-bet':'all-in';
      W.push(K==='r'?`${h} è da ${nm}${PC[h]<=.07?' per valore':': blocca mani forti e gioca bene se ti chiamano'}. Misura circa ${ip?'3':'4'} volte l'apertura in 3-bet, 2,3 volte in 4-bet.`:K==='c'?`${h} è abbastanza forte per vedere il flop, ma rilanciando farebbe passare le mani peggiori.${s.pos==='BB'?' Dal grande buio hai anche lo sconto.':''}`:`${h} è fuori dal range giusto ${SEQ[s.pos]} contro questo rilancio: spesso sarebbe dominata${ip?'':' e giocheresti fuori posizione'}.`)}
    return out()}
  /* dopo il flop */
  const V=g.s.filter((x,i)=>i!==p&&x.in),L=V.length+1,D=desc(s.h,b),w=wet(b),riv=b.length===5,behind=Math.min(s.st,Math.max(...V.map(x=>x.st))),spr=behind/g.pot,one=V.length===1?V[0].t:null;
  e=eqR(s.h,b,oppC(g,p),N);const ip=!g.s.some((x,i)=>i!==p&&x.in&&x.st>0&&after(g,i,p));
  W.push(`${D.t.startsWith('nessuna')?'Non hai':'Hai'} ${D.t}. Equity stimata: circa ${pc(e)}${L>2?` contro ${L-1} avversari`:''}.`);
  const dr=!riv&&D.outs>=8&&D.made<4;
  if(tc>0){
    const rt=(riv?.8:.72)*Math.sqrt(2/L)+(g.ns>1?.08:0),m=mg+(ip||riv||agg&&agg.st===0?0:.02),imp=dr&&agg&&agg.st>0&&behind-tc>tc*3?.06:0;
    W.push(`Paghi ${BB(g,tc)} per un piatto di ${BB(g,wp)}: ti serve il ${pc(need)}.`,who);
    if(can&&e>rt&&agg.st>0){a=fit(g,p,Math.min(g.cur*3,Math.max(g.cur*2.2,g.cur+g.pot)));alt=['c'];W.push('Sei nettamente avanti: rilancia per far crescere il piatto finché mani peggiori possono pagare.')}
    else if(e+imp>=need+m){a='c';if(e<need+m+.035)alt=['f'];if(e>rt-.06||dr&&L===2)alt.push('r');W.push(e<need+m?'Il prezzo da solo non basta di poco, ma se chiudi il progetto puoi incassare altri soldi: sono le implied odds.':e>.6?'Il call è chiaro. Rilanciando ora rischi di far restare solo mani migliori.':'L\'equity supera il prezzo, quindi il call rende sul lungo periodo.')}
    else{a='f';if(e>need-.035)alt=['c'];W.push('L\'equity non copre il prezzo: passare perde meno che pagare.'+(agg.t==='rock'?' E da un giocatore prudente i bluff sono rari.':''))}
    if(mg&&a!=='f'&&tc>.4*s.st)W.push('In torneo ho già contato un margine di sicurezza sul rischio di eliminazione.');
    return out()}
  const vt=(riv?.62:.58)*Math.pow(2/L,.55)-(one==='fish'?.04:0),f=w===2?.67:w?.5:.33,sz=x=>fit(g,p,Math.max(g.bb,g.pot*x)),pfa=g.pfa===p;
  if(can&&e>vt){const x=riv?(e>.8?.75:.5):one==='fish'?.67:f;a=spr<1.1&&e>.68?max:sz(x);if(e<vt+.06)alt=['c'];
    W.push(`Punta per valore: ${one==='fish'?'questo avversario chiama con molte mani peggiori, quindi punta forte':'ci sono abbastanza mani peggiori che possono pagare'}.`,riv?'Al river non ci sono più progetti: conta solo chi può pagarti con una mano peggiore.':`Il board è ${WT[w]}: ${w===2?'fai pagare caro i progetti':w?'una misura media protegge la mano':'basta una puntata piccola, ha pochi progetti da far pagare'}.`)}
  else if(can&&dr&&L===2&&one!=='fish'&&spr>1){a=sz(.5);alt=['c'];W.push(`Semibluff: puoi vincere subito e, se ti pagano, hai ancora circa ${D.outs} outs.`)}
  else if(can&&pfa&&b.length===3&&L===2&&one!=='fish'&&w<2&&e>.3){a=sz(.33);alt=['c'];W.push(`Hai rilanciato preflop e il board è ${WT[w]}: una c-bet piccola fa passare spesso le mani che non hanno preso niente. Le basta funzionare il 25% delle volte.`)}
  else{a='c';if(e>vt-.05)alt=['r'];W.push(e>.45*Math.sqrt(2/L)?'Mano media: se punti, passano le peggiori e pagano le migliori. Il check tiene il piatto piccolo.':one==='fish'?'Contro chi chiama sempre un bluff rende poco: check.':L>2?'Contro più avversari i bluff funzionano di rado: check.':'Mano debole: check e passa se arriva una puntata seria.')}
  return out()}
const kind=a=>typeof a==='number'?'r':a;
/* voto: 2 giusta, 1 accettabile, 0 errore */
const LEAK={limp:['Entri nel piatto chiamando','pos2'],loose:['Giochi mani troppo deboli preflop','pos2'],tight:['Passi mani da giocare preflop','pos2'],pass:['Chiami preflop quando conviene rilanciare','pos3'],call:['Paghi troppo dopo il flop','mat2'],ft:['Passi troppo dopo il flop','pf3'],val:['Non punti abbastanza le mani forti','pf2'],blf:['Punti o rilanci senza un buon motivo','pf3'],size:['Sbagli la misura delle puntate','pf2']};
function judge(g,p,a,r){
  const x=kind(a),y=kind(r.a),s=g.s[p],tc=Math.max(0,Math.min(g.cur-s.bet,s.st)),pre=!g.b.length;let v,lk=null,t='';
  if(x===y){v=2;if(x==='r'){const q=(a-s.bet)/(r.a-s.bet);if(a!==r.a&&(q>2.1||q<.45)){v=1;lk='size';t=q>1?'Azione giusta, ma misura troppo grande.':'Azione giusta, ma misura troppo piccola.'}}}
  else if(r.alt.includes(x)){v=1;t='Scelta al limite, accettabile.'}
  else{v=0;lk=pre?(y==='f'?(x==='c'&&!g.nr?'limp':'loose'):x==='f'?'tight':x==='c'?(g.nr||y!=='r'?'pass':'limp'):'loose'):y==='f'?(x==='c'?'call':'blf'):x==='f'?'ft':x==='c'?'val':'blf';
    if(tc>0&&r.e!=null&&(x==='f'||x==='c'&&y==='f'))t=`Costo stimato: circa ${BB(g,Math.max(g.bb*.1,Math.abs(r.e*(tc/r.need)-tc)))}.`}
  return{v,lk,t}}
