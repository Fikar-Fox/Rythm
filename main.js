const $=id=>document.getElementById(id);let cur,last;
Game.init();
const st=t=>$('st').textContent=t;
async function go(fn,label){try{st('Menyiapkan: '+label+'…');const src=await fn();last=fn;cur=src;$('menu').hidden=true;$('end').hidden=true;
  src.onend=()=>{const r=Game.result();$('rk').textContent=r.rank;$('rs').innerHTML=r.text;$('end').hidden=false};Game.start(src);st('')}
  catch(e){st('Gagal. Link audio harus mengizinkan CORS — coba download lalu upload dari perangkat.')}}
$('f').onchange=e=>e.target.files[0]&&go(()=>Src.file(e.target.files[0]),e.target.files[0].name);
$('ub').onclick=()=>{const u=$('u').value.trim();if(!u)return;const id=Src.ytId(u);id?go(()=>Src.yt(id),'YouTube'):go(()=>Src.link(u),'link audio')};
$('sb').onclick=async()=>{const q=$('q').value.trim();if(!q)return;st('Mencari…');$('res').innerHTML='';
  try{const r=await Src.search(q);st('');$('res').innerHTML=r.map(v=>`<div class="it" data-id="${v.id}"><img src="${v.img}" loading="lazy" alt=""><div><b>${v.title.replace(/</g,'&lt;')}</b><small>${v.by||''}</small></div></div>`).join('')}
  catch(e){st('Pencarian sedang tidak tersedia. Tempel link YouTube di kolom bawah.')}};
$('q').onkeydown=e=>e.key==='Enter'&&$('sb').click();
$('res').onclick=e=>{const it=e.target.closest('.it');if(it)go(()=>Src.yt(it.dataset.id),'YouTube')};
$('again').onclick=()=>{cur.stop&&cur.stop();go(last,'ulang')};
$('home').onclick=()=>{cur.stop&&cur.stop();Game.stop();$('c').hidden=true;$('end').hidden=true;$('menu').hidden=false;location.reload()};
