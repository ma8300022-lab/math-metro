{
const app=document.getElementById('app'),dlg=document.getElementById('dlg'),KEY='falcon-math-quest';
const S=Object.assign({gems:0,stars:{},skin:'saker',own:['saker'],miss:[],sound:true,run:null},(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ---- maths markup to HTML ---- */
const tx=s=>{let o='',i=0;const grp=(open,close)=>{let d=1,j=i;while(j<s.length&&d){if(s[j]===open)d++;if(s[j]===close)d--;j++}const r=s.slice(i,j-1);i=j;return r};
 while(i<s.length){const c=s[i],n=s[i+1];
  if(n==='{'&&'^√∛‾'.includes(c)){i+=2;const g=tx(grp('{','}'));o+=c==='^'?`<sup>${g}</sup>`:c==='‾'?`<span class="ov">${g}</span>`:`<span class="rt">${c==='∛'?'<sup>3</sup>':''}√<span>${g}</span></span>`}
  else if(c==='['){i++;const g=grp('[',']');let d=0,k=-1;for(let j=0;j<g.length-1;j++){if('[{'.includes(g[j]))d++;if(']}'.includes(g[j]))d--;if(!d&&g[j]==='/'&&g[j+1]==='/'){k=j;break}}
   o+=k<0?'['+tx(g)+']':`<span class="f"><span>${tx(g.slice(0,k))}</span><span>${tx(g.slice(k+2))}</span></span>`}
  else{let j=i+1;while(j<s.length&&s[j]!=='['&&!(s[j+1]==='{'&&'^√∛‾'.includes(s[j])))j++;
   o+=esc(s.slice(i,j)).replace(/(?<![A-Za-z’&#;])(xyz?|bn|kx|ky|mx|[xybmntkrwcpgsfu])(?![A-Za-z’])/g,'<span class="v">$1</span>');i=j}}
 return o};
/* keep short equations on one line */
const T=s=>tx(s);
const show=(o,small)=>typeof o==='object'?fig(o,small):`<span>${T(o)}</span>`;

/* ---- sound ---- */
let ac;const beep=(seq)=>{if(!S.sound)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();seq.forEach(([f,t,d,type='triangle',v=.13])=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)})}catch{}};
const SND={ok:()=>beep([[523,0,.14],[659,.08,.14],[880,.16,.25]]),no:()=>beep([[220,0,.2,'sawtooth',.06],[165,.14,.3,'sawtooth',.06]]),win:()=>beep([[523,0,.16],[659,.12,.16],[784,.24,.16],[1047,.36,.5]]),tap:()=>beep([[420,0,.06,'sine',.07]])};
const confetti=()=>{const d=document.createElement('div');d.className='cf';d.innerHTML=rep(60,i=>`<i style="left:${Math.random()*100}%;background:${['#ff4f3f','#ffc52e','#19c3d9','#46d39a','#fff'][i%5]};animation-delay:${Math.random()*.7}s;--x:${Math.random()*160-80}px"></i>`);document.body.append(d);setTimeout(()=>d.remove(),3600)};

/* ---- shared pieces ---- */
const starsOf=id=>S.stars[id]||0,starRow=n=>`<span class="st" aria-label="${n} of 3 stars">${rep(3,i=>I(i<n?'star':'nostar'))}</span>`;
const chIds=c=>[...c.lessons.flatMap(l=>[l.id,...(l.lab?[l.id+'g']:[]),...(l.hard?[l.id+'x']:[])]),'B'+c.n];
const total=()=>Object.values(S.stars).reduce((a,b)=>a+b,0),MAXS=(Object.keys(STAGE).length+1)*3;
const rank=()=>{const t=total();return t>=70?'Sky master':t>=45?'Storm hunter':t>=22?'Swift scout':t>=8?'Young falcon':'Fledgling'};
const bar=(back,mid='')=>`<div class="bar">${back?`<button class="sq" data-a="${back}" aria-label="Go back">${I('back')}</button>`:''}${mid}<span class="sp"></span><span class="chip" title="Gems">${I('gem')}<span id="gems">${S.gems}</span></span><button class="sq" data-a="sound" aria-label="${S.sound?'Turn sound off':'Turn sound on'}">${I(S.sound?'on':'off')}</button></div>`;
const go=h=>{app.innerHTML=h;scrollTo(0,0)};
let view='home',chap=0;

/* ---- screens ---- */
const home=()=>{view='home';const r=S.run,tot=Object.keys(QB).length,miss=S.miss.filter(i=>QB[i]).length;
 go(`<section class="scene hero">${land(1)}${bar('',`<span class="chip">${I('star')}${total()} / ${MAXS}</span><span class="chip">${rank()}</span>`)}<div class="in"><div><h1>Falcon Math Quest</h1><p>Fly with Saqr across five lands, master ${tot} questions and defeat the guardian of each chapter.</p><button class="btn" data-a="${r?'resume':'chapter:1'}">${r?'Continue: '+esc(runName(r)):'Start the quest'}</button></div><div class="fl bob">${falcon(S.skin)}</div></div></section>
 <section class="map"><div class="wrap"><h2>Choose a chapter</h2><div class="chs">${CH.map(c=>{const ids=chIds(c),g=ids.reduce((a,i)=>a+starsOf(i),0);return `<button class="ch" data-a="chapter:${c.n}">${land(c.n)}<span class="b">${boss(c.n)}</span><span class="n chip">${I('star')}${g} / ${ids.length*3}</span><span class="t"><h3>${c.name}</h3><small>${c.place}, ${c.lessons.length} lessons and a guardian${c.n===5?', plus challenges':''}</small></span></button>`}).join('')}</div></div></section>
 <section class="more"><div class="wrap"><div class="two"><div class="card"><h3>Term 1 grand trial</h3><p>20 questions mixed from all five chapters. You have 4 hearts. ${starRow(starsOf('final'))}</p><button class="btn y" data-a="start:final">Enter the trial</button></div><div class="card"><h3>Fix my mistakes</h3><p>${miss?`${miss} question${miss>1?'s':''} you missed ${miss>1?'are':'is'} waiting. Get one right first time and it leaves the list.`:'Nothing here yet. Questions you miss are saved so you can practise them again.'}</p><button class="btn" data-a="start:miss" ${miss?'':'disabled'}>Practise them</button></div></div>
 <h2>Dress your falcon</h2><div class="sk">${SKINS.map(s=>{const own=S.own.includes(s.id);return `<button data-a="skin:${s.id}" aria-pressed="${S.skin===s.id}">${falcon(s.id)}${s.name}<br>${S.skin===s.id?'Wearing':own?'Wear':`${I('gem')} ${s.cost}`}</button>`}).join('')}</div><p id="shop" role="status" style="margin-top:14px"></p>
 <button class="reset" data-a="reset">Reset all progress</button></div></section>`)};

const chapter=n=>{view='chapter';chap=n;const c=CH[n-1],off=i=>`${[2,20,38,24,6,22,40][i%7]}%`;
 go(`<section class="scene cv">${land(n)}${bar('home',`<span class="chip">${c.place}</span>`)}<div class="wrap"><div class="top"><div class="p"><h1>${c.name}</h1><p>Every lesson is open. Start anywhere, then face the guardian.</p></div></div>
 <div class="path">${c.lessons.map((l,i)=>`<div class="nd" style="--o:${off(i)}"><button class="orb ${starsOf(l.id)?'done':''}" data-a="learn:${l.id}" aria-label="Lesson ${l.id}, ${l.name}">${l.id}</button><div class="lb"><h3>${l.name}</h3><div class="r"><span>${l.qs.length} questions</span>${starRow(starsOf(l.id))}</div>${l.lab?`<div><button class="x lab" data-a="start:${l.id}g">Draw the graph, ${l.lab.length} questions</button> ${starRow(starsOf(l.id+'g'))}</div>`:''}${l.hard?`<button class="x" data-a="start:${l.id}x">Challenge, ${l.hard.length} questions</button> ${starRow(starsOf(l.id+'x'))}`:''}</div></div>`).join('')}
 <div class="nd bn" style="--o:${off(c.lessons.length)}"><button class="orb" data-a="learn:B${n}" aria-label="Chapter review battle">${boss(n)}</button><div class="lb"><h3>${c.boss}</h3><div class="r"><span>Chapter review, ${c.boss_q.length} questions</span>${starRow(starsOf('B'+n))}</div></div></div></div></div></section>`);
 wire()};
const wire=()=>{const p=app.querySelector('.path');if(!p)return;p.querySelector(':scope>svg')?.remove();const b=p.getBoundingClientRect(),q=[...p.querySelectorAll('.orb')].map(o=>{const r=o.getBoundingClientRect();return[r.left-b.left+r.width/2,r.top-b.top+r.height/2]});
 p.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true"><path d="M${q.map((a,i)=>i?`C${q[i-1][0]} ${(q[i-1][1]+a[1])/2} ${a[0]} ${(q[i-1][1]+a[1])/2} ${a[0]} ${a[1]}`:a.join(' ')).join('')}" fill="none" stroke="#2b1238" stroke-width="15" stroke-linecap="round"/><path d="M${q.map((a,i)=>i?`C${q[i-1][0]} ${(q[i-1][1]+a[1])/2} ${a[0]} ${(q[i-1][1]+a[1])/2} ${a[0]} ${a[1]}`:a.join(' ')).join('')}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 17"/></svg>`)};
addEventListener('resize',()=>{if(view==='chapter')wire()});

const notes=l=>`<p class="key">${T(l.idea)}</p><h3>Step by step</h3><ol>${l.steps.map(s=>`<li>${T(s)}</li>`).join('')}</ol><div class="eg"><div><h3>Example</h3>${T(l.ex)}</div><div><h3>Watch out!</h3>${T(l.watch)}</div></div>`;
const learn=id=>{view='learn';const s=STAGE[id],c=s.ch;chap=c.n;
 go(`<section class="scene cv">${land(c.n)}${bar('chapter:'+c.n)}<div class="wrap">${s.boss?`<div class="sheet res"><div class="bob" style="width:230px;margin:0 auto">${boss(c.n)}</div><h1>${c.boss}</h1><p class="key">“${c.line}”</p><p>${s.ids.length} review questions from the whole chapter. Each correct answer hurts the guardian. Each miss costs one of your 4 hearts.</p><div class="go"><button class="btn" data-a="start:${id}">Fight</button></div></div>`
 :`<div class="sheet"><h1>${id} ${s.l.name}</h1>${notes(s.l)}<button class="btn" data-a="start:${id}">Start, ${s.ids.length} questions</button></div>`}</div></section>`)};

/* ---- a run ---- */
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const runName=r=>r.id==='final'?'Grand trial':r.id==='miss'?'My mistakes':STAGE[r.id].boss?STAGE[r.id].name:r.id.replace(/[xg]$/,'')+' '+STAGE[r.id].name;
const start=id=>{let ids=id==='final'?shuf(CH.flatMap(c=>shuf([...STAGE['B'+c.n].ids,...(c.n===5?c.lessons.flatMap(l=>STAGE[l.id+'x'].ids):[])]).slice(0,4))):id==='miss'?shuf(S.miss.filter(i=>QB[i])).slice(0,15):STAGE[id].ids;
 if(!ids.length)return home();const hearts=id==='final'||STAGE[id]?.boss?4:0;
 S.run={id,q:[...ids],n:ids.length,i:0,done:0,first:0,streak:0,best:0,gems:0,hearts,max:hearts,ord:shuf([0,1,2,3]),h:{}};save();play()};
const cur=()=>{const r=S.run,k=r.q[r.i];return{r,k,q:QB[k],opts:r.ord.map(j=>j?QB[k].w[j-1]:QB[k].a)}};
const landOf=k=>k[0]==='B'?+k[1]:CH.find(c=>c.lessons.some(l=>l.id===k.split(':')[0].replace(/[xg]$/,''))).n;
const lessonOf=k=>k[0]==='B'?null:STAGE[k.split(':')[0].replace(/[xg]$/,'')].l;
const play=()=>{view='play';const{r,k,q,opts}=cur(),b=r.max>0,ln=landOf(k),l=lessonOf(k),pic=typeof q.a==='object'&&q.a.t!=='tab';talk=[];
 const p=r.done/r.n;if(q.draw&&typeof r.ans==='number')delete r.ans;
 go(`<div class="pl"><section class="scene arena">${land(ln)}${bar('quit',`<span class="chip">${I('fire')}<span id="streak">${r.streak}</span></span>${b?`<span class="chip" id="hearts" role="img" aria-label="${r.hearts} hearts left">${rep(r.max,i=>I(i<r.hearts?'heart':'noheart'))}</span>`:''}`)}
 <div class="fly bob" id="fly" style="--p:${b?6:4+p*66}%">${falcon(S.skin)}</div>${b?`<div class="bs" id="bs">${boss(ln)}</div>${r.i===0?`<div class="say">${CH[ln-1].line}</div>`:''}`:`<svg class="flag" viewBox="0 0 52 90"><path d="M8 4V88" stroke="#2b1238" stroke-width="7" stroke-linecap="round"/><path d="M10 6L50 20L10 38Z" fill="#ff4f3f" stroke="#2b1238" stroke-width="4" stroke-linejoin="round"/></svg>`}
 <div class="trail ${b?'hp':''}" role="progressbar" aria-label="${b?'Guardian health':'Progress'}" aria-valuenow="${Math.round((b?1-p:p)*100)}"><i id="tr" style="width:${(b?1-p:p)*100}%"></i></div></section>
 <section class="desk"><div class="wrap"><div class="meta"><span>${esc(runName(r))}</span><span>${r.i<r.n?`Question ${r.i+1} of ${r.n}`:`Second try, ${r.n-r.done} left`}</span></div>
 <div class="stem"><h2 id="stem" tabindex="-1">${T(q.s)}</h2>${q.fig?fig(q.fig):''}</div>
 ${q.draw?`<div class="lab-w"><div class="bd">${board()}</div><div class="bside"><p id="bstep" aria-live="polite"></p><p id="bxy" class="xy"></p><div class="bb"><button class="tl" data-a="undo" id="b-undo">Undo</button><button class="tl" data-a="clear" id="b-clear">Clear</button></div><button class="btn y" data-a="check" id="b-check">Check my graph</button></div></div>`:''}<div class="ops ${pic?'g':''}" id="ops" ${q.draw?'hidden':''}>${q.draw?'':opts.map((o,i)=>`<button class="op" data-a="pick:${i}" ${typeof o==='object'?`aria-label="Option ${'ABCD'[i]}"`:''}><b>${'ABCD'[i]}</b>${show(o,1)}</button>`).join('')}</div>
 <div id="fb" aria-live="polite"></div>
 <div class="tools"><button class="tl" data-a="hint" id="t-hint">${I('bulb')}Hint</button><button class="tl" data-a="fifty" id="t-fifty" ${q.draw?'hidden':''}>${I('half')}Remove two, ${I('gem')}10</button><button class="tl" data-a="steps" id="t-steps">${I('steps')}Explain it</button>${l?`<button class="tl" data-a="notes" id="t-notes">${I('book')}Lesson notes</button>`:''}<button class="tl" data-a="ask" id="t-ask" ${ai?'':'hidden'}>${I('chat')}Ask Saqr</button></div>
 <div id="help"></div></div></section></div>`);
 if(q.draw)setBoard();
 if(r.ans!=null)reveal(r.ans,true);else if(r.h.out)r.h.out.forEach(i=>{const e=app.querySelectorAll('.op')[i];e.disabled=true;e.classList.add('out')});
 if(r.h.steps||r.h.hint)helpBox(r.h.steps?'steps':'hint')};
const PRAISE=['Perfect strike!','Sharp as a talon!','That’s it!','Brilliant flying!','You nailed it!'],OOPS=['Not quite.','Close, look again.','That one got away.'];
const stepsHtml=q=>`<ol>${q.e.split(' | ').map(s=>`<li>${T(s)}</li>`).join('')}</ol>`;
const helpBox=kind=>{const{k,q}=cur(),h=document.getElementById('help');
 h.innerHTML=kind==='hint'?`<div class="box pop"><h3>Hint</h3><p>${T(q.h)}</p></div>`:kind==='steps'?`<div class="box pop"><h3>How to solve it</h3>${stepsHtml(q)}</div>`:kind==='notes'?`<div class="box pop sheetn"><h3>${esc(lessonOf(k).name)}</h3>${notes(lessonOf(k))}</div>`:'';
 h.scrollIntoView({block:'nearest',behavior:'smooth'})};
/* ---- drawing board ---- */
const isOk=()=>{const{r,q}=cur();return q.draw?r.ans.ok:r.ord[r.ans]===0};
const onLine=(l,p)=>l[0]==='v'?p[0]===l[1]:Math.abs(l[0]*p[0]+l[1]-p[1])<1e-9;
const need=q=>q.draw.length*2+(q.pt?1:0);
const grade=(q,P)=>{const fits=(l,i)=>onLine(l,P[2*i])&&onLine(l,P[2*i+1]),n=q.draw.length;let good=q.draw.map((l,i)=>fits(l,i));if(n===2&&!good.every(Boolean)){const sw=[fits(q.draw[1],0),fits(q.draw[0],1)];if(sw.filter(Boolean).length>good.filter(Boolean).length)good=[sw[1],sw[0]]}
 const pt=!q.pt||P[2*n].every((v,i)=>v===q.pt[i]);return{ok:good.every(Boolean)&&pt,good,pt}};
let curs=[0,0],from=[0,0],hold=-1,showC=false;
const paint=()=>{const{r,q}=cur(),P=r.pts||[],n=q.draw.length,done=r.ans!=null,bl=document.getElementById('bl'),bp=document.getElementById('bp');let L='',D='';
 for(let i=0;i<n;i++)if(P[2*i+1])L+=`<path d="${seg(P[2*i],P[2*i+1])}" stroke="${LC[i]}" stroke-width="4.500" stroke-linecap="round"/>`;
 if(done&&!r.ans.ok)q.draw.forEach(l=>{const a=l[0]==='v'?[l[1],0]:[0,l[1]],b=l[0]==='v'?[l[1],1]:[1,l[0]+l[1]];L+=`<path d="${seg(a,b)}" stroke="#0c8f5e" stroke-width="5" stroke-dasharray="11 7"/>`});
 P.forEach((p,i)=>{const st=i===2*n;D+=st?`<circle cx="${BX(p[0])}" cy="${BY(p[1])}" r="11" fill="#ffc52e" stroke="#2b1238" stroke-width="4"/>`:`<circle cx="${BX(p[0])}" cy="${BY(p[1])}" r="7" fill="${LC[i>>1]}" stroke="#2b1238" stroke-width="2.500"/>`});
 if(done&&q.pt)D+=`<circle cx="${BX(q.pt[0])}" cy="${BY(q.pt[1])}" r="15" fill="none" stroke="#0c8f5e" stroke-width="4"/>`;
 if(showC&&!done)D+=`<path d="M${BX(curs[0])} 20V420M20 ${BY(curs[1])}H420" stroke="#2b1238" stroke-opacity=".35" stroke-width="1.500" stroke-dasharray="4 4"/><circle cx="${BX(curs[0])}" cy="${BY(curs[1])}" r="10" fill="none" stroke="#2b1238" stroke-width="2.500"/>`;
 bl.innerHTML=L;bp.innerHTML=D;
 const k=P.length,i=k>>1,left=need(q)-k,col=['red','blue'][i],step=document.getElementById('bstep');
 step.textContent=done?(r.ans.ok?'Your graph is correct.':'The green dashed line shows the correct graph.'):!left?'Ready? Check your graph. You can still drag a point to move it.':k===2*n?'Now tap the point where the lines cross.':n===2?`Line ${i+1} (${col}): tap ${k%2?'one more point':'two points on it'}.`:k%2?'Tap one more point on the line.':'Tap two points on the line.';
 document.getElementById('bxy').textContent=showC&&!done?`(${N(curs[0])}, ${N(curs[1])})`:P.length?`Last point: (${P[k-1].map(N).join(', ')})`:'';
 document.getElementById('b-check').disabled=left>0;document.getElementById('b-undo').disabled=document.getElementById('b-clear').disabled=!k;
 ['b-check','b-undo','b-clear'].forEach(x=>document.getElementById(x).hidden=done)};
const drop=()=>{const{r,q}=cur(),P=r.pts=r.pts||[];
 const at=P.length,mate=i=>i<2*q.draw.length?i^1:-1,same=i=>P[mate(i)]&&P[mate(i)][0]===curs[0]&&P[mate(i)][1]===curs[1];
 if(hold>=0&&at<need(q)&&curs[0]===from[0]&&curs[1]===from[1])hold=-1;
 if(hold>=0){if(!same(hold))P[hold]=[...curs]}else if(at<need(q)&&!same(at)){P.push([...curs]);SND.tap()}hold=-1;save()};
const setBoard=()=>{const b=document.getElementById('board');showC=false;hold=-1;curs=[0,0];
 const at=e=>{const m=new DOMPoint(e.clientX,e.clientY).matrixTransform(b.getScreenCTM().inverse()),c=v=>Math.max(-10,Math.min(10,Math.round(v)))+0||0;curs=[c((m.x-220)/20),c((220-m.y)/20)];};
 let down=false;const live=()=>S.run&&S.run.ans==null;
 b.addEventListener('pointerdown',e=>{if(!live()||e.button)return;e.preventDefault();b.focus({preventScroll:true});down=true;b.setPointerCapture(e.pointerId);at(e);const P=S.run.pts||[];
  // Dragging an existing point moves it. A plain tap on it still adds a new point there, since two lines can share a point.
  hold=P.findLastIndex(p=>p[0]===curs[0]&&p[1]===curs[1]);from=[...curs];showC=true;paint()});
 b.addEventListener('pointermove',e=>{if(!live()||(!down&&e.pointerType!=='mouse'))return;at(e);showC=true;if(down&&hold>=0){const P=S.run.pts,o=P[hold^1],n=cur().q.draw.length*2;if(hold>=n||!o||o[0]!==curs[0]||o[1]!==curs[1])P[hold]=[...curs]}paint()});
 b.addEventListener('pointerup',()=>{if(!down)return;down=false;drop();showC=false;paint()});
 b.addEventListener('pointercancel',()=>{down=false;hold=-1;showC=false;paint()});b.addEventListener('pointerleave',()=>{if(!down){showC=false;paint()}});
 b.addEventListener('keydown',e=>{if(!live())return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d){curs=curs.map((v,i)=>Math.max(-10,Math.min(10,v+d[i])));showC=true}else if(e.key==='Enter'||e.key===' '){hold=-1;drop()}else if(e.key==='Backspace')return A.undo();else return;e.preventDefault();paint()});
 paint()};
const checkBoard=()=>{const{r,q}=cur();if(r.ans!=null||(r.pts||[]).length<need(q))return;const g=grade(q,r.pts);answer(g,g.ok)};
const boardNote=()=>{const{r,q}=cur(),{good,pt}=r.ans;if(q.draw.length===1)return 'Your line does not match yet. Compare it with the green dashed line.';
 const eq=q.draw.map(eqOf),bad=eq.filter((_,i)=>!good[i]);return bad.length===0?'Both lines are right, but the solution is the point where they cross.':bad.length===1?`${eq.find((_,i)=>good[i])} is right. Look again at ${bad[0]}.`:'Look again at both lines.'};
const pick=i=>{const{r,q}=cur();if(r.ans!=null||q.draw)return;answer(i,r.ord[i]===0)};
const answer=(i,ok)=>{const{r,k}=cur(),again=r.i>=r.n;r.ans=i;
 if(ok){r.done++;r.streak++;r.best=Math.max(r.best,r.streak);const base=r.h.steps?0:r.h.hint||again?5:10,g=base?base+Math.min(r.streak-1,5)*2:0;r.got=g;r.gems+=g;S.gems+=g;if(!again&&!r.h.steps){r.first++;S.miss=S.miss.filter(x=>x!==k)}}
 else{r.streak=0;r.got=0;r.q.push(k);if(r.max)r.hearts--;if(!S.miss.includes(k))S.miss.push(k)}
 save();reveal(i);ok?SND.ok():SND.no()};
const reveal=(i,quiet)=>{const{r,q}=cur(),ok=isOk(),ops=[...app.querySelectorAll('.op')];ops.forEach((e,j)=>{e.disabled=true;e.classList.remove('out');if(r.ord[j]===0)e.classList.add('right');else if(j===i)e.classList.add('wrong');else e.classList.add('out')});
 ['hint','fifty','steps'].forEach(t=>{const e=document.getElementById('t-'+t);if(e)e.hidden=true});document.getElementById('help').innerHTML='';
 const dead=r.max&&r.hearts<=0,last=r.i>=r.q.length-1;
 document.getElementById('fb').innerHTML=`<div class="box pop ${ok?'good':'bad'}"><h3>${ok?PRAISE[r.i%5]:OOPS[r.i%3]} ${ok&&r.got?`<span class="nb">${I('gem')} +${r.got}</span>`:''}</h3>${q.draw&&!ok?`<p>${T(boardNote())}</p>`:''}${ok&&!r.h.why?'':stepsHtml(q)}<div class="go"><button class="btn ${ok?'y':''}" data-a="next" id="next">${dead?'Hearts are gone':last?'See my result':'Next question'}</button>${ok&&!r.h.why?`<button class="tl" data-a="why">${I('steps')}Show me why</button>`:''}</div></div>`;
 if(q.draw)paint();
 document.getElementById('gems').textContent=S.gems;document.getElementById('streak').textContent=r.streak;
 const p=r.done/r.n;document.getElementById('tr').style.width=(r.max?1-p:p)*100+'%';const fly=document.getElementById('fly');fly.innerHTML=falcon(S.skin,ok?'happy':'sad');if(!r.max)fly.style.setProperty('--p',4+p*66+'%');
 if(r.max)document.getElementById('hearts').innerHTML=rep(r.max,j=>I(j<r.hearts?'heart':'noheart'));
 if(!quiet){const bs=document.getElementById('bs');if(bs){fly.style.setProperty('--d',(bs.offsetLeft-fly.offsetLeft-fly.offsetWidth*.6)+'px');fly.classList.remove('bob');fly.classList.add(ok?'strike':'hit');if(ok)setTimeout(()=>bs.classList.add('hit'),200)}
  document.getElementById('next').focus({preventScroll:true});document.getElementById('fb').scrollIntoView({block:'nearest',behavior:'smooth'})}};
const next=()=>{const r=S.run;if(r.ans==null)return;if(r.max&&r.hearts<=0)return result(false);r.i++;delete r.ans;delete r.pts;r.h={};r.ord=shuf([0,1,2,3]);if(r.i>=r.q.length)return result(true);save();play();document.getElementById('stem').focus({preventScroll:true})};
const result=won=>{view='result';const r=S.run,acc=r.first/r.n,st=!won?0:acc>=.9?3:acc>=.7?2:1,s=STAGE[r.id],bonus=won?st*15:0,c=s?s.ch:null;
 S.gems+=bonus;if(r.id!=='miss')S.stars[r.id]=Math.max(starsOf(r.id),st);S.run=null;save();
 const back=c?'chapter:'+c.n:'home';let nx='';if(won&&c&&!s.boss&&!s.extra){const j=c.lessons.indexOf(s.l)+1;nx=j<c.lessons.length?`<button class="btn" data-a="learn:${c.lessons[j].id}">Next lesson</button>`:`<button class="btn" data-a="learn:B${c.n}">Face the guardian</button>`}
 const t=!won?(s?.boss?c.boss+' wins this time':'The trial wins this time'):s?.boss?c.boss+' is defeated!':r.id==='final'?'You conquered the grand trial!':r.id==='miss'?'Mistakes fixed!':acc>=.9?'Outstanding flight!':'Lesson complete!';
 go(`<section class="scene cv">${land(c?c.n:1)}${bar(back)}<div class="wrap"><div class="sheet res">${falcon(S.skin,won?'happy':'sad')}<h1>${t}</h1><div class="big">${starRow(st)}</div><div class="nums"><span><b>${r.first} / ${r.n}</b>right first time, no answer shown</span><span><b>${r.best}</b>best streak</span><span><b>${r.gems+bonus}</b>gems earned</span></div><p>${!won?'Read the worked steps in “Fix my mistakes”, then try again.':st===3?'Three stars. Nothing left to prove here.':`Get ${Math.ceil(r.n*(st===2?.9:.7))} right first time to earn ${st+1} stars.`}</p><div class="go">${nx}<button class="btn ${nx?'w':''}" data-a="start:${r.id}">Play again</button><button class="btn y" data-a="${back}">${c?'Back to the map':'Home'}</button></div></div></div></section>`);
 if(won){SND.win();confetti()}else SND.no()};

/* ---- Ask Saqr: only when the viewer can use Claude ---- */
let ai=null,talk=[],busy=null;
window.claude?.use?.('sample').then(s=>{ai=s;const b=document.getElementById('t-ask');if(b&&s)b.hidden=false}).catch(()=>{});
const plain=o=>typeof o==='object'?JSON.stringify(o):o;
const askBox=()=>{document.getElementById('help').innerHTML=`<div class="box ask pop"><h3>Ask Saqr</h3><div class="qk">${['Explain this in a simpler way','What should I do first?','Show me a similar example'].map(t=>`<button class="tl" data-a="say:${t}">${t}</button>`).join('')}</div><div id="log" aria-live="polite"></div><form id="askf"><input id="askq" maxlength="400" autocomplete="off" aria-label="Your question" placeholder="Type your question"><button class="btn">Ask</button></form></div>`;
 document.getElementById('help').scrollIntoView({block:'nearest',behavior:'smooth'})};
const ask=async text=>{const log=document.getElementById('log');if(!ai||busy||!text.trim()||!log)return;const{r,q}=cur(),me=document.createElement('div'),re=document.createElement('div');me.className='msg me';me.textContent=text;re.className='msg';re.textContent='Saqr is thinking…';log.append(me,re);document.getElementById('askq').value='';
 const answered=r.ans!=null,intro=`You are Saqr, a friendly falcon who tutors Grade 8 students in maths. Use simple English and short sentences, at most 110 words, plain text only (no markdown or LaTeX; write powers like x² or x^5). If the student writes in Arabic, answer in Arabic. Stay on maths.
Question: ${q.s}${q.fig?'\nFigure data: '+plain(q.fig):''}
Correct answer: ${plain(q.a)}${q.draw?'\nThe student answers by plotting points on a coordinate grid from −10 to 10.'+(r.pts?.length?' Points plotted so far: '+JSON.stringify(r.pts):''):'\nWrong options: '+q.w.map(plain).join(' ; ')}
Worked steps: ${q.e}
(Notation: [a//b] is a fraction, ^{ } a power, √{ } a root, ‾{ } a repeating bar.)
${answered?'The student has already answered, so you may discuss the answer fully.':'The student has NOT answered yet. Guide them with the method and one step at a time, but do not reveal the final answer or which option is correct.'}`;
 busy=new AbortController();
 try{const out=await ai([{role:'user',content:intro+'\n\nStudent: '+text+(talk.length?'\n\nEarlier in this chat:\n'+talk.slice(-6).join('\n'):'')}],{signal:busy.signal,cache:false,onText:({text:t})=>{re.textContent=t}});re.textContent=out.text;talk.push('Student: '+text,'Saqr: '+out.text)}
 catch(e){re.textContent=e?.code==='rate_limited'?'Saqr needs a short rest. Try again in a few minutes.':'Saqr can’t answer right now. Use “Hint” or “Explain it” instead.'}
 busy=null};

/* ---- actions ---- */
const confirmBox=(t,p,yes,a)=>{dlg.innerHTML=`<h2>${t}</h2><p style="margin-top:8px">${p}</p><div class="go"><button class="btn" data-a="${a}">${yes}</button><button class="btn w" data-a="shut">Cancel</button></div>`;dlg.showModal()};
const A={home,chapter:n=>chapter(+n),learn,start,resume:()=>play(),
 pick:i=>pick(+i),next,check:checkBoard,undo:()=>{const r=S.run;if(r.ans!=null||!r.pts?.length)return;r.pts.pop();save();paint()},clear:()=>{const r=S.run;if(r.ans!=null)return;r.pts=[];save();paint()},why:()=>{S.run.h.why=1;reveal(S.run.ans,true);document.getElementById('next').focus({preventScroll:true})},
 hint:()=>{S.run.h.hint=1;save();helpBox('hint')},steps:()=>{S.run.h.steps?helpBox('steps'):confirmBox('See the full solution?','The steps show the answer, so this question will earn no gems and will not count towards stars.','Explain it','stepsyes')},stepsyes:()=>{dlg.close();S.run.h.steps=1;save();helpBox('steps')},
 notes:()=>helpBox('notes'),ask:askBox,say:t=>ask(t),
 fifty:()=>{const r=S.run;if(r.h.out||r.ans!=null)return;if(S.gems<10){document.getElementById('help').innerHTML='<div class="box pop"><p>You need 10 gems for this. Correct answers earn gems, and hints are free.</p></div>';return}S.gems-=10;r.h.out=shuf(r.ord.map((o,i)=>o?i:-1).filter(i=>i>=0)).slice(0,2);save();document.getElementById('gems').textContent=S.gems;document.getElementById('t-fifty').disabled=true;r.h.out.forEach(i=>{const e=app.querySelectorAll('.op')[i];e.disabled=true;e.classList.add('out')})},
 quit:()=>{const r=S.run,s=STAGE[r.id];if(r.ans!=null&&r.max&&r.hearts<=0)return result(false);s?chapter(s.ch.n):home()},
 sound:()=>{S.sound=!S.sound;save();app.querySelectorAll('[data-a=sound]').forEach(b=>{b.innerHTML=I(S.sound?'on':'off');b.setAttribute('aria-label',S.sound?'Turn sound off':'Turn sound on')})},
 skin:id=>{const s=SKINS.find(x=>x.id===id);if(!S.own.includes(id)){if(S.gems<s.cost){document.getElementById('shop').textContent=`${s.name} costs ${s.cost} gems. You need ${s.cost-S.gems} more.`;return}S.gems-=s.cost;S.own.push(id);confetti()}S.skin=id;save();const y=scrollY;home();scrollTo(0,y)},
 reset:()=>confirmBox('Reset all progress?','This clears your stars, gems, outfits and saved mistakes on this device.','Reset','resetyes'),resetyes:()=>{Object.assign(S,{gems:0,stars:{},skin:'saker',own:['saker'],miss:[],run:null});save();dlg.close();home()},shut:()=>dlg.close()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[a,...r]=b.dataset.a.split(':');if(!['pick','sound'].includes(a))SND.tap();
 if(a==='start'&&S.run&&S.run.i>0&&S.run.id!==r[0]&&view!=='result'){confirmBox('Leave your saved run?',`You are part-way through “${esc(runName(S.run))}”. Starting this one replaces it.`,'Start new','force:'+r[0]);return}
 if(a==='start'&&S.run&&S.run.id===r[0]&&S.run.i>0)return play();
 if(a==='force'){dlg.close();return start(r[0])}
 A[a]?.(r.join(':'))});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='askf')ask(document.getElementById('askq').value)});
document.addEventListener('keydown',e=>{if(view!=='play'||dlg.open||/INPUT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;const i='1234'.indexOf(e.key)>=0?'1234'.indexOf(e.key):'abcd'.indexOf(e.key.toLowerCase());if(i>=0&&e.key.length===1){const b=app.querySelectorAll('.op')[i];if(b&&!b.disabled)pick(i)}});

const boot=d=>{if(S.run&&!(S.run.q||[]).every(k=>QB[k]))S.run=null;if(S.run&&d?.v==='play')play();else if(d?.v==='chapter'&&d.c)chapter(d.c);else home()};
window.claude?.hot?.snapshot?.(()=>({v:view,c:chap}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data??{});
}
