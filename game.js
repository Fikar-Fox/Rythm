const Game=(()=>{
const C=['#ff2bd6','#2bf0ff','#ffd42b','#9b5cff'],K=['d','f','j','k'],AP=1.5;
let cv,x,W,H,lw,x0,s,raf,on=false;
function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);lw=Math.min(W/4,110);x0=(W-lw*4)/2}
function init(){cv=document.getElementById('c');x=cv.getContext('2d');size();addEventListener('resize',size);
  addEventListener('keydown',e=>{if(!on||e.repeat)return;const l=K.indexOf(e.key.toLowerCase());if(l>=0)hit(l)});
  cv.addEventListener('pointerdown',e=>{if(!on)return;const l=Math.floor((e.clientX-x0)/lw);if(l>=0&&l<4)hit(l)})}
function judge(j,l){
  if(!j){s.combo=0;s.m++}else{s.combo++;s.max=Math.max(s.max,s.combo);j==2?s.p++:s.g++;s.score+=Math.round((j==2?300:100)*(1+Math.min(s.combo,40)/20))}
  s.jt=['MISS','GOOD','PERFECT'][j];s.jc=['#ff4d6d','#ffd42b','#2bf0ff'][j];s.jT=performance.now()}
function hit(l){const now=s.clock();s.fl[l]=1;const n=s.notes;
  for(let i=s.head;i<n.length&&n[i].t<now+.18;i++){const q=n[i];if(!q.done&&q.l===l&&Math.abs(q.t-now)<=.14){q.done=1;judge(Math.abs(q.t-now)<.06?2:1,l);return}}}
function frame(){
  if(!on)return;raf=requestAnimationFrame(frame);
  const now=s.clock(),n=s.notes,hy=H*.8;
  while(s.head<n.length&&n[s.head].done)s.head++;
  for(let i=s.head;i<n.length&&n[i].t<now+AP;i++){const q=n[i];if(!q.done&&now-q.t>.15){q.done=1;judge(0)}}
  x.clearRect(0,0,W,H);
  for(let l=0;l<4;l++){const lx=x0+l*lw;
    x.fillStyle='rgba(255,255,255,'+(.03+s.fl[l]*.1)+')';x.fillRect(lx,0,lw,H);
    x.fillStyle='rgba(255,255,255,.08)';x.fillRect(lx,0,1,H);
    x.strokeStyle=C[l];x.lineWidth=3;x.globalAlpha=.5+s.fl[l]*.5;x.beginPath();x.arc(lx+lw/2,hy,lw*.34,0,6.283);x.stroke();x.globalAlpha=1;
    s.fl[l]*=.88}
  x.fillStyle='rgba(255,255,255,.08)';x.fillRect(x0+lw*4,0,1,H);
  const R=lw*.34;
  for(let i=s.head;i<n.length;i++){const q=n[i];if(q.t>now+AP)break;if(q.done)continue;
    const y=hy-(q.t-now)/AP*hy,cx=x0+q.l*lw+lw/2;
    x.fillStyle=C[q.l];x.globalAlpha=.22;x.beginPath();x.arc(cx,y,R*1.35,0,6.283);x.fill();
    x.globalAlpha=1;x.beginPath();x.arc(cx,y,R,0,6.283);x.fill();
    x.fillStyle='#fff';x.globalAlpha=.8;x.beginPath();x.arc(cx,y,R*.4,0,6.283);x.fill();x.globalAlpha=1}
  x.textAlign='center';x.fillStyle='#fff';x.font='700 22px system-ui';x.textAlign='left';x.fillText(String(s.score).padStart(7,'0'),14,34);
  x.fillStyle=C[1];x.fillRect(0,0,W*Math.min(1,now/s.dur),3);
  x.textAlign='center';
  if(s.combo>1){x.font='800 38px system-ui';x.fillStyle='rgba(255,255,255,.85)';x.fillText(s.combo,W/2,H*.3)}
  const a=1-(performance.now()-s.jT)/500;
  if(a>0){x.globalAlpha=a;x.fillStyle=s.jc;x.font='800 22px system-ui';x.fillText(s.jt,W/2,H*.4);x.globalAlpha=1}
  x.fillStyle='rgba(255,255,255,.3)';x.font='600 14px system-ui';
  for(let l=0;l<4;l++)x.fillText(K[l].toUpperCase(),x0+l*lw+lw/2,hy+lw*.34+22);
}
function start(src){stop();s={notes:src.notes,clock:src.clock,dur:src.dur||240,head:0,score:0,combo:0,max:0,p:0,g:0,m:0,fl:[0,0,0,0],jt:'',jT:0,jc:'#fff'};
  cv.hidden=false;on=true;src.play();frame()}
function stop(){on=false;cancelAnimationFrame(raf)}
function result(){stop();const t=s.p+s.g+s.m,acc=t?(s.p+s.g*.5)/t:0;
  return{rank:acc>.95?'S':acc>.85?'A':acc>.7?'B':acc>.5?'C':'D',text:`Skor ${s.score}<br>Akurasi ${(acc*100).toFixed(1)}% · Combo ${s.max}<br>Perfect ${s.p} · Good ${s.g} · Miss ${s.m}`}}
return{init,start,stop,result}})();
