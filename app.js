/* Pages, progress and quizzes. Progress is kept in this browser only. */
{
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),KEY='math-metro';
let S={st:{},q:null};try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const ALL=LINES.flatMap(l=>l.ls.map(x=>({...x,line:l}))),slug=id=>'lesson-'+id.replace(/\./g,'-'),byHash=()=>ALL.find(l=>'#'+slug(l.id)===location.hash);
const PASS=4,stars=id=>S.st[id]||0,starOf=n=>n===6?3:n===5?2:n>=PASS?1:0;
const col=l=>`--c:${l.c};--on:${l.on};--k:${l.k}`;
const star=on=>`<svg class="star ${on?'on':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.600 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.600 6.800-.8z"/></svg>`;
const starRow=n=>`<span class="stars" role="img" aria-label="${n} of 3 stars">${rep(3,i=>star(i<n))}</span>`;
const MARK=`<svg class="mark" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><path d="M11 24l4-2 5 9 5-19h9"/></svg>`;
const brand=`${MARK}<span><b>Mr. Mustafa Ahmed</b><small>Math Tutor</small></span>`;
const next=()=>ALL.find(l=>!stars(l.id))||ALL[0];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ARR=`<svg class="arr" viewBox="0 0 84 40" aria-hidden="true"><path d="M8 6l16 14L8 34"/><path d="M34 6l16 14-16 14"/><path d="M60 6l16 14-16 14"/></svg>`;
const gameBand=(t,p)=>`<section class="game"><div class="wrap"><div><h2>${t}</h2><p>${p}</p><div class="go">${ARR}<a class="btn" href="${GAME}">Play Falcon Math Quest</a></div></div>
<svg viewBox="0 0 420 250" aria-hidden="true"><circle cx="325" cy="72" r="46" fill="#ffd44a"/><path d="M0 205Q90 140 190 190T420 160V250H0z" fill="#8c1509"/><path d="M0 226Q130 182 250 222T420 206V250H0z" fill="#6d0d04"/><path d="M196 112C150 96 118 58 104 14c44 14 88 34 118 74z" fill="#5b2c12"/><path d="M196 112c-26-9-48-27-64-50 34 6 66 16 88 34z" fill="#8a4a1f"/><path d="M92 150c44-40 104-58 168-50 26 3 40 16 40 32 0 20-22 32-52 32-58 0-96-22-156-14z" fill="#a85c28"/><path d="M150 143c40 12 78 22 106 19 24-3 40-13 43-26-40 12-92 14-149 7z" fill="#fff1dc"/><path d="M92 150l-46 8 38 12-22 14 76-20z" fill="#5b2c12"/><path d="M298 126l30 8-9 14-20-6z" fill="#ffc52e"/><circle cx="280" cy="123" r="6" fill="#1a0b05"/><path d="M268 111q14-6 25 2" stroke="#5b2c12" stroke-width="4" fill="none"/></svg></div></section>`;
const foot=`<footer><div class="wrap"><a class="brand" href="#home">${brand}</a><p>Math Metro is made by Mr. Mustafa Ahmed, Math Tutor.<br><small>This site counts visits. It does not save names or IP addresses.</small></p></div></footer>`;
const top=x=>`<header><div class="wrap"><a class="brand" href="#home" aria-label="Mr. Mustafa Ahmed, Math Tutor. Home">${brand}</a>${x}</div></header>`;
const play=`<a class="play-l" href="${GAME}"><span>Practice more</span>${ARR}<b>Falcon game</b></a>`;

