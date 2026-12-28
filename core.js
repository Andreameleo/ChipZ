/* ---------- carte e valutazione ---------- */
const RK='23456789TJQKA',SU='cdhs',SY='♣♦♥♠',$=i=>document.getElementById(i);
const pc=s=>RK.indexOf(s[0])*4+SU.indexOf(s[1]);
const nm=c=>(RK[c>>2]==='T'?'10':RK[c>>2])+SY[c&3]+'\uFE0E';
const C=(c,k)=>c==null?'<span class="c no">?</span>':c<0?'<span class="c back" role="img" aria-label="carta coperta"></span>':`<span class="c ${(c&3)==1||(c&3)==2?'r':''} ${k||''}"><b>${RK[c>>2]==='T'?'10':RK[c>>2]}</b><i>${SY[c&3]}\uFE0E</i></span>`;
const X=s=>s.replace(/\[([^\]]+)\]/g,(_,a)=>a.split(' ').map(x=>C(pc(x))).join(''));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const deck=(...out)=>{const o=new Set(out.flat());return [...Array(52).keys()].filter(c=>!o.has(c))};
const str=m=>{for(let h=12;h>3;h--)if((m>>(h-4)&31)===31)return h;return (m&0x100f)===0x100f?3:-1};
function ev(cs){
  const n=new Array(13).fill(0),sm=[0,0,0,0],sc=[0,0,0,0];let m=0;
  for(const c of cs){const r=c>>2,s=c&3;n[r]++;m|=1<<r;sm[s]|=1<<r;sc[s]++}
  const S=(k,a)=>{let v=k;for(let i=0;i<5;i++)v=v*13+(a[i]||0);return v};
  const f=sc.findIndex(x=>x>4);
  if(f>=0){const h=str(sm[f]);if(h>=0)return S(8,[h])}
  const by=[[],[],[],[],[]];for(let r=12;r>=0;r--)if(n[r])by[n[r]].push(r);
  const rest=(k,...x)=>{const o=[];for(let r=12;r>=0&&o.length<k;r--)if(n[r]&&!x.includes(r))o.push(r);return o};
  if(by[4].length)return S(7,[by[4][0],...rest(1,by[4][0])]);
  if(by[3].length&&(by[3].length>1||by[2].length))return S(6,[by[3][0],Math.max(by[3][1]??-1,by[2][0]??-1)]);
  if(f>=0){const o=[];for(let r=12;r>=0&&o.length<5;r--)if(sm[f]>>r&1)o.push(r);return S(5,o)}
  const h=str(m);if(h>=0)return S(4,[h]);
  if(by[3].length)return S(3,[by[3][0],...rest(2,by[3][0])]);
  if(by[2].length>1)return S(2,[by[2][0],by[2][1],...rest(1,by[2][0],by[2][1])]);
  if(by[2].length)return S(1,[by[2][0],...rest(3,by[2][0])]);
  return S(0,rest(5));
}
const CAT=['carta alta','coppia','doppia coppia','tris','scala','colore','full','poker','scala colore'];
const cat=cs=>CAT[Math.floor(ev(cs)/13**5)];
/* equity esatta con mano avversaria nota e almeno 3 carte sul board */
function eqX(h,v,b){
  if(b.length===5){const x=ev([...h,...b]),y=ev([...v,...b]);return x>y?1:x===y?.5:0}
  const d=deck(h,v,b);let w=0,t=0;
  if(b.length===4){for(const c of d){w+=eqX(h,v,[...b,c]);t++}return w/t}
  for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++){w+=eqX(h,v,[...b,d[i],d[j]]);t++}
  return w/t;
}
function eqM(h,v,b,opp,N,acc){
  let w=0;const d=deck(h,v||[],b),need=5-b.length;
  for(let k=0;k<N;k++){
    let vs,board,tries=0;
    do{const q=need+(v?0:2*opp);for(let i=0;i<q;i++){const j=i+rnd(d.length-i);[d[i],d[j]]=[d[j],d[i]]}
      board=[...b,...d.slice(0,need)];vs=v?[v]:Array.from({length:opp},(_,i)=>d.slice(need+2*i,need+2*i+2));
    }while(acc&&!acc(vs[0])&&++tries<30);
    const x=ev([...h,...board]);let tie=1,lose=0;
    for(const o of vs){const y=ev([...o,...board]);if(y>x){lose=1;break}if(y===x)tie++}
    if(!lose)w+=1/tie;
  }
  return w/N;
}
/* ---------- range ---------- */
const hn=(a,b)=>{let x=a>>2,y=b>>2;if(x<y)[x,y]=[y,x];return RK[x]+RK[y]+(x===y?'':(a&3)===(b&3)?'s':'o')};
const R=s=>{const o=new Set();for(const t of s.split(',')){const a=RK.indexOf(t[0]),b=RK.indexOf(t[1]),pl=t.endsWith('+');
  if(a===b)for(let r=a;r<=(pl?12:a);r++)o.add(RK[r]+RK[r]);else for(let r=b;r<=(pl?a-1:b);r++)o.add(RK[a]+RK[r]+t[2])}return o};
