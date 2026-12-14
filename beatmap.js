// Beatmap DETERMINISTIK: input sama -> rhythm sama untuk semua orang.
const Beat=(()=>{
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const pick=(r,last)=>{let l=r()*4|0;if(l===last&&r()<.7)l=(l+1+(r()*3|0))%4;return l};
// Dari audio asli (file/link): deteksi onset energi
function fromBuffer(buf){
  const d=buf.getChannelData(0),sr=buf.sampleRate,hop=Math.floor(sr/100),n=Math.floor(d.length/hop)-2,e=new Float32Array(n);
  for(let i=0;i<n;i++){let s=0;for(let k=0;k<hop*2;k+=2){const v=d[i*hop+k];s+=v*v}e[i]=Math.sqrt(s/hop)}
  const f=new Float32Array(n);for(let i=1;i<n;i++)f[i]=Math.max(0,e[i]-e[i-1]);
  let seed=d.length;for(let k=0;k<d.length;k+=1013)seed=(Math.imul(seed,31)+Math.round(d[k]*1000))|0;
  const r=rng(seed),out=[];let last=-1,lt=-9,P=sr*0+50;
  for(let i=2;i<n-1;i++){
    let m=0,c=0;for(let j=Math.max(0,i-P);j<Math.min(n,i+P);j++){m+=f[j];c++}
    const t=i*.01;
    if(f[i]>m/c*1.6+.002&&f[i]>=f[i-1]&&f[i]>=f[i+1]&&t-lt>=.2&&t>=2){last=pick(r,last);out.push({t,l:last});lt=t}
  }return out}
// Dari YouTube (audio tidak bisa dianalisis lintas-domain): pola seed dari videoId
function fromSeed(id,dur){
  const h=hash(id),r=rng(h),beat=60/(88+h%9*8),out=[];let last=-1;
  for(let t=2;t<dur-1;t+=beat){
    if(r()<.78){last=pick(r,last);out.push({t,l:last})}
    if(r()<.28){last=pick(r,last);out.push({t:t+beat/2,l:last})}
  }return out}
return{fromBuffer,fromSeed}})();