/* ---- home ---- */
const PATHS=['M44 60H470L690 280','M44 140H120L170 190H580L690 300','M44 320H150L190 280H600L640 320H690','M44 430H270L360 340H690','M44 520H530L690 360'];
const home=()=>{const n=next(),done=ALL.filter(l=>stars(l.id)).length,tot=ALL.reduce((a,l)=>a+stars(l.id),0);
 app.innerHTML=top(`<span class="hr">${play}<span class="score">${star(1)}<b>${tot}</b> of ${ALL.length*3}</span></span>`)+`<main>
 <section class="hero"><div class="wrap"><div class="intro"><h1>Math Metro</h1><p>${ALL.length} short Grade 8 lessons on five lines. At each station you play with the idea, learn the trick and take a quiz to stamp your ticket.</p>
 <a class="btn" href="#${slug(n.id)}">${done===ALL.length?'Ride again':done?'Continue':'Start the ride'}: ${n.name}</a>
 <div class="prog"><div role="progressbar" aria-label="Stations stamped" aria-valuemin="0" aria-valuemax="${ALL.length}" aria-valuenow="${done}"><i style="width:${done/ALL.length*100}%"></i></div><p>${done} of ${ALL.length} stations stamped</p></div></div>
 <svg id="net" viewBox="0 0 740 560" aria-hidden="true"></svg></div></section>
 ${gameBand('Practice more with the Falcon game','438 questions from the same lessons. Fly the falcon, collect gems and beat the guardian of each land.')}
 ${LINES.map((l,i)=>{const d=l.ls.filter(x=>stars(x.id)).length;return `<section class="line" style="${col(l)}"><div class="lh"><div class="wrap"><h2>${l.name}</h2><p>${l.say}</p><span>${d===l.ls.length?'Line complete!':`${d} of ${l.ls.length} stamped`}</span></div></div>
 <ol class="wrap">${l.ls.map(x=>`<li class="${stars(x.id)?'done':''} ${x.id===n.id?'next':''}"><a href="#${slug(x.id)}"><span class="dot">${x.id}</span><b>${x.name}</b>${stars(x.id)?starRow(stars(x.id)):`<small>${x.id===n.id?'Next stop':LABS[x.lab].t}</small>`}</a></li>`).join('')}</ol></section>`}).join('')}
 ${gameBand('Finished studying? Now practice more.','Every question you answer in the game makes the next quiz easier.')}</main>${foot}`;
 const net=$('#net');net.innerHTML=PATHS.map((d,i)=>`<path class="tr" d="${d}" stroke="${LINES[i].c}"/>`).join('')+`<a href="${GAME}" tabindex="-1"><rect class="hub" x="660" y="256" width="60" height="128" rx="30"/><text class="hubt" x="690" y="326" text-anchor="middle">Play</text></a>`+LINES.map((l,i)=>`<text class="lt" x="30" y="${[24,104,284,394,484][i]}">${l.name}</text>`).join('');
 const pos=LINES.map((l,i)=>{const p=net.querySelectorAll('.tr')[i],L=p.getTotalLength(),m=l.ls.length,a=20,b=L*[.66,.74,.78,.8,.72][i];return l.ls.map((x,j)=>{const q=p.getPointAtLength(a+(b-a)*j/(m-1));return[x,q.x,q.y]})});
 net.insertAdjacentHTML('beforeend',pos.flat().map(([x,a,b])=>`<g class="stn ${stars(x.id)?'done':''} ${x.id===n.id?'next':''}">${x.id===n.id?`<circle class="ring" cx="${a}" cy="${b}" r="27"/>`:''}<circle cx="${a}" cy="${b}" r="19"/><text x="${a}" y="${b+5}" text-anchor="middle" ${x.id.length>3?'style="font-size:12px"':''}>${x.id}</text></g>`).join(''));
 document.title='Math Metro'};

