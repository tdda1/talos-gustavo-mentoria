(()=>{
const $=s=>document.querySelector(s),R=document.documentElement;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const faixa=(v,a,b)=>{const t=lim((v-a)/(b-a));return calmo?(t>.5?1:0):t*t*(3-2*t)};

/* ---------- parede: 15 frestas, cada uma é um cliente ---------- */
const N=15,CHEIAS=[1,2,4,7,10,12,14],MEIA=9,APAGA=[0,13,6,3,11,8,5];
const cv=$('#parede'),x=cv.getContext('2d');
const luz=new Float32Array(N),par=new Float32Array(N),alvoL=new Float32Array(N),alvoP=new Float32Array(N),tocou=new Uint8Array(N),clarao=new Float32Array(N);
let W=0,H=0,D=1,p=0,abre=0,alvoAbre=0,vao=0,extra=0,penumbra=0,alvoPen=0,t15,t30,halo,fio,frio,rodando=0,entrada=calmo?1:0,inicio=0,sumida=false;
const TOPO=62,tab=new Image();
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*D);c.height=Math.ceil(h*D);const k=c.getContext('2d');k.scale(D,D);return[c,k]};
function tabuas(n){
  const[c,k]=tela(W,H),q=W/n;let r=7;const al=()=>(r=(r*16807)%2147483647)/2147483647;
  for(let i=0;i<=n;i++){const X=(i-.5)*q;k.save();k.beginPath();k.rect(X,0,q,H);k.clip();
    k.drawImage(tab,al()*210,0,90,1500,X,0,q,H);
    k.fillStyle=`rgba(8,4,2,${.18+al()*.3})`;k.fillRect(X,0,q,H);
    const b=k.createLinearGradient(X,0,X+q,0);b.addColorStop(0,'#000a');b.addColorStop(.12,'#0000');b.addColorStop(.86,'#0000');b.addColorStop(1,'#000c');k.fillStyle=b;k.fillRect(X,0,q,H);k.restore()}
  const g=k.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0009');g.addColorStop(.25,'#0002');g.addColorStop(.6,'#0006');g.addColorStop(1,'#000c');k.fillStyle=g;k.fillRect(0,0,W,H);
  return c}
function pincel(){
  const L=p*2.1;let k;[halo,k]=tela(L*2,H);k.globalCompositeOperation='screen';
  for(const[l,o]of[[L,.26],[p*.95,.5],[p*.3,.6]]){const a=k.createLinearGradient(L-l,0,L+l,0);
    a.addColorStop(0,'rgba(255,140,60,0)');a.addColorStop(.3,`rgba(255,140,60,${o*.14})`);a.addColorStop(.5,`rgba(255,170,95,${o})`);a.addColorStop(.7,`rgba(255,140,60,${o*.14})`);a.addColorStop(1,'rgba(255,140,60,0)');k.fillStyle=a;k.fillRect(L-l,0,l*2,H)}
  k.globalCompositeOperation='destination-in';const v=k.createLinearGradient(0,0,0,H);v.addColorStop(TOPO/H,'#0000');v.addColorStop(TOPO/H+.03,'#000f');v.addColorStop(.35,'#000d');v.addColorStop(.75,'#0003');v.addColorStop(1,'#0000');k.fillStyle=v;k.fillRect(0,0,L*2,H);
  fio=x.createLinearGradient(0,TOPO,0,H);fio.addColorStop(0,'#fff3e000');fio.addColorStop(.02,'#fff3e0');fio.addColorStop(.5,'#ffd9a8');fio.addColorStop(1,'#ffb06a22');
  frio=x.createLinearGradient(0,TOPO,0,H);frio.addColorStop(0,'#8a4a2200');frio.addColorStop(.03,'#9a552a');frio.addColorStop(.6,'#5a2e16');frio.addColorStop(1,'#5a2e1600')}
function fresta(X,l){
  x.fillStyle='#050201';x.fillRect(X-1.4,0,2.8,H);
  if(l<.98){x.globalAlpha=1-l;x.fillStyle=frio;x.fillRect(X-.6,TOPO,1.2,H)}
  if(l>.01){x.globalAlpha=Math.min(1,l);x.globalCompositeOperation='screen';x.drawImage(halo,X-p*2.1,0,p*4.2,H);x.globalCompositeOperation='source-over';x.fillStyle=fio;x.fillRect(X-1,TOPO,2,H)}
  x.globalAlpha=1}
