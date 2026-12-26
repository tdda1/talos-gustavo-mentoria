// Tela de carregamento: as 15 luzes da parede acendem no ritmo do que já chegou (letras, foto, madeira).
// Com tudo pronto o funil se mostra, 15, 8 e 7, e a luz chega ao Gustavo.
(()=>{
const raiz=document.documentElement,C=document.getElementById('carga');
const fim=()=>{raiz.classList.add('aberto');raiz.classList.remove('carregando','breve','chegou','abrindo')};
if(!C||!raiz.classList.contains('carregando'))return;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,breve=calmo||raiz.classList.contains('breve');
const luzes=[...C.querySelectorAll('i')],T=document.getElementById('conto'),num=T.firstElementChild,nome=T.lastElementChild;
const CHEIAS=[1,2,4,7,10,12,14],MEIA=9,espera=ms=>new Promise(r=>setTimeout(r,ms)),quadro=()=>new Promise(r=>requestAnimationFrame(r));
const acende=f=>luzes.forEach((l,i)=>l.style.opacity=f(i)),diz=(n,t)=>{num.textContent=n;nome.textContent=t};

let feitos=0,total=0;const conta=p=>{total++;Promise.resolve(p).catch(()=>{}).then(()=>feitos++);return p};
const foto=u=>new Promise((r,n)=>{const i=new Image();i.onload=()=>i.decode?i.decode().then(r,r):r();i.onerror=n;i.src=u});
conta(document.fonts?document.fonts.load('300 90px "Big Shoulders Display"').then(()=>{if(!breve)T.style.visibility='visible'}):0);
conta(document.fonts?document.fonts.load('500 16px "Instrument Sans"'):0);
conta(foto('fotos/gustavo.webp').then(()=>raiz.classList.add('chegou')));conta(foto('sombra.webp'));
conta(new Promise(r=>window.__parede?r():document.addEventListener('parede',r,{once:true})));

const limite=performance.now()+6000,minimo=breve?300:800;let v=0,ant=0;
if(calmo)acende(i=>CHEIAS.includes(i)?1:i===MEIA?.42:0);else if(!breve)diz(1,'atendidos');
function passo(t){
  if(!raiz.classList.contains('carregando'))return;
  if(scrollY>80)return fim(); // recarregou no meio da página: não esconde o que a pessoa estava lendo
  v=Math.min(t>limite?1:feitos/total,v+(ant?t-ant:0)/minimo);ant=t;
  if(!calmo){const n=Math.max(1,Math.round(v*15));acende(i=>i<n?1:0);if(!breve)diz(n,n>1?'atendidos':'atendido')}
  v<1?requestAnimationFrame(passo):funil().catch(fim)}
async function funil(){
  if(!breve){await espera(240);acende(i=>CHEIAS.includes(i)||i===MEIA?1:0);diz(8,'em reunião');await espera(330);diz(7,'propostas')}
  acende(i=>CHEIAS.includes(i)?1:i===MEIA?.42:0);await espera(calmo?0:breve?120:330);
  // a foto entra embaixo da silhueta antes de a silhueta sair: nada pisca
  raiz.classList.add('abrindo');await quadro();await quadro();
  const d=calmo?200:breve?320:640,op={duration:d,fill:'forwards',easing:'ease-out'};
  T.animate({opacity:[1,0]},{...op,duration:d*.3});
  const a=[C,document.getElementById('veu')].map(e=>e.animate({opacity:[1,0]},op));
  const h=[...document.querySelectorAll('h1 span,header,#conta')].flatMap(e=>e.getAnimations());
  await Promise.all([...a,...h].map(x=>x.finished)).catch(()=>{});fim()}
requestAnimationFrame(passo)})();