/* ---- lab ---- */
const lab=(el,L)=>{const s=JSON.parse(JSON.stringify(L.s));let won=false;
 el.innerHTML=`<div class="out"></div><div class="ctl">${L.ctl.map((c,i)=>c.b?`<button class="act" id="c${i}">${tx(c.b)}</button>`:c.o?`<fieldset><legend>${c.l}</legend>${c.o.map(([v,t],j)=>`<button id="c${i}-${j}" data-c="${i}" data-v="${v}">${tx(t)}</button>`).join('')}</fieldset>`:`<label for="c${i}"><span>${tx(c.l)}</span><output id="o${i}"></output><input type="range" id="c${i}" min="${c.min}" max="${c.max}" step="${c.step||1}"></label>`).join('')}</div><p class="goal" role="status"></p>`;
 const out=$('.out',el),goal=$('.goal',el);
 const draw=()=>{const f=document.activeElement,key=f&&out.contains(f)?['d','act','set'].map(k=>f.dataset[k]!=null&&`[data-${k}="${f.dataset[k]}"]`).find(Boolean):null;
  out.innerHTML=L.view(s);if(key)out.querySelector(key)?.focus({preventScroll:true});
  L.ctl.forEach((c,i)=>{if(c.o)el.querySelectorAll(`[data-c="${i}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==s[c.k]));else if(c.k){$('#c'+i,el).value=s[c.k];$('#o'+i,el).textContent=num(s[c.k])}});
  if(!won&&L.ok(s))won=true;goal.className='goal'+(won?' yes':'');const t=(won?'Goal reached! ':'Goal: ')+L.goal;if(goal.textContent!==t)goal.textContent=t};
 el.addEventListener('input',e=>{const c=L.ctl[+e.target.id.slice(1)];if(!c)return;s[c.k]=+e.target.value;c.on?.(s);draw()});
 const act=t=>{const b=t.closest('button,[data-act]');if(!b)return;if(b.dataset.c!=null){const c=L.ctl[b.dataset.c];s[c.k]=+b.dataset.v;c.on?.(s)}else if(b.dataset.set){const[k,v]=b.dataset.set.split(':');s[k]=+v;s.i=0}else if(b.dataset.act)L.act(s,...b.dataset.act.split(':'));else L.ctl[+b.id.slice(1)].f(s);draw()};
 el.addEventListener('click',e=>act(e.target));
 el.addEventListener('keydown',e=>{const d=e.target.dataset;if(d.act&&(e.key==='Enter'||e.key===' ')){e.preventDefault();act(e.target)}
  const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d.d!=null&&v){e.preventDefault();const p=s.m!=null&&!Array.isArray(s.p[0])?s.p:s.p[+d.d],k=n=>Math.max(-6,Math.min(6,n));L.drag(s,+d.d,k(p[0]+v[0]),k(p[1]+v[1]));draw()}});
 if(L.drag){let on=null;const at=e=>{const g=$('.grid',out),r=g.getBoundingClientRect(),[a,b,c,d]=g.dataset.r.split(',').map(Number),u=((e.clientX-r.left)/r.width*400-26)/348,v=((e.clientY-r.top)/r.height*400-26)/348,cl=(n,l,h)=>Math.round(Math.max(l,Math.min(h,n)));return[cl(a+u*(b-a),a,b),cl(d-v*(d-c),c,d)]};
  out.classList.add('drag');
  out.addEventListener('pointerdown',e=>{const p=e.target.closest('[data-d]');if(!p)return;on=+p.dataset.d;try{out.setPointerCapture(e.pointerId)}catch{}e.preventDefault()});
  out.addEventListener('pointermove',e=>{if(on===null)return;L.drag(s,on,...at(e));draw()});
  for(const k of['pointerup','pointercancel'])out.addEventListener(k,()=>on=null)}
 draw()};

/* ---- lesson ---- */
let cur;
const lesson=l=>{cur=l;const i=ALL.findIndex(x=>x.id===l.id),L=LABS[l.lab],nxt=ALL[i+1],prv=ALL[i-1];document.title=l.name+' | Math Metro';
 app.innerHTML=top(`<span class="hr">${play}<a class="all" href="#home">All stations</a></span>`)+`<main class="les" style="${col(l.line)}">
 <section class="lt-h"><div class="wrap"><p>${l.line.name}, station ${l.id}</p><h1 tabindex="-1">${l.name}</h1><p class="hook">${tx(l.hook)}</p>${stars(l.id)?starRow(stars(l.id)):''}</div>
 <nav class="wrap" aria-label="Lesson steps">${[['play','Try it'],['trick','The trick'],['solved','Watch it solved'],['trap','Spot the trap'],['quiz','Quiz']].map(([a,b])=>`<button data-to="${a}">${b}</button>`).join('')}<a href="${GAME}">Practice more: Falcon game</a></nav></section>
 <div class="wrap two"><section id="play" class="play"><h2>${L.t}</h2><p>${L.say}</p><div id="lab"></div><p class="wm">Mr. Mustafa Ahmed, Math Tutor</p></section>
 <section id="trick" class="trick"><h2>The trick</h2><p class="rule">${tx(l.rule)}</p><ul>${l.pts.map(p=>`<li>${tx(p)}</li>`).join('')}</ul></section></div>
 <section id="solved" class="solved"><div class="wrap"><h2>Watch it solved</h2><p>Think of the next step yourself, then tap to check.</p><div class="exs">${l.ex.map(([q,st],k)=>`<article><h3>${tx(q)}</h3><ol>${st.map((t,j)=>`<li ${j?'hidden':''}>${tx(t)}</li>`).join('')}</ol><button class="btn alt" data-ex="${k}">Show next step</button></article>`).join('')}</div></div></section>
 <section id="trap" class="trap"><div class="wrap"><h2>Spot the trap</h2><p class="tq">${tx(l.trap[0])}</p><div class="pair">${(i%2?[2,1]:[1,2]).map(k=>`<button data-trap="${k}">${tx(l.trap[k])}</button>`).join('')}</div><p id="trapw" role="status"></p></div></section>
 <section id="quiz" class="quiz"><div class="wrap" id="qbox"></div></section>
 ${gameBand('Got the idea? Practice more.','Play Falcon Math Quest to use this lesson again. Hints and worked steps are there when you need them.')}
 <nav class="wrap pn" aria-label="Other stations">${prv?`<a href="#${slug(prv.id)}"><small>Previous station</small><b>${prv.name}</b></a>`:'<span></span>'}${nxt?`<a href="#${slug(nxt.id)}"><small>Next station</small><b>${nxt.name}</b></a>`:`<a href="#home"><small>End of the line</small><b>All stations</b></a>`}</nav></main>${foot}`;
 lab($('#lab'),L);quiz()};

/* ---- quiz ---- */
const fresh=()=>{S.q={id:cur.id,i:-1,ord:shuf([0,1,2,3,4,5]),op:rep(6,()=>shuf([1,2,3,4]).join('')).match(/.{4}/g),a:[],ans:null};save()};
const YES=['Correct!','Exactly right!','You got it!','Sharp thinking!','Yes!'],NO=['Not this time.','Close. Look at why.','Good try. Here is the idea.'];
const quiz=foc=>{const b=$('#qbox');if(S.q?.id!==cur.id||!S.q.ord){if(S.q?.id!==cur.id)S.q=null}
 const q=S.q;
 if(!q){b.innerHTML=`<div class="ticket"><div><h2>Stamp your ticket</h2><p>6 questions. Get 4 right to stamp this station, or all 6 for three stars. You can retake it any time.</p><button class="btn" data-q="start">Start the quiz</button></div><div class="stamp ${stars(cur.id)?'on':''}"><b>${cur.id}</b><span>${stars(cur.id)?'Stamped':'Not stamped yet'}</span>${starRow(stars(cur.id))}</div></div>`;return}
 if(q.i>=6){const n=q.a.filter(Boolean).length,s=starOf(n),i=ALL.findIndex(x=>x.id===cur.id),nx=ALL[i+1],full=cur.line.ls.every(x=>stars(x.id));
  b.innerHTML=`<div class="ticket"><div><h2 tabindex="-1">${s===3?'Perfect ride!':s?'Station stamped!':'Almost there.'}</h2><p>You got ${n} of 6 right. ${s===3?'Three stars. Nothing left to prove here.':s?'Want more stars? Ride it once more.':`You need ${PASS}. Read the trick again, then have another go.${n?` You already know ${n} of them.`:' Every try makes it easier.'}`}${s&&full?` You have now stamped every station on the ${cur.line.name} line!`:''}</p>
  <div class="row">${s?`${nx?`<a class="btn" href="#${slug(nx.id)}">Next: ${nx.name}</a>`:''}<button class="btn alt" data-q="start">Try again</button>`:`<button class="btn" data-q="start">Try again</button><button class="btn alt" data-to="trick">Read the trick</button>`}</div></div>
  <div class="stamp ${s?'on':''}"><b>${cur.id}</b><span>${s?'Stamped':'Not stamped yet'}</span>${starRow(s)}<small>Mr. Mustafa Ahmed</small></div></div>
  <a class="more" href="${GAME}"><span><b>${s?'Practice more in the Falcon game':'Practice in the Falcon game, then try again'}</b><small>438 questions, with hints and worked steps</small></span>${ARR}<em>Play</em></a>`;if(foc)$('h2',b).focus({preventScroll:true});return}
 const k=q.ord[q.i],Q=cur.qz[k],typed=typeof Q[2]==='string'&&Q.length<5,f=typed?Q[3]:Q[6],why=typed?Q[2]:Q[5],an=q.ans!=null,good=an&&q.a[q.i],show=typed?(typeof Q[1]==='number'?group(num(Q[1])):`[${Q[1].slice(1).split('/').join('//')}]`):Q[1];
 b.innerHTML=`<div class="qh"><h2>Question ${q.i+1} of 6</h2><div class="pips" aria-hidden="true">${rep(6,i=>`<i class="${i<q.a.length?(q.a[i]?'y':'n'):''}"></i>`)}</div></div>
 <div class="qq ${f?'hasf':''}"><p class="qt" tabindex="-1">${tx(Q[0])}</p>${f?fig(f):''}</div>
 ${typed?`<form id="qf"><label for="ans">Your answer</label><input id="ans" autocomplete="off" inputmode="text" value="${an?tx(q.ans).replace(/<\/?i>/g,''):''}" ${an?'disabled':''}>${an?'':'<button class="btn">Check</button>'}<p id="qm" role="status"></p></form>`:`<div class="opts">${[...q.op[q.i]].map(o=>`<button data-o="${o}" ${an?'disabled':''} class="${an?(o==='1'?'y':o===q.ans?'n':'dim'):''}">${tx(Q[o])}</button>`).join('')}</div>`}
 ${an?`<div class="fb ${good?'y':'n'}" role="status"><b>${good?YES[(k+q.i)%5]:NO[(k+q.i)%3]}</b><p>${good||!typed?'':`The answer is ${tx(show)}. `}${tx(why)}</p><button class="btn" data-q="next">${q.i<5?'Next question':'See my result'}</button></div>`:''}`;
 if(foc)$(an?'.fb .btn':'.qt',b).focus({preventScroll:true})};
const answer=(ans,ok)=>{S.q.ans=ans;S.q.a[S.q.i]=ok;save();quiz(true);$('.fb').scrollIntoView({block:'nearest'})};
const norm=v=>v.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/[−–]/g,'-').replace(/[,\s]/g,'').replace(/^[a-z]=/i,'');
const val=v=>{const m=/^(-?\d*\.?\d+|-?\d+\.)(?:\/(-?\d+))?$/.exec(v);return m?m[1]/(m[2]||1):NaN};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';

app.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.closest('#lab'))return;const d=t.dataset;
 if(d.to)$('#'+d.to).scrollIntoView({behavior:calm()});
 else if(d.ex!=null){const h=t.parentElement.querySelectorAll('li[hidden]');h[0].hidden=false;if(h.length===1)t.remove()}
 else if(d.trap){const ok=d.trap==='2';t.parentElement.querySelectorAll('button').forEach(b=>{b.disabled=true;b.className=b.dataset.trap==='2'?'y':'n'});$('#trapw').innerHTML=`<b>${ok?'You dodged it!':'That is the trap.'}</b> ${tx(cur.trap[3])}`}
 else if(d.o)answer(d.o,d.o==='1');
 else if(d.q==='start'){fresh();S.q.i=0;save();quiz(true);$('#quiz').scrollIntoView({behavior:calm()})}
 else if(d.q==='next'){const q=S.q;q.i++;q.ans=null;if(q.i===6)S.st[cur.id]=Math.max(stars(cur.id),starOf(q.a.filter(Boolean).length));save();quiz(true);$('#quiz').scrollIntoView({behavior:calm()})}});
app.addEventListener('submit',e=>{e.preventDefault();const Q=cur.qz[S.q.ord[S.q.i]],raw=$('#ans').value,v=norm(raw),x=val(v),m=$('#qm');
 if(!Number.isFinite(x)){m.textContent='Type a number, such as 12, −3, 0.5 or 3/4.';return}
 if(typeof Q[1]==='string'){const a=Q[1].slice(1);if(v!==a&&Math.abs(x-val(a))<1e-9){m.textContent='Same value, but write it as a fraction in simplest form.';return}answer(raw.trim(),v===a)}
 else answer(raw.trim(),Math.abs(x-Q[1])<1e-9)});
/* ---- game: its own page, shown inside the site ---- */
const game=()=>{document.title='Falcon Math Quest | Math Metro';app.innerHTML=`<div class="gm">${top(`<a class="all" href="#${cur?slug(cur.id):'home'}">${cur?'Back to my lesson':'Back to lessons'}</a>`)}<iframe src="game/index.html" title="Falcon Math Quest game"></iframe></div>`};
const route=()=>{const l=byHash();if(location.hash===GAME){game();scrollTo(0,0);return}l?lesson(l):home();scrollTo(0,0);if(l)$('h1').focus({preventScroll:true})};
addEventListener('hashchange',route);route();
window.METRO={ALL,val,norm};
}