function folha(){
  x.drawImage(t15,0,0,W,H);
  for(let i=0;i<N;i++)if(par[i]>.01){x.globalAlpha=par[i];x.drawImage(t30,i*p*D,0,p*D,H*D,i*p,0,p,H);x.globalAlpha=1}
  for(let i=0;i<N;i++){const l=lim(luz[i]*lim(entrada*(N+5)/5-(i*7%N)/5)+clarao[i]*.8,0,1.15),d=par[i]*.25*p,X=(i+.5)*p;
    if(d>.6){const m=l*(1-.42*par[i]);fresta(X-d,m);fresta(X+d,m)}else fresta(X,l)}
  if(penumbra>.01){x.fillStyle=`rgba(13,8,6,${penumbra})`;x.fillRect(0,0,W,H)}}
function pinta(){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  if(abre<.002)return folha();
  for(const e of[-1,1]){const s=abre*(e<0?vao:vao+extra);x.save();x.beginPath();e<0?x.rect(0,0,W/2-s,H):x.rect(W/2+s,0,W/2,H);x.clip();x.translate(e*s,0);folha();x.restore()}}
function passo(t){
  let mexe=false;const k=calmo?1:.17;
  if(entrada<1){inicio=inicio||t;entrada=lim((t-inicio)/1150);mexe=true}
  for(let i=0;i<N;i++){
    const a=alvoL[i]-luz[i],b=alvoP[i]-par[i];
    if(Math.abs(a)>.004){luz[i]+=a*k;mexe=true}else luz[i]=alvoL[i];
    if(Math.abs(b)>.004){par[i]+=b*k;mexe=true}else par[i]=alvoP[i];
    if(clarao[i]>.01){clarao[i]*=.93;mexe=true}else clarao[i]=0}
  const c=alvoAbre-abre;if(Math.abs(c)>.001){abre+=c*(calmo?1:.3);mexe=true}else abre=alvoAbre;
  const e=alvoPen-penumbra;if(Math.abs(e)>.004){penumbra+=e*k;mexe=true}else penumbra=alvoPen;
  racha();
  if(!sumida)pinta();
  rodando=mexe?requestAnimationFrame(passo):0}
const anda=()=>{if(!rodando&&t15)rodando=requestAnimationFrame(passo)};

/* ---------- cenas ---------- */
const sec={};for(const id of['funil','reel','dia','historia','carreira','mentorias','fim'])sec[id]=$('#'+id);
const pos={},num=$('#num'),lis=[...document.querySelectorAll('#funil li')],dia=$('#abre-dia'),noite=$('#fecha-dia');
const meio=$('#racha'),met=meio.firstElementChild;
/* o título racha ao meio junto com a parede */
const met2=met.cloneNode(true);met2.setAttribute('aria-hidden','true');met.style.clipPath='inset(0 50% 0 0)';met2.style.clipPath='inset(0 0 0 50%)';meio.append(met2);
const frase=document.createElement('span');frase.innerHTML='<strong>'+$('#ultima strong').textContent+'</strong>';noite.append(frase);
const ac=$('.acende');ac.innerHTML=ac.textContent.split(' ').map(w=>`<i>${w}</i>`).join(' ');const pal=[...ac.children];
function racha(){const s=abre*vao;met.style.transform=`translateX(${-s}px)`;met2.style.transform=`translateX(${s+abre*extra}px)`;meio.style.visibility=abre>.985?'hidden':''}
function tiras(el,a){ /* a=0 fechado, a=1 tudo aberto */
  if(a>=1){el.style.clipPath='none';el.style.visibility='';return}
  if(a<=0){el.style.clipPath='inset(0 100% 0 0)';el.style.visibility='hidden';return}
  const m=a*p/2,q=['0 0'];for(let i=0;i<N;i++){const c=(i+.5)*p,e=(c-m).toFixed(1)+'px',d=(c+m+(a>.97?1:0)).toFixed(1)+'px';q.push(e+' 0',e+' 100%',d+' 100%',d+' 0')}
  el.style.visibility='';el.style.clipPath='polygon('+q.join()+')'}
