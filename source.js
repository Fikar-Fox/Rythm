// Sumber lagu: file, link audio, YouTube (+ pencarian)
const Src=(()=>{
const clk=raw=>{let lr=-1,lp=0;return()=>{const r=raw(),p=performance.now()/1e3;if(r!==lr){lr=r;lp=p}return r+(p-lp)}};
async function fromArrayBuffer(ab,url){
  const ctx=new(window.AudioContext||window.webkitAudioContext)();const buf=await ctx.decodeAudioData(ab);ctx.close();
  const a=new Audio(url),o={notes:Beat.fromBuffer(buf),dur:buf.duration,clock:clk(()=>a.currentTime),play:()=>a.play(),stop:()=>a.pause()};
  a.onended=()=>o.onend&&o.onend();return o}
const file=async f=>fromArrayBuffer(await f.arrayBuffer(),URL.createObjectURL(f));
async function link(u){const r=await fetch(u);if(!r.ok)throw 0;const b=await r.blob();return fromArrayBuffer(await b.arrayBuffer(),URL.createObjectURL(b))}
const ytId=s=>(s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)||[])[1];
let apiP;const api=()=>apiP||(apiP=new Promise(r=>{window.onYouTubeIframeAPIReady=r;const t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}));
async function yt(id){await api();
  return new Promise(res=>{const o={};const p=new YT.Player('yt',{width:200,height:113,videoId:id,playerVars:{controls:0,playsinline:1,disablekb:1},events:{
    onReady:()=>{let n=0;const w=()=>{const d=p.getDuration();if(d>0||n++>20){o.dur=d||240;o.notes=Beat.fromSeed(id,o.dur);o.clock=clk(()=>p.getCurrentTime());o.play=()=>p.playVideo();o.stop=()=>{try{p.destroy()}catch(e){}};res(o)}else setTimeout(w,150)};w()},
    onStateChange:e=>{if(e.data===0&&o.onend)o.onend()}}})})}
const HOSTS=['https://pipedapi.kavin.rocks','https://api.piped.private.coffee','https://pipedapi.adminforge.de'];
async function search(q){for(const h of HOSTS){try{const r=await fetch(h+'/search?q='+encodeURIComponent(q)+'&filter=videos',{signal:AbortSignal.timeout(6000)});if(!r.ok)continue;
  const j=await r.json();return j.items.filter(i=>i.url).slice(0,10).map(i=>({id:i.url.split('v=')[1],title:i.title,by:i.uploaderName,img:i.thumbnail}))}catch(e){}}throw 0}
return{file,link,yt,ytId,search}})();
