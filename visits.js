/* Counts visits. No names and no IP addresses are saved: each device only gets a number (visitor 1, visitor 2, ...).
   A visit is counted when the site is opened after 30 minutes away.
   Counters: visits = all visits, visitors = different devices, visitor-N = visits by device N.
   Read one at https://abacus.jasoncameron.dev/get/<NS>/<counter>
   Open the site once with ?me at the end of the link to stop counting that device. */
{
const NS='mm-visits-7k2q9x4d',API='https://abacus.jasoncameron.dev/hit/'+NS+'/',KEY='math-metro-visitor';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const hit=async name=>{for(let i=0;i<5;i++){try{const r=await fetch(API+name,{referrerPolicy:'no-referrer',credentials:'omit'});if(r.ok)return(await r.json()).value;if(r.status!==429)return 0}catch{return 0}await wait(4000+Math.random()*9000)}return 0};
const count=async()=>{let v;try{v=JSON.parse(localStorage.getItem(KEY))||{};if(/[?&]me\b/.test(location.search))v.skip=1;const now=Date.now(),recent=now-(v.t||0)<18e5;v.t=now;localStorage.setItem(KEY,JSON.stringify(v));if(v.skip||recent)return}catch{return}
 await hit('visits');if(!v.n){v.n=await hit('visitors');if(v.n)localStorage.setItem(KEY,JSON.stringify(v))}if(v.n)await hit('visitor-'+v.n)};
if(self===top&&location.hostname.endsWith('.github.io'))count();
}