function medir(){for(const k in sec){const r=sec[k].getBoundingClientRect(),h=(sec[k].querySelector('.palco')||sec[k]).offsetHeight;pos[k]=[r.top+scrollY,Math.max(1,r.height-(k==='historia'?-innerHeight:h)),h]}}
const quanto=(id,y)=>(y-pos[id][0])/pos[id][1];
let ultimaN=-1,mao=false,aceso=false;
function rola(){
  if(!t15)return;
  const y=scrollY,f=quanto('funil',y),r=quanto('reel',y),d=quanto('dia',y),n=quanto('fim',y),alt=innerHeight;
  if(y<pos.funil[0]-alt*.45)estadoAbertura();
  else if(n>-.5*alt/pos.fim[1]&&y>pos.mentorias[0]){for(let i=0;i<N;i++){alvoL[i]=aceso?1:i===7?1:0;alvoP[i]=aceso?1:0}}
  else{
    const a=faixa(f,.17,.32),b=faixa(f,.42,.5),c=faixa(f,.63,.86),volta=faixa(r,.84,1);
    for(let i=0;i<N;i++){const o=APAGA.indexOf(i);let l=1;
      if(o>=0)l=1-lim(a*7-o);else if(i===MEIA)l=1-b;
      alvoL[i]=Math.max(l,lim(c*2.2-i/N));alvoP[i]=lim(lim(c*2-.8-i/N*.5)*2)*(1-volta)}
    const v=c>0?Math.round(7+c*23):b>.5?7:15-Math.round(a*7);
    if(v!==ultimaN){num.textContent=v;ultimaN=v}
    const q=[1-faixa(f,.17,.22),faixa(f,.25,.3)*(1-faixa(f,.42,.45)),faixa(f,.47,.51)*(1-faixa(f,.63,.67)),faixa(f,.72,.78)];
    lis.forEach((l,i)=>{l.style.opacity=q[i];l.style.transform=calmo?'':`translateY(${(1-q[i])*14}px)`})}
  alvoAbre=faixa(r,.16,.42)*(1-faixa(r,.82,.97));
  alvoPen=.5*faixa(r,-.45,-.05)*(1-faixa(r,.8,1));
  if(alvoAbre<.5&&!video.paused)video.pause();
  $('#reel .palco').style.visibility=alvoAbre>0||abre>.01?'':'hidden';
  /* dia */
  const da=calmo?(d>0?1:0):faixa(d,.02,.36);tiras(dia,da);
  const w=lim((d-.42)/.46)*(pal.length+3);pal.forEach((e,i)=>e.style.opacity=calmo?1:.22+.78*lim((w-i)/3));
  if(!calmo){const ds=`translate3d(${(-(y/alt)*7%36).toFixed(2)}%,0,0)`;if(y>pos.dia[0]&&y<pos.fim[0])sois.forEach(e=>e.style.transform=ds)}
  /* história: o sol anda e as linhas se encontram */
  const hq=y-pos.historia[0];
  if(!calmo&&hq>-alt&&hq<sec.historia.offsetHeight){const s=hq/alt;
    const u=lim(-s*1.5-.05);linhas.forEach((e,i)=>e.style.transform=`translate3d(${(i%2?1:-1)*u*(18+i*6)}vw,0,0)`)}
  /* carreira: a fita corre, com parada em cada fato */
  const cq=lim(quanto('carreira',y)*1.08-.02)*4,ci=Math.floor(cq),cf=faixa(cq-ci,.42,1);
  $('#fita').style.transform=`translate3d(${-20*Math.min(4,ci+cf)}%,0,0)`;
  /* mentorias: a rolagem leva a luz, o dedo manda */
  const m=quanto('mentorias',y);if(!mao&&!calmo)divide(.9-.8*faixa(m,.2,.75));else if(!mao)divide(m>.5?.1:.9);
  /* noite */
  tiras(noite,calmo?(n>.3?0:1):1-faixa(n,.12,.62));
  const era=sumida;sumida=(da>=1&&n<.1&&y>pos.dia[0]);if(era&&!sumida)pinta();
  anda()}
const sois=document.querySelectorAll('.sol'),linhas=[...document.querySelectorAll('.cultura span')];

/* ---------- abertura: o dedo dobra a base ---------- */
const ab=$('#abertura'),conta=$('#conta b'),chama=$('#conta span');
function estadoAbertura(){for(let i=0;i<N;i++){const b=CHEIAS.includes(i)?1:i===MEIA?.42:0;alvoL[i]=tocou[i]?Math.max(b,.24):b;alvoP[i]=tocou[i]}}
function acende(i){if(i<0||i>=N||tocou[i])return;tocou[i]=1;clarao[i]=calmo?0:1;
  const n=tocou.reduce((a,b)=>a+b,0),pr=CHEIAS.reduce((a,b)=>a+tocou[b],0);
  conta.textContent=`${15+n} atendidos, ${8+pr+tocou[MEIA]} em reunião, ${7+pr} propostas.`;
  if(n===N)chama.textContent='O dobro da base. Agora veja a conta.';
  estadoAbertura();anda()}
