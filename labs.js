/* One hands-on activity per lesson. LABS[name] = {say, goal, ok(s), s:{state}, ctl:[controls], view(s)=>html, drag?(s,i,x,y)}
   Controls: {k,l,min,max,step} slider · {k,l,o:[[value,label],...]} choice buttons · {b:label, f(s)} action button */
const MI='−',num=n=>String(+(+n).toFixed(6)).replace('-',MI);
const tx=s=>{let o='',i=0;s=String(s);const grp=(a,b)=>{let d=1,j=i;while(j<s.length&&d){if(s[j]===a)d++;if(s[j]===b)d--;j++}const r=s.slice(i,j-1);i=j;return r};
 while(i<s.length){const c=s[i];
  if(s[i+1]==='{'&&'^√∛‾'.includes(c)){i+=2;const g=tx(grp('{','}'));o+=c==='^'?`<sup>${g}</sup>`:c==='‾'?`<span class="ov">${g}</span>`:`<span class="rt">${c==='∛'?'<sup>3</sup>':''}√<span>${g}</span></span>`}
  else if(c==='['){i++;const g=grp('[',']'),k=g.indexOf('//');o+=k<0?`[${tx(g)}]`:`<span class="f"><span>${tx(g.slice(0,k))}</span><span>${tx(g.slice(k+2))}</span></span>`}
  else{let j=i+1;while(j<s.length&&s[j]!=='['&&!(s[j+1]==='{'&&'^√∛‾'.includes(s[j])))j++;
   o+=s.slice(i,j).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';').replace(/\{([a-z])\}|\{\}|(?<![A-Za-z’&#;])(xy|kx|mx|[xybmnkrwcpgvhdjt])(?![A-Za-z’;])/g,(m,a,b)=>a||b?`<i>${a||b}</i>`:'');i=j}}
 return o};
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d=1)=>{if(!d)return'undefined';if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?num(n):(n<0?MI:'')+`[${Math.abs(n)}//${d}]`};
const coef=(n,d=1)=>{const f=frac(n,d);return f==='1'?'':f===MI+'1'?MI:f};
const plus=b=>b?(b<0?` ${MI} ${num(-b)}`:` + ${num(b)}`):'';
const lin=(n,b,d=1)=>n===0?`y = ${num(b)}`:`y = ${coef(n,d)}x${plus(b)}`;
const pair=(x,y)=>`(${num(x)}, ${num(y)})`;
const std=(a,b,c)=>`${a?coef(a)+'x':''}${b?(a?(b<0?` ${MI} `:' + ')+(Math.abs(b)===1?'':Math.abs(b)):coef(b))+'y':''} = ${num(c)}`;
const pow=(b,e)=>`${b}^{${num(e)}}`,sci=(c,e)=>`${num(c)} × 10^{${num(e)}}`;
const group=s=>{const [a,b]=String(s).split('.');return a.replace(/\B(?=(\d{3})+$)/g,',')+(b?'.'+b:'')};
const big=h=>`<p class="big">${tx(h)}</p>`,say=h=>`<p class="say">${tx(h)}</p>`;
const chips=(a,cls='')=>`<div class="chips ${cls}">${a.map(c=>`<span class="${c[1]||''}">${tx(c[0])}</span>`).join('')}</div>`;
const tab=(rows,hi=-1)=>`<table class="tab">${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td class="${i-1===hi?'hi':''}">${tx(typeof c==='number'?num(c):c)}</td>`:`<th scope="row">${tx(c)}</th>`).join('')}</tr>`).join('')}</table>`;

/* coordinate grid. lines [slope, b, class] or ['v', x, class]; pts [x, y, label, class, dragIndex]; extra(X,Y) adds drawing */
const grid=({x=[-6,6],y=[-6,6],sx=1,sy=1,lines=[],pts=[],extra,name='Coordinate grid',lx=2,ly=2})=>{
 const W=400,H=400,p=26,X=v=>p+(v-x[0])/(x[1]-x[0])*(W-2*p),Y=v=>H-p-(v-y[0])/(y[1]-y[0])*(H-2*p),id='c'+Math.random().toString(36).slice(2,8);
 const x0=Math.max(x[0],Math.min(0,x[1])),y0=Math.max(y[0],Math.min(0,y[1]));let g='';
 for(let v=x[0],i=0;v<=x[1]+1e-9;v+=sx,i++){g+=`<path class="gl" d="M${X(v)} ${p}V${H-p}"/>`;if(v&&Math.round(v/sx)%lx===0)g+=`<text class="ti" x="${X(v)}" y="${Y(y0)+16}" text-anchor="middle">${num(v)}</text>`}
 for(let v=y[0];v<=y[1]+1e-9;v+=sy){g+=`<path class="gl" d="M${p} ${Y(v)}H${W-p}"/>`;if(v&&Math.round(v/sy)%ly===0)g+=`<text class="ti" x="${X(x0)-6}" y="${Y(v)+5}" text-anchor="end">${num(v)}</text>`}
 g+=`<path class="axl" d="M${p-8} ${Y(y0)}H${W-p+8}M${X(x0)} ${p-8}V${H-p+8}"/><text class="an" x="${W-8}" y="${Y(y0)-8}" text-anchor="end">x</text><text class="an" x="${X(x0)+10}" y="16">y</text>`;
 const L=lines.map(l=>l[0]==='v'?`<path class="ln ${l[2]||''}" d="M${X(l[1])} ${p}V${H-p}"/>`:`<path class="ln ${l[2]||''}" d="M${X(x[0])} ${Y(l[0]*x[0]+l[1])}L${X(x[1])} ${Y(l[0]*x[1]+l[1])}"/>`).join('');
 return `<svg class="grid" viewBox="0 0 ${W} ${H}" role="${pts.some(q=>q[4]!=null)?'group':'img'}" aria-label="${name}" data-r="${[...x,...y]}"><clipPath id="${id}"><rect x="${p}" y="${p}" width="${W-2*p}" height="${H-2*p}"/></clipPath>${g}<g clip-path="url(#${id})">${L}</g>${extra?extra(X,Y):''}${pts.map(q=>{const dr=q[4]!=null,r=q[0]>(x[0]+x[1])/2+(x[1]-x[0])*.22;return `<g class="pt ${q[3]||''} ${dr?'dr':''}" ${dr?`data-d="${q[4]}" tabindex="0" role="button" aria-label="Point ${pair(q[0],q[1])}. Use the arrow keys to move it."`:''}>${dr?`<circle class="halo" cx="${X(q[0])}" cy="${Y(q[1])}" r="19"/>`:''}<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="7"/>${q[2]?`<text x="${X(q[0])+(r?-12:12)}" y="${Y(q[1])-12}" text-anchor="${r?'end':'start'}">${q[2]}</text>`:''}</g>`}).join('')}</svg>`};
const fig=f=>f.t?tab(f.t):grid({x:[-5,5],y:[-5,5],lines:f.g,pts:(f.p||[]).map(q=>[...q,pair(...q)]),name:'Graph for this question'});
const opts=a=>a.map((l,i)=>[i,l]);
const nx=(s,k,n,b='Next step')=>({b,f:s=>{s[k]=(s[k]+1)%n}});

const LABS={
/* ---- real numbers ---- */
frac:{t:'The fraction machine',say:'Pick a top and a bottom. The machine divides and shows you what happens.',goal:'Find a fraction whose pattern has 6 repeating digits.',ok:s=>LABS.frac.d(s).r.length===6,
 s:{n:5,d:8},ctl:[{k:'n',l:'Top',min:1,max:20},{k:'d',l:'Bottom',min:2,max:16}],
 d:s=>{let r=s.n%s.d,seen={},q='',st=-1;while(r){if(r in seen){st=seen[r];break}seen[r]=q.length;r*=10;q+=Math.floor(r/s.d);r%=s.d}return{w:Math.floor(s.n/s.d),a:st<0?q:q.slice(0,st),r:st<0?'':q.slice(st)}},
 view(s){const r=this.d(s),rp=r.r?r.r+r.r+(r.r.length<4?r.r:''):'';
  return big(`[${s.n}//${s.d}] = ${s.n} ÷ ${s.d}`)+`<p class="digits">${num(r.w)}${r.a||r.r?'.':''}${r.a}<mark>${r.r}</mark>${rp?`<span>${rp}…</span>`:''}</p>`+
   say(r.r?`It repeats. The block ${r.r} comes back forever, so we write ${r.w}.${r.a}‾{${r.r}}.`:r.a?'It stops. The remainder reached 0, so this decimal terminates.':'It divides exactly. A whole number is rational too.')}},
tiles:{t:'Build a square floor',say:'You have some tiles. Can you lay them as a perfect square?',goal:'Find a perfect square bigger than 50.',ok:s=>s.n>50&&Number.isInteger(Math.sqrt(s.n)),
 s:{n:20},ctl:[{k:'n',l:'Tiles',min:1,max:100}],
 view(s){const f=Math.floor(Math.sqrt(s.n)),c=f*f===s.n,w=c?f:f+1;
  return `<div class="tiles" style="--w:${w}">${rep(w*w,i=>{const r=Math.floor(i/w),k=i%w;const inn=r<f&&k<f,ex=!inn&&(r<f?r:f+k)<s.n-f*f;return `<i class="${inn?'a':ex?'b':''}"></i>`})}</div>`+
   big(c?`√{${s.n}} = ${f}`:`${f} < √{${s.n}} < ${f+1}`)+say(c?`A perfect square! ${f} × ${f} = ${s.n}, so the side is exactly ${f}.`:`A ${f} by ${f} square uses ${f*f} tiles, with ${s.n-f*f} left over. The side of a true square would be between ${f} and ${f+1}.`)}},
cube:{t:'Stack a cube',say:'Change the edge. Then flip the sign and see what a cube does that a square cannot.',goal:'Make a cube root of −125.',ok:s=>s.e===5&&s.g===-1,
 s:{e:3,g:1},ctl:[{k:'e',l:'Edge',min:1,max:6},{k:'g',l:'Sign',o:[[1,'Positive'],[-1,'Negative']]}],
 view(s){const n=s.e,u=Math.min(30,140/n),c=u*.866,h=u*.5,ox=170,oy=20,P=(x,y,z)=>`${(ox+(x-y)*c).toFixed(1)},${(oy+(x+y)*h+(n-z)*u).toFixed(1)}`;let g='';
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){g+=`<polygon class="t" points="${P(i,j,n)} ${P(i+1,j,n)} ${P(i+1,j+1,n)} ${P(i,j+1,n)}"/><polygon class="l" points="${P(i,n,j)} ${P(i+1,n,j)} ${P(i+1,n,j+1)} ${P(i,n,j+1)}"/><polygon class="r" points="${P(n,i,j)} ${P(n,i+1,j)} ${P(n,i+1,j+1)} ${P(n,i,j+1)}"/>`}
  const e=s.g*n,b=e<0?`(${num(e)})`:e;return `<svg class="cube" viewBox="0 0 340 320" role="img" aria-label="A cube with edge ${n}">${g}</svg>`+big(`${b} × ${b} × ${b} = ${num(e**3)}`)+big(`∛{${num(e**3)}} = ${num(e)}`)+say(e<0?'Three negatives give a negative, so a negative number has a real cube root.':`${n**3} small cubes make a cube with edge ${n}.`)}},
zoom:{t:'Zoom into a root',say:'Press zoom to look 10 times closer. Does the number ever land on a mark?',goal:'Zoom 5 times into a root that never lands.',ok:s=>s.z>=5&&!Number.isInteger(Math.sqrt(s.n)),
 s:{n:2,z:0},ctl:[{k:'n',l:'Number inside the root',min:2,max:30,on:s=>s.z=0},{b:'Zoom in 10×',f:s=>s.z=Math.min(6,s.z+1)},{b:'Zoom out',f:s=>s.z=Math.max(0,s.z-1)}],
 view(s){const v=Math.sqrt(s.n),k=10**s.z,lo=Math.floor(v*k+1e-9)/k,hi=lo+1/k,X=x=>20+(x-lo)*k*360,ex=Number.isInteger(v);
  return `<svg class="nl" viewBox="0 0 400 120" role="img" aria-label="Number line from ${lo.toFixed(s.z)} to ${hi.toFixed(s.z)}"><path class="axl" d="M10 70H390"/>${rep(11,i=>`<path class="axl" d="M${20+i*36} ${i%10?62:54}V${i%10?78:86}"/>`)}<text x="12" y="108">${lo.toFixed(s.z)}</text><text x="388" y="108" text-anchor="end">${hi.toFixed(s.z)}</text><path class="pin" d="M${X(v)} 68l-11 -22a13 13 0 1 1 22 0z"/></svg>`+
   big(ex?`√{${s.n}} = ${v}`:`${lo.toFixed(s.z)} < √{${s.n}} < ${hi.toFixed(s.z)}`)+say(ex?'It lands exactly on a whole number. This root is rational.':s.z<2?'It sits between two marks. Zoom in to trap it more tightly.':'Still between two marks. It never lands and no pattern appears: this root is irrational.')}},
/* ---- exponents ---- */
power:{t:'The repeat button',say:'Set the base and the exponent. Then switch the brackets on and off.',goal:'Find a power equal to −81.',ok:s=>LABS.power.v(s)===-81,
 s:{b:2,n:5,g:0},ctl:[{k:'b',l:'Base',min:2,max:6},{k:'n',l:'Exponent',min:1,max:6},{k:'g',l:'Sign',o:[[0,'b'],[1,'(−b)'],[2,'−b, no brackets']]}],
 v:s=>s.g===1?(-s.b)**s.n:s.g===2?-(s.b**s.n):s.b**s.n,
 view(s){const b=s.g===1?`(−${s.b})`:s.b,v=this.v(s);return big(`${s.g===2?MI:''}${b}^{${s.n}}`)+chips([...(s.g===2?[[MI,'op']]:[]),...Array.from({length:s.n},()=>[b])])+big(`= ${v<0?MI:''}${group(Math.abs(v))}`)+
  say(s.g===1?`The brackets repeat −${s.b}. ${s.n} negatives is ${s.n%2?'an odd number, so the answer is negative.':'an even number, so the answer is positive.'}`:s.g===2?`No brackets: only ${s.b} is repeated, then one minus sign goes in front.`:`${s.b} is used ${s.n} time${s.n>1?'s':''}.`)}},
join:{t:'Pour the bags together',say:'Every chip is one factor. Count the chips to get the new exponent.',goal:'Make 5 to the power 12 using power of a power.',ok:s=>s.t===1&&s.m*s.n===12,
 s:{t:0,m:3,n:2},ctl:[{k:'t',l:'What to build',o:[[0,'Product'],[1,'Power of a power'],[2,'Power of a product']]},{k:'m',l:'First exponent',min:1,max:5},{k:'n',l:'Second exponent',min:1,max:5}],
 view(s){const{t,m,n}=s,f=k=>Array.from({length:k},()=>['5']);
  return t===0?big(`5^{${m}} · 5^{${n}}`)+`<div class="bags">${chips(f(m))}${chips(f(n),'alt')}</div>`+big(`= 5^{${m} + ${n}} = 5^{${m+n}}`)+say(`${m} chips and ${n} chips make ${m+n} chips. Add.`)
  :t===1?big(`(5^{${m}})^{${n}}`)+`<div class="bags">${rep(n,()=>chips(f(m)))}</div>`+big(`= 5^{${m} × ${n}} = 5^{${m*n}}`)+say(`${n} bag${n>1?'s':''} with ${m} in each make ${m*n} chips. Multiply.`)
  :big(`(2x)^{${n}}`)+`<div class="bags">${rep(n,()=>chips([['2'],['x','alt']]))}</div>`+big(`= 2^{${n}}x^{${n}} = ${2**n}x^{${n}}`)+say(`Every bag has a 2 and an x, so both get the power ${n}. (Only the second slider matters here.)`)}},
cancel:{t:'Knock them out',say:'A factor on top cancels the same factor below. Tap until one side is empty.',goal:'Cancel every pair you can.',ok:s=>s.c===Math.min(s.m,s.n)&&s.c>0,
 s:{m:6,n:4,c:0},ctl:[{k:'m',l:'Top exponent',min:1,max:9,on:s=>s.c=0},{k:'n',l:'Bottom exponent',min:1,max:6,on:s=>s.c=0},{b:'Cancel a pair',f:s=>s.c=Math.min(s.c+1,s.m,s.n)},{b:'Start again',f:s=>s.c=0}],
 view(s){const{m,n,c}=s,row=k=>chips(Array.from({length:k},(_,i)=>['4',i<c?'gone':''])),d=m-n,done=c===Math.min(m,n);
  return big(`[4^{${m}}//4^{${n}}]`)+`<div class="over">${row(m)}<hr>${row(n)}</div>`+(done?big(`= 4^{${m} ${MI} ${n}} = 4^{${num(d)}}`):big(`${c} pair${c===1?'':'s'} gone`))+
   say(done?(d>0?`${d} left on top. That is what subtracting the exponents tells you.`:d===0?'Everything cancelled, leaving 1. So 4^{0} = 1.':`${-d} left on the bottom, so 4^{${num(d)}} = [1//4^{${-d}}].`):'Each pair is 4 ÷ 4 = 1, so it changes nothing.')}},
stairs:{t:'Walk down the power stairs',say:'Each step down divides by the base. Keep going past zero.',goal:'Reach the exponent −3.',ok:s=>s.e===-3,
 s:{b:2,e:3},ctl:[{k:'b',l:'Base',o:[[2,'2'],[3,'3'],[10,'10']]},{b:'Step down',f:s=>s.e=Math.max(-3,s.e-1)},{b:'Step up',f:s=>s.e=Math.min(3,s.e+1)}],
 view(s){const v=e=>e>=0?String(s.b**e):`[1//${s.b**-e}]`;return `<div class="stairs">${[3,2,1,0,-1,-2,-3].map((e,i)=>`<div style="--i:${i}" class="${e===s.e?'on':''}"><b>${tx(pow(s.b,e))}</b><span>${e>=s.e?tx(v(e)):'?'}</span></div>`).join('')}</div>`+big(`${pow(s.b,s.e)} = ${v(s.e)}`)+
  say(s.e>0?`Next step: divide by ${s.b}.`:s.e===0?`${s.b} ÷ ${s.b} = 1. That is why the power 0 gives 1.`:`Still dividing by ${s.b}. The number is tiny, but it is never negative.`)}},
round:{t:'The rounding desk',say:'Set the digit and the exponent so your estimate matches the real number.',goal:'Match three different numbers.',ok:s=>s.w.length>=3,
 Q:[['Dates packed in a year','1,540,000,000',2,9],['Width of a hair, in metres','0.0000720',7,-5],['Seconds in a year','31,536,000',3,7],['Length of an ant, in metres','0.00437',4,-3],['People at a stadium','58,300',6,4]],
 s:{q:2,d:5,e:4,w:[]},ctl:[{k:'q',l:'Number',o:[[0,'Dates'],[1,'Hair'],[2,'Year'],[3,'Ant'],[4,'Stadium']]},{k:'d',l:'Digit',min:1,max:9},{k:'e',l:'Exponent',min:-6,max:10}],
 view(s){const[n,v,d,e]=this.Q[s.q],a=s.d===d,b=s.e===e;if(a&&b&&!s.w.includes(s.q))s.w.push(s.q);const val=s.e>=0?group(s.d*10**s.e):(s.d*10**s.e).toFixed(-s.e);
  return say(n)+big(v)+`<p class="big ${a&&b?'yes':''}">${tx(`≈ ${sci(s.d,s.e)}`)}</p>`+say(`Your estimate is ${val}.`)+say(a&&b?'That is it! One digit and one power of 10.':a?`The digit is right. Your number is too ${s.e>e?'big':'small'}.`:b?'The exponent is right. Check how the first digit rounds.':'Look at the first nonzero digit, then round it.')}},
decimal:{t:'Slide the decimal point',say:'Move the point until exactly one nonzero digit is in front of it.',goal:'Get the front number between 1 and 10.',ok:s=>LABS.decimal.f(s).ok,
 Q:[['4700000',7],['000052',1],['93000',5],['00608',1]],
 s:{q:0,p:7},ctl:[{k:'q',l:'Number',o:[[0,'4,700,000'],[1,'0.00052'],[2,'93,000'],[3,'0.0608']],on:s=>s.p=LABS.decimal.Q[s.q][1]},{b:'◀ Move left',f:s=>s.p=Math.max(1,s.p-1)},{b:'Move right ▶',f:s=>s.p=Math.min(LABS.decimal.Q[s.q][0].length,s.p+1)}],
 f(s){const[d,p]=this.Q[s.q],v=+(d.slice(0,s.p)+'.'+d.slice(s.p)),e=p-s.p;return{v,e,ok:v>=1&&v<10}},
 view(s){const[d]=this.Q[s.q],{v,e,ok}=this.f(s);return `<p class="slots">${[...d].map((c,i)=>`<b>${c}</b>${i===s.p-1?'<em></em>':''}`).join('')}</p><p class="big ${ok?'yes':''}">${tx(`${group(num(v))} × 10^{${num(e)}}`)}</p>`+
  say(ok?`Done! The point moved ${Math.abs(e)} places. ${e>0?'Big number, positive exponent.':'Small number, negative exponent.'}`:v>=10?`${group(num(v))} is too big. Slide left: each move adds 1 to the exponent.`:`${num(v)} is less than 1. Slide right: each move takes 1 from the exponent.`)}},
sciop:{t:'Four operations, one desk',say:'Choose an operation and two numbers. Tap through the working.',goal:'Find a product that needs fixing at the end.',ok:s=>s.o===2&&s.a*s.c>=10&&s.i===2,
 s:{o:0,a:6,m:5,c:3,n:4,i:0},ctl:[{k:'o',l:'Operation',o:[[0,'+'],[1,'−'],[2,'×'],[3,'÷']],on:s=>s.i=0},{k:'a',l:'First front number',min:1,max:9,on:s=>s.i=0},{k:'m',l:'First exponent',min:1,max:9,on:s=>s.i=0},{k:'c',l:'Second front number',min:1,max:9,on:s=>s.i=0},{k:'n',l:'Second exponent',min:1,max:9,on:s=>s.i=0},{b:'Next step',f:s=>s.i=(s.i+1)%3}],
 view(s){const{o,a,m,c,n}=s,op='+−×÷'[o],r=v=>+v.toPrecision(8);let v,e,l;
  if(o<2){e=Math.max(m,n);const A=r(a*10**(m-e)),C=r(c*10**(n-e));v=r(o?A-C:A+C);l=[m===n?`Powers match already: both are 10^{${m}}.`:`Match the powers: ${sci(m<n?a:c,Math.min(m,n))} = ${sci(m<n?A:C,e)}.`,`${num(A)} ${op} ${num(C)} = ${num(v)}, so ${sci(v,e)}.`]}
  else{v=r(o===2?a*c:a/c);e=o===2?m+n:m-n;const w=+v.toFixed(3);l=[`Front numbers: ${a} ${op} ${c} ${w===v?'=':'≈'} ${num(w)}.`,`Exponents: ${m} ${o===2?'+':MI} ${n} = ${num(e)}, so ${sci(w,e)}.`];v=w}
  let V=v,E=e;while(V&&Math.abs(V)>=10){V=r(V/10);E++}while(V&&Math.abs(V)<1){V=r(V*10);E--}
  l.push(!v?'They are equal, so the answer is 0.':V===v?`Check: ${num(v)} is ready. Answer: ${sci(v,e)}.`:`Fix it: the front number must be at least 1 and less than 10. ${sci(V,E)}.`);
  return big(`(${sci(a,m)}) ${op} (${sci(c,n)})`)+`<ol class="work">${l.map((t,i)=>`<li class="${i<=s.i?'':'hid'}">${i<=s.i?tx(t):'…'}</li>`).join('')}</ol>`}},
/* ---- lines ---- */
points:{t:'Drop the dots',say:'Slide x, then drop the point. After two dots the line shows itself.',goal:'Drop 4 points on one line.',ok:s=>s.d.length>=4,
 Q:[[2,-1],[-1,2],[.5,1],[0,3],['v',3]],s:{q:0,x:0,d:[]},ctl:[{k:'q',l:'Equation',o:[[0,'y = 2x − 1'],[1,'y = −x + 2'],[2,'y = ½x + 1'],[3,'y = 3'],[4,'x = 3']],on:s=>s.d=[]},{k:'x',l:'Slide',min:-4,max:4},{b:'Drop the point',f:s=>{const p=LABS.points.p(s).join();if(!s.d.includes(p))s.d.push(p)}}],
 p(s){const[m,b]=this.Q[s.q];return m==='v'?[b,s.x]:[s.x,m*s.x+b]},
 view(s){const[m,b]=this.Q[s.q],p=this.p(s),v=m==='v';return grid({y:[-10,10],sy:1,ly:2,lines:s.d.length>1?[[m,b]]:[],pts:[...s.d.map(q=>q.split(',').map(Number)),[...p,pair(...p),'alt']]})+
  big(v?`x is always 3, y = ${num(p[1])}`:m===0?`x = ${num(s.x)}, y is always 3`:`x = ${num(s.x)}, y = ${num(p[1])}`)+say(s.d.length>1?(v?'x never changes, so the line stands straight up.':m===0?'y never changes, so the line is flat.':'Every dot you drop sits on the same line.'):'Drop this point, move the slider and drop another.')}},
slope:{t:'Drag the hill',say:'Drag the two points. Watch the rise, the run and the slope.',goal:'Make a line with an undefined slope.',ok:s=>s.p[0][0]===s.p[1][0]&&s.p[0][1]!==s.p[1][1],
 s:{p:[[-2,-1],[2,2]]},ctl:[{b:'Make it flat',f:s=>s.p[1][1]=s.p[0][1]},{b:'Flip it',f:s=>{const t=s.p[0][1];s.p[0][1]=s.p[1][1];s.p[1][1]=t}}],
 drag(s,i,x,y){const o=s.p[1-i];if(o[0]!==x||o[1]!==y)s.p[i]=[x,y]},
 view(s){let[a,b]=s.p;if(a[0]>b[0])[a,b]=[b,a];const dx=b[0]-a[0],dy=b[1]-a[1];
  return grid({lines:dx?[[dy/dx,a[1]-dy/dx*a[0]]]:[['v',a[0]]],pts:s.p.map((q,i)=>[...q,pair(...q),i?'alt':'',i]),extra:(X,Y)=>dx&&dy?`<path class="run" d="M${X(a[0])} ${Y(a[1])}H${X(b[0])}"/><path class="rise" d="M${X(b[0])} ${Y(a[1])}V${Y(b[1])}"/>`:''})+
   big(`m = [rise//run] = [${num(dy)}//${num(dx)}]${dx?` = ${frac(dy,dx)}`:''}`)+say(!dx?'Run is 0 and you cannot divide by 0. The slope is undefined.':!dy?'No rise at all: slope 0.':dy>0?'Uphill from left to right: positive slope.':'Downhill from left to right: negative slope.')}},
race:{t:'The race from zero',say:'Set each runner’s speed in metres per second, then move the clock.',goal:'Make runner B win by 12 metres or more.',ok:s=>(s.b-s.a)*s.t>=12,
 s:{a:3,b:2,t:4},ctl:[{k:'a',l:'Runner A speed',min:1,max:8},{k:'b',l:'Runner B speed',min:1,max:8},{k:'t',l:'Seconds',min:0,max:6}],
 view(s){const A=s.a*s.t,B=s.b*s.t;return `<div class="track"><p><b>A</b><span><i style="left:${A/48*100}%"></i></span>${A} m</p><p class="alt"><b>B</b><span><i style="left:${B/48*100}%"></i></span>${B} m</p></div>`+grid({x:[0,6],y:[0,48],sy:4,ly:2,lx:1,lines:[[s.a,0],[s.b,0,'alt']],pts:[[s.t,A,'A'],[s.t,B,'B','alt']]})+big(`A: y = ${coef(s.a)}x, B: y = ${coef(s.b)}x`)+
  say(s.a===s.b?'Same rate, same line. It is a tie.':`${s.a>s.b?'A':'B'} is faster, and its line is steeper. The slope is the speed.`)}},
match:{t:'Turn the two dials',say:'Move your solid line until it covers the dashed line.',goal:'Match 3 dashed lines.',ok:s=>s.w>=3,
 s:{m:1,b:0,T:[2,-1],w:0,l:0},ctl:[{k:'m',l:'Slope m',min:-4,max:4,step:.5},{k:'b',l:'Intercept b',min:-5,max:5},{b:'New dashed line',f:s=>{let t;do t=[Math.round(Math.random()*12-6)/2,Math.round(Math.random()*8-4)];while((t[0]===s.m&&t[1]===s.b)||!t[0]);s.T=t;s.l=0}}],
 view(s){const m=s.m===s.T[0],b=s.b===s.T[1];if(m&&b&&!s.l){s.l=1;s.w++}return grid({lines:[[...s.T,'dash'],[s.m,s.b]],pts:[[0,s.b,'b']]})+`<p class="big ${m&&b?'yes':''}">${tx(lin(s.m*2,s.b,2))}</p>`+
  say(m&&b?`Matched! That is ${s.w} so far. Press New dashed line.`:b?'The start is right. Now fix the steepness with m.':m?'The steepness is right. Slide it up or down with b.':'Start with b: where does the dashed line cross the y-axis?')}},
cover:{t:'The cover-up trick',say:'Pens cost 2 riyals, notebooks cost 3. Cover one item to find where the line hits each axis.',goal:'Find both intercepts, then draw the line.',ok:s=>s.x&&s.y,
 s:{A:2,B:3,C:12,x:0,y:0},ctl:[{k:'A',l:'Pen price',min:1,max:4,on:s=>s.x=s.y=0},{k:'B',l:'Notebook price',min:1,max:4,on:s=>s.x=s.y=0},{k:'C',l:'Money to spend',min:12,max:24,step:12,on:s=>s.x=s.y=0},{b:'Cover the notebooks',f:s=>s.x=1},{b:'Cover the pens',f:s=>s.y=1}],
 view(s){const{A,B,C}=s,xi=C/A,yi=C/B;return `<p class="big"><span class="${s.y&&!s.x?'cov':''}">${tx(coef(A)+'x')}</span> + <span class="${s.x&&!s.y?'cov':''}">${tx(coef(B)+'y')}</span> = ${C}</p>`+grid({x:[0,C],y:[0,C],sx:C/12,sy:C/12,lines:s.x&&s.y?[[-A/B,yi]]:[],pts:[...(s.x?[[xi,0,pair(xi,0)]]:[]),...(s.y?[[0,yi,pair(0,yi),'alt']]:[])]})+
  say(s.x&&s.y?`${xi} pens and no notebooks, or ${yi} notebooks and no pens. Whole-number points on the line between them are other ways to spend ${C} riyals.`:s.x?`No notebooks: ${coef(A)}x = ${C}, so x = ${xi}. Now cover the pens.`:s.y?`No pens: ${coef(B)}y = ${C}, so y = ${yi}. Now cover the notebooks.`:'Nothing plotted yet. Cover one item to begin.')}},
detect:{t:'Line detective',say:'Two clues are on the board. Set m and b so your line passes through both.',goal:'Solve 3 cases.',ok:s=>s.w.length>=3,
 Q:[[[0,-2],[2,4]],[[0,5],[4,1]],[[-2,1],[2,3]],[[-3,-4],[1,-4]],[[-1,5],[2,-1]]],
 s:{q:0,m:1,b:0,w:[]},ctl:[{k:'q',l:'Case',o:[[0,'A'],[1,'B'],[2,'C'],[3,'D'],[4,'E']]},{k:'m',l:'Slope m',min:-4,max:4,step:.5},{k:'b',l:'Intercept b',min:-5,max:5}],
 view(s){const P=this.Q[s.q],h=P.map(([x,y])=>s.m*x+s.b===y),ok=h[0]&&h[1];if(ok&&!s.w.includes(s.q))s.w.push(s.q);
  return grid({lines:[[s.m,s.b]],pts:P.map((p,i)=>[...p,pair(...p),h[i]?'ok':'alt'])})+`<p class="big ${ok?'yes':''}">${tx(lin(s.m*2,s.b,2))}</p>`+say(ok?'Case solved. Both clues are on your line.':h[0]||h[1]?'One clue is on your line. Get the slope from rise ÷ run.':'Hint: count the rise and the run between the two clues.')}},
anchor:{t:'Pin the line anywhere',say:'Drag the pin and change the slope. The equation follows the pin.',goal:'Pin the line at a point where x is negative and y is positive.',ok:s=>s.p[0]<0&&s.p[1]>0,
 s:{p:[2,1],m:2},ctl:[{k:'m',l:'Slope m',min:-4,max:4}],drag(s,i,x,y){s.p=[x,y]},
 view(s){const[x,y]=s.p,m=s.m;return grid({lines:[[m,y-m*x]],pts:[[x,y,pair(x,y),'',0]]})+big(`y ${y<0?'+':MI} ${Math.abs(y)} = ${num(m)}(x ${x<0?'+':MI} ${Math.abs(x)})`)+say(`Tidied up, the same line is ${lin(m,y-m*x)}.`)+say(x<0||y<0?'See the plus? Subtracting a negative turns into adding.':'The numbers in the equation are the pin, with their signs flipped.')}},
/* ---- systems ---- */
meet:{t:'Where do they meet?',say:'Slide x. Two dots ride along two lines. Stop when they touch.',goal:'Find the meeting point of all three pairs.',ok:s=>s.w.length>=3,
 Q:[[1,1,-1,5],[2,-3,-1,3],[1,3,-2,-3]],s:{q:0,x:-3,w:[]},ctl:[{k:'q',l:'Pair',o:[[0,'1'],[1,'2'],[2,'3']],on:s=>s.x=s.q===2?3:-3},{k:'x',l:'x',min:-4,max:4}],
 view(s){const[a,b,c,d]=this.Q[s.q],p=a*s.x+b,q=c*s.x+d,k=p===q;if(k&&!s.w.includes(s.q))s.w.push(s.q);
  return grid({y:[-8,8],lines:[[a,b],[c,d,'alt']],pts:[[s.x,p,k?pair(s.x,p):''],[s.x,q,'','alt']]})+tab([['Equation',lin(a,b),lin(c,d)],[`x = ${num(s.x)}`,`y = ${num(p)}`,`y = ${num(q)}`]])+`<p class="big ${k?'yes':''}">${tx(k?`Solution: ${pair(s.x,p)}`:`The gap is ${Math.abs(p-q)}`)}</p>`+say(k?'Same x, same y, both equations true.':'Different y values, so this x is not the solution. Make the gap smaller.')}},
swap:{t:'The swap',say:'One letter is ready to be replaced. Choose what goes in its place.',goal:'Solve all three puzzles.',ok:s=>s.w.length>=3,
 Q:[{e:['y = 2x + 1','x + y = 13'],l:'x + ',r:' = 13',v:'y',o:['(2x + 1)','2x','(13 − x)'],w:['3x + 1 = 13','3x = 12, so x = 4','y = 2(4) + 1 = 9','The solution is (4, 9)']},
    {e:['x = y + 3','2x + 3y = 21'],l:'2',r:' + 3y = 21',v:'x',o:['y + 3','(y + 3)','(x − 3)'],a:1,w:['2y + 6 + 3y = 21','5y = 15, so y = 3','x = 3 + 3 = 6','The solution is (6, 3)']},
    {e:['x + 2y = 11','3x − y = 5'],l:'3',r:' − y = 5',v:'x',o:['(11 + 2y)','(2y − 11)','(11 − 2y)'],a:2,w:['33 − 6y − y = 5','−7y = −28, so y = 4','x = 11 − 2(4) = 3','The solution is (3, 4)']}],
 s:{q:0,p:-1,i:0,w:[]},ctl:[{k:'q',l:'Puzzle',o:[[0,'1'],[1,'2'],[2,'3']],on:s=>{s.p=-1;s.i=0}},{b:'Next step',f:s=>{if(LABS.swap.good(s))s.i=Math.min(4,s.i+1)}}],
 good(s){return s.p===(this.Q[s.q].a||0)},
 view(s){const q=this.Q[s.q],g=this.good(s);if(g&&s.i===4&&!s.w.includes(s.q))s.w.push(s.q);
  return chips(q.e.map((e,i)=>[e,i?'alt':'']))+`<p class="big">${tx(q.l)}<span class="slot ${g?'yes':s.p>=0?'no':''}">${s.p<0?tx(q.v+' = ?'):tx(q.o[s.p])}</span>${tx(q.r)}</p><div class="pick">${q.o.map((o,i)=>`<button data-set="p:${i}" aria-pressed="${s.p===i}">${tx(o)}</button>`).join('')}</div>`+
  (g?`<ol class="work">${q.w.map((w,i)=>`<li class="${i<s.i?'':'hid'}">${i<s.i?tx(w):'…'}</li>`).join('')}</ol>`+say(s.i<4?'Good swap. Now press Next step.':'Solved. Try the next puzzle.'):say(s.p<0?`What is ${q.v} equal to? Use the first equation.`:q.v==='x'&&s.q===1&&s.p===0?'Almost! Without brackets, only y gets multiplied by 2.':'That is not equal to the letter. Look at the first equation again.'))}},
elim:{t:'Make a letter vanish',say:'Multiply the second equation if you need to, then add or subtract.',goal:'Eliminate a letter in all three systems.',ok:s=>s.w.length>=3,
 Q:[[[2,1,11],[1,-1,1],[4,3]],[[5,2,19],[3,2,13],[3,2]],[[2,3,18],[5,-1,11],[3,4]]],s:{q:0,k:1,o:-1,w:[]},
 ctl:[{k:'q',l:'System',o:[[0,'1'],[1,'2'],[2,'3']],on:s=>s.k=1},{k:'k',l:'Multiply equation 2 by',min:1,max:5},{k:'o',l:'Then',o:[[1,'Add'],[-1,'Subtract']]}],
 view(s){const[a,b,sol]=this.Q[s.q],B=b.map(v=>v*s.k),r=a.map((v,i)=>v+s.o*B[i]),z=!r[0]||!r[1];if(z&&!s.w.includes(s.q))s.w.push(s.q);
  const row=(e,c='')=>`<tr class="${c}"><td>${tx(e[0]?coef(e[0])+'x':'0')}</td><td>${e[1]<0?MI:'+'}</td><td>${tx(e[1]?(Math.abs(e[1])===1?'':Math.abs(e[1]))+'y':'0')}</td><td>=</td><td>${num(e[2])}</td></tr>`;
  return `<table class="elim">${row(a)}${row(B,'alt')}${row(r,'sum'+(z?' yes':''))}</table>`+(z?big(r[0]?`${std(r[0],0,r[2])}, so x = ${num(sol[0])}`:`${std(0,r[1],r[2])}, so y = ${num(sol[1])}`)+say(`One letter is gone! Go back to find the other. The solution is ${pair(...sol)}.`):say('Both letters are still here. Look for a pair that is the same, or the same with opposite signs.'))}},
special:{t:'None, one or endless',say:'The dashed line is y = 2x + 1. Move your line to make each kind of system.',goal:'Make all three: one solution, no solution, infinitely many.',ok:s=>s.w.length>=3,
 s:{m:-1,b:3,w:[]},ctl:[{k:'m',l:'Your slope',min:-3,max:3},{k:'b',l:'Your intercept',min:-4,max:4}],
 view(s){const k=s.m!==2?0:s.b!==1?1:2;if(!s.w.includes(k))s.w.push(k);const x=(1-s.b)/(s.m-2),f=[`(${frac(1-s.b,s.m-2)}, ${frac(2*(1-s.b)+s.m-2,s.m-2)})`];
  return grid({lines:[[s.m,s.b],[2,1,'dash']],pts:!k&&Math.abs(x)<6&&Math.abs(2*x+1)<6?[[x,2*x+1,'','alt']]:[]})+big(lin(s.m,s.b))+`<ul class="miss">${['One solution','No solution','Infinitely many'].map((t,i)=>`<li class="${s.w.includes(i)?'yes':''} ${i===k?'now':''}">${t}</li>`).join('')}</ul>`+say(k===0?`Different slopes, so they cross once, at ${f[0]}.`:k===1?'Same slope, different start: parallel forever.':'Same slope, same start: it is the same line.')}},
/* ---- functions ---- */
arrows:{t:'Fire the arrows',say:'Tap an input, then an output, to join them. Tap the same pair again to remove it.',goal:'Give every input exactly one output, with two inputs sharing.',ok:s=>LABS.arrows.f(s)&&new Set(s.a.map(p=>p[1])).size<s.a.length,
 s:{i:0,a:[[0,1],[1,0],[1,2]]},ctl:[{b:'Clear all',f:s=>s.a=[]}],f:s=>[0,1,2,3].every(i=>s.a.filter(p=>p[0]===i).length===1),
 act(s,k,v){v=+v;if(k==='in')s.i=v;else{const j=s.a.findIndex(p=>p[0]===s.i&&p[1]===v);j<0?s.a.push([s.i,v]):s.a.splice(j,1)}},
 view(s){const I=[1,2,3,4],O=[5,10,15,20],Y=i=>40+i*60,bad=I.filter((_,i)=>s.a.filter(p=>p[0]===i).length>1),none=I.filter((_,i)=>!s.a.some(p=>p[0]===i)),ok=this.f(s);
  const n=(a,x,k)=>a.map((v,i)=>`<g class="nd ${k==='in'&&s.i===i?'on':''}" data-act="${k}:${i}" tabindex="0" role="button" aria-label="${k==='in'?'Input':'Output'} ${v}"><circle cx="${x}" cy="${Y(i)}" r="23"/><text x="${x}" y="${Y(i)+6}" text-anchor="middle">${v}</text></g>`).join('');
  return `<svg class="map" viewBox="0 0 400 260" role="group" aria-label="Mapping diagram"><ellipse cx="90" cy="130" rx="55" ry="126"/><ellipse cx="310" cy="130" rx="55" ry="126"/>${s.a.map(([i,o])=>`<path class="ar ${bad.includes(I[i])?'no':''}" d="M115 ${Y(i)}L282 ${Y(o)}"/><circle class="tip" cx="282" cy="${Y(o)}" r="6"/>`).join('')}${n(I,90,'in')}${n(O,310,'out')}</svg>`+say(`Pairs: ${s.a.map(([i,o])=>pair(I[i],O[o])).sort().join(', ')||'none yet'}`)+
   `<p class="big ${ok?'yes':''}">${ok?'This is a function':'Not a function'}</p>`+say(bad.length?`Input ${bad.join(' and ')} has more than one output.`:none.length?`Input ${none.join(', ')} has no output yet.`:'Every input has exactly one output.')}},
machine:{t:'One rule, four outfits',say:'Feed the machine a number and see the rule as words, equation, table and graph.',goal:'Find an input that gives the output −5.',ok:s=>LABS.machine.y(s)===-5,
 Q:[[2,1,'double it, then add 1'],[-1,3,'take it away from 3'],[3,-2,'triple it, then take away 2']],s:{q:0,x:2},ctl:[{k:'q',l:'Rule',o:[[0,'Rule 1'],[1,'Rule 2'],[2,'Rule 3']]},{k:'x',l:'Input x',min:-4,max:4}],y(s){const[m,b]=this.Q[s.q];return m*s.x+b},
 view(s){const[m,b,w]=this.Q[s.q],y=this.y(s),xs=[-1,0,1,2];return `<div class="mach"><b>${num(s.x)}</b><span>${w}</span><b>${num(y)}</b></div>`+big(m===-1?`y = ${b} ${MI} x`:lin(m,b))+tab([['x',...xs],['y',...xs.map(x=>m*x+b)]],xs.indexOf(s.x))+grid({y:[-15,15],sy:1,ly:5,lines:[[m,b]],pts:[[s.x,y,pair(s.x,y),'alt']]})}},
tank:{t:'Tell the tank’s story',say:'Set the water at the start and the tap. Positive fills, negative drains.',goal:'Make the tank exactly empty at 8 hours.',ok:s=>s.m<0&&s.b/-s.m===8&&s.t===8,
 s:{b:60,m:-10,t:2},ctl:[{k:'b',l:'Start, litres',min:0,max:100,step:10},{k:'m',l:'Litres per hour',min:-10,max:10,step:5},{k:'t',l:'Hours',min:0,max:10}],
 view(s){const raw=s.m*s.t+s.b,v=Math.max(0,Math.min(200,raw)),lim=raw<0;return `<div class="tankw"><div class="tank"><i style="height:${v/2}%"></i><b>${v} litres</b></div>${grid({x:[0,10],y:[0,200],sy:20,ly:2,lines:[[s.m,s.b]],pts:[[s.t,v,pair(s.t,v),'alt']]})}</div>`+big(lin(s.m,s.b))+
  say(`Start: ${s.b} litres. ${s.m>0?`It gains ${s.m} litres every hour.`:s.m<0?`It loses ${-s.m} litres every hour.`:'The tap is off, so nothing changes.'}${lim||(!v&&s.m<0)?` It is empty after ${num(s.b/-s.m)} hours.`:''}`)}},
grow:{t:'Walk or take off?',say:'Three savings boxes grow in different ways. Slide the weeks and compare the jumps.',goal:'See all three boxes at week 6.',ok:s=>s.w.length>=3,
 Q:[['Adds 10',w=>10*w+10,'Every jump is +10. Constant rate, so it is linear.'],['Doubles',w=>5*2**w,'The jumps keep growing. The rate is not constant, so it is nonlinear.'],['Squares',w=>w*w*5+5,'The jumps grow by 10 each time: +5, +15, +25. Not constant, so it is nonlinear.']],
 s:{q:0,n:3,w:[]},ctl:[{k:'q',l:'Box',o:[[0,'Adds 10'],[1,'Doubles'],[2,'Squares']]},{k:'n',l:'Weeks',min:1,max:6}],
 view(s){const[,f,t]=this.Q[s.q];if(s.n===6&&!s.w.includes(s.q))s.w.push(s.q);return `<div class="bars">${rep(7,i=>`<div>${i<=s.n?`<small>${i?'+'+(f(i)-f(i-1)):''}</small><i style="height:${Math.max(3,f(i)/320*180)}px"></i><b>${f(i)}</b>`:'<b>&nbsp;</b>'}<span>${i}</span></div>`)}</div>`+say('Weeks along the bottom, riyals under each bar, jumps above the bars.')+big(s.q?'Nonlinear':'Linear')+say(t)}}
};