const cmb=h=>h.length===2?6:h[2]==='s'?4:12;
const pct=S=>Math.round([...S].reduce((a,h)=>a+cmb(h),0)/13.26);
const OPEN={UTG:R('66+,A9s+,A5s,A4s,KTs+,QTs+,JTs,T9s,98s,AJo+,KQo'),MP:R('55+,A7s+,A5s,A4s,A3s,A2s,K9s+,Q9s+,J9s+,T9s,98s,87s,76s,ATo+,KJo+'),CO:R('22+,A2s+,K7s+,Q8s+,J8s+,T8s+,97s+,87s,76s,65s,54s,A8o+,KTo+,QTo+,JTo'),BTN:R('22+,A2s+,K2s+,Q4s+,J6s+,T6s+,96s+,85s+,75s+,64s+,54s,A2o+,K8o+,Q9o+,J9o+,T8o+,98o'),SB:R('22+,A2s+,K5s+,Q7s+,J7s+,T7s+,97s+,86s+,76s,65s,54s,A4o+,K9o+,QTo+,JTo')};
const PUSH={UTG:R('44+,A8s+,A5s,ATo+,KTs+,KQo,QTs+,JTs'),MP:R('33+,A5s+,A9o+,KTs+,KQo,QTs+,JTs,T9s'),CO:R('22+,A2s+,A7o+,K9s+,KJo+,Q9s+,QJo,J9s+,T9s,98s'),BTN:R('22+,A2s+,A2o+,K5s+,K9o+,Q8s+,QTo+,J8s+,JTo,T8s+,97s+,87s,76s'),SB:R('22+,A2s+,A2o+,K2s+,K2o+,Q2s+,Q8o+,J5s+,J8o+,T6s+,T8o+,95s+,98o,85s+,87o,74s+,64s+,53s+')};
/* contro un raise: [3-bet, call]; contro una 3-bet: [4-bet, call]. La prima lista ha la precedenza */
const Z=(a,b)=>{const x=R(a),y=R(b);x.forEach(h=>y.delete(h));return[x,y]};
const IP={UTG:Z('QQ+,AKs,AKo,A5s','77+,AJs+,KQs,QJs,JTs,T9s,AQo'),MP:Z('JJ+,AQs+,AKo,A5s,A4s','66+,ATs+,KJs+,QJs,JTs,T9s,AQo'),CO:Z('TT+,AQs+,AQo+,A5s,A4s,A3s','33+,ATs+,KTs+,QTs+,JTs,T9s,98s,87s,76s,AJo,KQo')};
const VS={UTG:{MP:IP.UTG,CO:IP.UTG,BTN:IP.UTG,SB:Z('QQ+,AQs+,AKo,A5s','99+,AJs,KQs'),BB:Z('QQ+,AKs,AKo,A5s,A4s','22+,A2s+,KTs+,QTs+,J9s+,T8s+,98s,87s,76s,65s,54s,AJo+,KQo')},
MP:{CO:IP.MP,BTN:IP.MP,SB:Z('JJ+,AQs+,AKo,A5s,KQs','88+,AJs'),BB:Z('JJ+,AQs+,AKo,A5s,A4s','22+,A2s+,K9s+,Q9s+,J9s+,T8s+,97s+,87s,76s,65s,54s,ATo+,KJo+,QJo')},
CO:{BTN:IP.CO,SB:Z('99+,ATs+,AQo+,A5s,A4s,KTs+,QJs,KQo','66+,JTs'),BB:Z('TT+,AJs+,AQo+,A5s,A4s,A3s,KQs','22+,A2s+,K6s+,Q8s+,J8s+,T7s+,97s+,86s+,75s+,65s,54s,A8o+,KTo+,QTo+,JTo')},
BTN:{SB:Z('77+,A8s+,A5s,A4s,K9s+,QTs+,JTs,AJo+,KQo','55+,T9s'),BB:Z('99+,ATs+,AQo+,A5s,A4s,A3s,A2s,KTs+,QJs,JTs','22+,A2s+,K2s+,Q4s+,J6s+,T6s+,96s+,85s+,75s+,64s+,53s+,A3o+,K8o+,Q9o+,J9o+,T8o+,98o')},
SB:{BB:Z('99+,ATs+,AQo+,A5s,A4s,A3s,A2s,KTs+,QJs,JTs','22+,A2s+,K2s+,Q4s+,J6s+,T6s+,96s+,85s+,75s+,64s+,53s+,A2o+,K7o+,Q8o+,J8o+,T8o+,98o,87o')}};
const V3={UTG:Z('KK+,AKs,A5s','TT+,AQs,AKo,KQs'),MP:Z('QQ+,AKs,AKo,A5s','99+,AJs+,KQs,JTs'),CO:Z('QQ+,AKs,AKo,A5s,A4s','88+,ATs+,KJs+,QJs,JTs,T9s,AQo'),BTN:Z('QQ+,AKs,AKo,A5s,A4s,A3s','66+,A9s+,KTs+,QTs+,JTs,T9s,98s,AQo'),SB:Z('QQ+,AKs,AKo,A5s,A4s','88+,ATs+,KTs+,QJs,JTs,AQo')};
const POS={UTG:'primo a parlare',MP:'posizione media',CO:'cutoff, a destra del bottone',BTN:'bottone, ultimo dopo il flop',SB:'piccolo buio',BB:'grande buio'};
const grid=(S,W)=>'<div class="grid">'+[...Array(169).keys()].map(k=>{const i=12-Math.floor(k/13),j=12-k%13,h=i===j?RK[i]+RK[i]:i>j?RK[i]+RK[j]+'s':RK[j]+RK[i]+'o';return `<span class="${i===j?'p':''} ${S.has(h)?W?'rz':'on':W&&W.has(h)?'cl':''}">${h}</span>`}).join('')+'</div>';


/* tavolo disegnato: sei posti in senso orario; t(i) = [scritta, sotto, classe] */
const SEATXY=[[24,17],[76,17],[93,50],[76,84],[24,84],[7,50]];
const tav=(t,mid)=>`<div class="tbl"><div class="top">${mid}</div>${SEATXY.map(([x,y],i)=>{const[a,b,c]=t(i);return `<span class="seat ${c||''}" style="left:${x}%;top:${y}%">${a}${b?`<small>${b}</small>`:''}</span>`}).join('')}</div>`;
const SEATS=['UTG','MP','CO','BTN','SB','BB'];