let ant=null;
const toque=e=>{if(e.pointerType==='mouse'&&e.type==='pointerdown'&&e.button)return;const i=Math.floor(e.clientX/p);if(ant!==null)for(let k=Math.min(ant,i);k<=Math.max(ant,i);k++)acende(k);else acende(i);ant=i};
ab.addEventListener('pointerdown',e=>{ant=null;toque(e)});
ab.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.pressure>0||e.buttons)toque(e)});
for(const s of['pointerup','pointercancel','pointerleave'])ab.addEventListener(s,()=>ant=null);
if(matchMedia('(hover:hover) and (pointer:fine)').matches)chama.textContent='Passe o mouse na parede e dobre a base.';

/* ---------- vídeo ---------- */
const video=$('#video'),filme=$('#filme'),ouvir=$('#ouvir span');
const troca=()=>video.paused?video.play().catch(()=>{}):video.pause();
$('#ouvir').onclick=troca;filme.onclick=troca;
video.onplaying=()=>{filme.classList.add('tocando');ouvir.textContent='Pausar'};
video.onpause=()=>{filme.classList.remove('tocando');ouvir.textContent=video.ended?'Ouvir de novo':'Continuar ouvindo'};
video.ontimeupdate=()=>{$('#andou').style.transform=`scaleY(${video.currentTime/(video.duration||47)})`};

/* ---------- divisa ---------- */
const dupla=$('#dupla'),div=$('#divisa'),vende=$('#vende'),lidera=$('#lidera'),largo=matchMedia('(min-aspect-ratio:1/1)');let agora=-1;
function divide(v){v=lim(v,.04,.96);if(Math.abs(v-agora)<.0005)return;agora=v;
  div.style.transform=`translateX(${v*dupla.offsetWidth}px)`;$('#lado-lidera').style.clipPath=`inset(0 0 0 ${v*100}%)`;div.setAttribute('aria-valuenow',Math.round(v*100));div.setAttribute('aria-valuetext',v>.5?'Para quem vende':'Para quem lidera');
  const a=lim((v-.5)*22),b=lim((.5-v)*22),min=largo.matches?.68:0;
  for(const[e,o]of[[vende,a],[lidera,b]]){e.style.opacity=min+(1-min)*o;const fora=!largo.matches&&o<.3;e.style.visibility=!largo.matches&&o===0?'hidden':'';e.style.pointerEvents=fora?'none':''}}
const arrasta=e=>{const r=dupla.getBoundingClientRect();mao=true;dupla.classList.add('usou');divide((e.clientX-r.left)/r.width)};
let preso=false;
dupla.addEventListener('pointerdown',e=>{preso=true;try{dupla.setPointerCapture(e.pointerId)}catch(_){}arrasta(e)});
dupla.addEventListener('pointermove',e=>{if(preso)arrasta(e)});
for(const s of['pointerup','pointercancel'])dupla.addEventListener(s,()=>preso=false);
div.addEventListener('keydown',e=>{const d={ArrowLeft:-.1,ArrowDown:-.1,ArrowRight:.1,ArrowUp:.1}[e.key];if(d){e.preventDefault();mao=true;divide(agora+d)}});
new IntersectionObserver(es=>{if(!es[0].isIntersecting)mao=false}).observe(sec.mentorias);

/* ---------- contato ---------- */
$('#ultima').addEventListener('click',()=>{aceso=true;for(let i=0;i<N;i++)clarao[i]=calmo?0:1;rola()});

/* ---------- liga ---------- */
function monta(){const w=cv.clientWidth,h=cv.clientHeight;
  if(w!==W||Math.abs(h-H)>1||!t15){W=w;H=h;D=Math.min(devicePixelRatio||1,W>900?1.5:2);cv.width=W*D;cv.height=H*D;p=W/N;t15=tabuas(N);t30=tabuas(N*2);pincel()}
  vao=filme.offsetWidth/2;extra=largo.matches?$('#ouvir').offsetLeft+Math.max(ouvir.offsetWidth,W*.17)+W*.03-W/2-vao:0;medir();agora=-1;rola();pinta()}
tab.onload=()=>{estadoAbertura();luz.set(alvoL);monta()};tab.src='madeira.jpg';
addEventListener('scroll',rola,{passive:true});let esp;addEventListener('resize',()=>{clearTimeout(esp);esp=setTimeout(monta,120)});
addEventListener('load',()=>t15&&monta());if(document.fonts)document.fonts.ready.then(()=>t15&&monta());
new ResizeObserver(()=>{if(t15){medir();rola()}}).observe(document.querySelector('main'));
})();
