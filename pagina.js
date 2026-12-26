(()=>{
const $=(s,e=document)=>e.querySelector(s),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const CHAVE='gustavo-pagina-v2';
let dados=window.PAGINA;try{const g=JSON.parse(localStorage.getItem(CHAVE));if(g&&g.versao===dados.versao&&Array.isArray(g.quadros))dados={...g,zap:dados.zap}}catch(_){}
const zap=m=>'https://wa.me/'+window.PAGINA.zap+'?text='+encodeURIComponent(m);
const seguro=u=>/^https:\/\//i.test(u||'')?u:'';
const imagem=s=>/^(fotos\/|funil-capa|data:image\/(jpeg|webp|png);)/.test(s||'')?s:'';

/* ---------- traços de luz dos exemplos ---------- */
const ondas=[...Array(15)].map((_,i)=>{const h=[10,22,34,16,44,60,30,52,70,40,58,26,38,18,9][i],x=14+i*8;return`<path d="M${x} ${62-h/2}V${62+h/2}"/>`}).join('');
const TRACO={
 aulas:['0 0 340 190','<rect class="f" x="24" y="24" width="180" height="116"/><path d="M98 60l36 22-36 22z"/><path class="f" d="M24 160h180"/><path d="M24 160h64"/><g class="f"><rect x="228" y="24" width="88" height="50"/><rect x="228" y="90" width="88" height="50"/></g><path d="M264 40l14 9-14 9zM264 106l14 9-14 9zM228 160h88"/>'],
 podcast:['0 0 140 140',ondas+'<path class="f" d="M14 116h112"/><path d="M14 116h46"/>'],
 planilha:['0 0 140 140','<path class="f" d="M24 18h92v104H24zM24 44h92M24 70h92M24 96h92"/><path d="M34 31h72M44 57h52M52 83h36M60 109h20"/>'],
 depoimentos:['0 0 140 140','<path d="M60 40c-20 4-32 18-32 38v22h30V74H44c0-10 6-17 16-20zM114 40c-20 4-32 18-32 38v22h30V74H98c0-10 6-17 16-20z"/>'],
 turma:['0 0 340 170','<path class="f" d="M24 26h292v124H24zM24 56h292"/><path d="M60 16v20M280 16v20"/><g class="f">'+[...Array(18)].map((_,i)=>i===10?'':`<path d="M${50+(i%6)*46} ${78+Math.floor(i/6)*26}h14"/>`).join('')+'</g><circle cx="241" cy="104" r="15"/><path d="M234 104l5 5 9-10"/>']};

/* ---------- quadros ---------- */
const moldura=(c,p)=>{const m=el('span','m '+(c||''));if(p)m.style.aspectRatio=p;return m};
const foto=q=>{const i=new Image();i.loading='lazy';i.decoding='async';i.alt=q.alt||(q.id==='trajeto'?'Gustavo Cavalcante de braços cruzados, sorrindo':q.tipo==='video'?'Gustavo Cavalcante ao microfone':'');i.src=imagem(q.foto);return i};
const legenda=(q,grande)=>{const l=el('span','lg');if(q.titulo)l.append(el(grande?'strong':'b',grande?'gr':'',q.titulo));return l};
function quadro(q){
 const link=seguro(q.link),abre=q.exemplo;
 const caixa=el(q.tipo==='video'?'div':abre?'button':link&&q.tipo!=='funil'?'a':'div','q '+(q.tamanho==='inteiro'?'inteiro':'metade'));
 caixa.id='q-'+q.id;let m;
 if(caixa.tagName==='A'){caixa.href=link;caixa.target='_blank';caixa.rel='noopener'}
 if(abre){caixa.type='button';caixa.onclick=()=>folha(q)}
 const luz=el('i','brilho');caixa.append(luz);
 if(q.tipo==='foto'){m=moldura('',q.prop||'4/5');if(imagem(q.foto))m.append(foto(q));caixa.append(m);const l=legenda(q,q.tamanho==='inteiro'&&(q.titulo||'').length>40&&!link);if(q.texto&&!abre)l.append(el('span','',q.texto));if(abre)l.append(el('span','ex','Ver exemplo'));caixa.append(l)}
 else if(q.tipo==='desenho'){m=moldura('des');const t=TRACO[q.desenho]||TRACO.aulas,s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',t[0]);s.setAttribute('aria-hidden','true');s.innerHTML=t[1];m.append(s);caixa.append(m);const l=legenda(q);l.append(el('span','ex','Ver exemplo'));caixa.append(l)}
 else if(q.tipo==='texto'){m=moldura('papel');m.append(el('strong','gr',q.titulo),el('small','',q.texto));caixa.append(m)}
 else if(q.tipo==='numero'){m=moldura('numero');m.append(el('strong','gr',q.titulo),el('small','',q.texto));caixa.append(m)}
 else if(q.tipo==='agenda'){m=moldura('papel agenda');m.append(el('strong','gr',q.titulo));const d=el('dl');for(const l of(q.texto||'').split('\n').filter(Boolean)){const[a,...b]=l.split('|'),v=el('div');v.append(el('dt','',a.trim()),el('dd','',b.join('|').trim()));d.append(v)}m.append(d);caixa.append(m)}
 else if(q.tipo==='video'){m=filme(q,caixa)}
 else if(q.tipo==='funil'){m=funil(q);caixa.append(m)}
 caixa._luz=()=>luz.style.height=m.offsetHeight+'px';
 return caixa}

function filme(q,caixa){
 const b=el('button','filme');b.type='button';const m=moldura('',q.prop||'9/16'),v=el('video');v.src=/^[\w-]+\.mp4$/.test(q.video||'')?q.video:'';v.preload='none';v.playsInline=true;v.setAttribute('playsinline','');
 const a=el('i','andou');m.append(v,foto(q),a);const l=legenda(q,true),r=el('span','',q.texto);l.append(r);b.append(m,l);caixa.append(b);
 b.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();
 v.onplaying=()=>{b.classList.add('tocando');r.textContent='Pausar'};v.onpause=()=>{b.classList.remove('tocando');r.textContent=v.ended?'Ouvir de novo':'Continuar ouvindo'};
 v.ontimeupdate=()=>a.style.transform=`scaleX(${v.currentTime/(v.duration||47)})`;
 new IntersectionObserver(e=>{if(!e[0].isIntersecting&&!v.paused)v.pause()}).observe(m);return m}

function funil(q){
 const MAX=60,v=[15,8,7],nomes=['atendidos','em reunião','propostas'],m=el('div','m funil'),h=el('strong','gr',q.titulo),fx=[],saida=el('output'),z=el('a','','Mostrar meu funil ao Gustavo');z.target='_blank';z.rel='noopener';
 m.append(h,el('p','',q.texto));
 const de10=(a,b)=>a?Math.round(b/a*10):0;
 const pinta=()=>{fx.forEach((f,i)=>{f.style.setProperty('--v',v[i]/MAX);f.firstChild.textContent=v[i];f.setAttribute('aria-valuenow',v[i])});
  const r=de10(v[0],v[1]),p=de10(v[1],v[2]);
  saida.textContent=!v[0]?'Sem atendimento não há funil. Comece pela primeira luz.':`De cada 10 atendidos, ${r} ${r===1?'chega':'chegam'} à reunião. `+(v[1]?`De cada 10 reuniões, ${p} ${p===1?'vira':'viram'} proposta. `:'')+(v[1]/v[0]<=(v[1]?v[2]/v[1]:1)?'A maior perda está antes da reunião.':'A maior perda está depois da reunião.');
  z.href=zap(`Olá, Gustavo! Medi o meu funil na sua página: ${v[0]} atendidos, ${v[1]} em reunião e ${v[2]} propostas. Quero falar sobre isso.`)};
 const poe=(i,n)=>{v[i]=Math.round(lim(n,0,MAX));if(i===0){v[1]=Math.min(v[1],v[0]);v[2]=Math.min(v[2],v[1])}if(i===1){v[0]=Math.max(v[0],v[1]);v[2]=Math.min(v[2],v[1])}if(i===2){v[1]=Math.max(v[1],v[2]);v[0]=Math.max(v[0],v[1])}pinta()};
 nomes.forEach((n,i)=>{const f=el('div','faixa');f.append(el('b'),el('span','',n),el('i'),el('u'));f.tabIndex=0;f.setAttribute('role','slider');f.setAttribute('aria-label',n);f.setAttribute('aria-valuemin',0);f.setAttribute('aria-valuemax',MAX);
  let pega=false;const vai=e=>{const r=f.getBoundingClientRect();poe(i,(e.clientX-r.left)/r.width*MAX)};
  f.onpointerdown=e=>{pega=true;try{f.setPointerCapture(e.pointerId)}catch(_){}if(e.pointerType==='mouse')vai(e)};f.onpointermove=e=>{if(pega)vai(e)};f.onpointerup=e=>{if(pega)vai(e);pega=false};f.onpointercancel=()=>pega=false;
  f.onkeydown=e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(d){e.preventDefault();poe(i,v[i]+d)}};fx.push(f);m.append(f)});
 m.append(saida,z);pinta();return m}

/* ---------- folha do exemplo ---------- */
const fo=$('#folha');
function folha(q){$('#folha-t').textContent=q.titulo;$('#folha-p').textContent=q.texto;const l=$('#folha-l');l.replaceChildren(...(q.lista||[]).map(t=>el('li','',t)));$('#folha-n').textContent='Exemplo. O Gustavo põe o conteúdo dele pelo painel.';fo.showModal();fo.scrollTop=0}
$('#fecha').onclick=()=>fo.close();fo.onclick=e=>{if(e.target===fo)fo.close()};

/* ---------- monta ---------- */
const olho='IntersectionObserver'in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('acesa');olho.unobserve(e.target)}},{rootMargin:'0px 0px -18% 0px'}):null;
let caixas=[];const VAO=()=>innerWidth<760?40:52;
function arruma(){for(const c of caixas)c._luz();const h=caixas.map(c=>c.offsetHeight),g=VAO();caixas.forEach((c,i)=>c.style.gridRowEnd='span '+Math.ceil((h[i]+g)/4))}
let tam=0;const ro=new ResizeObserver(()=>{cancelAnimationFrame(tam);tam=requestAnimationFrame(arruma)});
function monta(d,direto){
 dados=d;ro.disconnect();caixas=[];
 document.querySelectorAll('.quadros').forEach(p=>{const n=+p.dataset.parede,cs=dados.quadros.filter(q=>q.visivel&&q.parede===n).map(quadro);p.replaceChildren(...cs);caixas.push(...cs);p.closest('section').hidden=!cs.length;const a=$(`#guia a[href="#${p.closest('section').id}"]`);if(a)a.hidden=!cs.length});
 const tx=$('#textos');tx.replaceChildren(...dados.mentorias.map(x=>{const a=el('article'),z=el('a','',x.botao);a.append(el('h2','',x.titulo),el('p','',x.texto),el('q','',x.frase),z);z.href=zap(x.mensagem);z.target='_blank';z.rel='noopener';return a}));
 document.querySelectorAll('#escolha button').forEach((b,i)=>b.textContent=dados.mentorias[i].titulo);
 $('#ultima').href=zap(dados.contato);
 arruma();caixas.forEach(c=>{if(direto||!olho)c.classList.add('acesa');else olho.observe(c);ro.observe(c)});divide(agora)}

/* ---------- mentorias: arrastar a luz ou tocar no nome ---------- */
const dupla=$('#dupla'),div=$('#divisa'),bs=[...document.querySelectorAll('#escolha button')];let agora=.84,lado=0,anima=0;
function divide(v){v=lim(v,.05,.95);agora=v;if(v>.52)lado=0;if(v<.48)lado=1;div.style.left=v*100+'%';$('#lado').style.clipPath=`inset(0 0 0 ${v*100}%)`;div.setAttribute('aria-valuenow',Math.round(v*100));div.setAttribute('aria-valuetext',dados.mentorias[lado].titulo);
 bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===lado));[...$('#textos').children].forEach((a,i)=>a.classList.toggle('fora',i!==lado))}
function leva(a){cancelAnimationFrame(anima);if(calmo)return divide(a);const de=agora,t0=performance.now();(function g(t){const k=lim((t-t0)/320);divide(de+(a-de)*(1-Math.pow(1-k,3)));if(k<1)anima=requestAnimationFrame(g)})(t0)}
bs.forEach(b=>b.onclick=()=>leva(b.dataset.v==='1'?.86:.14));
let preso=false;const arrasta=e=>{const r=dupla.getBoundingClientRect();cancelAnimationFrame(anima);divide((e.clientX-r.left)/r.width)};
dupla.addEventListener('pointerdown',e=>{preso=true;try{dupla.setPointerCapture(e.pointerId)}catch(_){}if(e.pointerType==='mouse')arrasta(e)});
dupla.addEventListener('pointermove',e=>{if(preso)arrasta(e)});for(const s of['pointerup','pointercancel'])dupla.addEventListener(s,()=>preso=false);
div.addEventListener('keydown',e=>{const d={ArrowLeft:-.1,ArrowDown:-.1,ArrowRight:.1,ArrowUp:.1}[e.key];if(d){e.preventDefault();divide(agora+d)}});

monta(dados,false);window.GUSTAVO={monta:d=>monta(d,true),CHAVE};
if(document.fonts)document.fonts.ready.then(arruma);
const guias=[...document.querySelectorAll('#guia a')],vis=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)guias.forEach(a=>{const s=a.hash==='#'+(e.target.id==='pe'?'contato':e.target.id);a.classList.toggle('aqui',s);s?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})},{rootMargin:'-60% 0px -39% 0px'});
document.querySelectorAll('main>section,#pe').forEach(s=>vis.observe(s));

/* ---------- abertura: 15 frestas, só pinta quando a luz muda ---------- */
const N=15,CHEIAS=[1,2,4,7,10,12,14],MEIA=9,cv=$('#parede'),x=cv.getContext('2d'),TOPO=62,tab=new Image();
const luz=new Float32Array(N),par=new Float32Array(N),alvoL=new Float32Array(N),alvoP=new Float32Array(N),tocou=new Uint8Array(N),clarao=new Float32Array(N);
let W=0,H=0,D=1,p=0,t15,t30,halo,fio,frio,rodando=0,entrada=calmo||document.documentElement.classList.contains('carregando')?1:0,inicio=0;
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*D);c.height=Math.ceil(h*D);const k=c.getContext('2d');k.scale(D,D);return[c,k]};
function tabuas(n){
  const[c,k]=tela(W,H),q=W/n;let r=7;const al=()=>(r=(r*16807)%2147483647)/2147483647;
  for(let i=0;i<=n;i++){const X=(i-.5)*q;k.save();k.beginPath();k.rect(X,0,q,H);k.clip();
    k.drawImage(tab,al()*210,0,90,1500,X,0,q,H);k.fillStyle=`rgba(8,4,2,${.18+al()*.3})`;k.fillRect(X,0,q,H);
    const b=k.createLinearGradient(X,0,X+q,0);b.addColorStop(0,'#000a');b.addColorStop(.12,'#0000');b.addColorStop(.86,'#0000');b.addColorStop(1,'#000c');k.fillStyle=b;k.fillRect(X,0,q,H);k.restore()}
  const g=k.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0009');g.addColorStop(.25,'#0002');g.addColorStop(.6,'#0006');g.addColorStop(1,'#000c');k.fillStyle=g;k.fillRect(0,0,W,H);return c}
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
function pinta(){
  x.setTransform(D,0,0,D,0,0);x.drawImage(t15,0,0,W,H);
  for(let i=0;i<N;i++)if(par[i]>.01){x.globalAlpha=par[i];x.drawImage(t30,i*p*D,0,p*D,H*D,i*p,0,p,H);x.globalAlpha=1}
  for(let i=0;i<N;i++){const l=lim(luz[i]*lim(entrada*(N+5)/5-(i*7%N)/5)+clarao[i]*.8,0,1.15),d=par[i]*.25*p,X=(i+.5)*p;
    if(d>.6){const m=l*(1-.42*par[i]);fresta(X-d,m);fresta(X+d,m)}else fresta(X,l)}}
function passo(t){
  let mexe=false;const k=calmo?1:.17;
  if(entrada<1){inicio=inicio||t;entrada=lim((t-inicio)/1150);mexe=true}
  for(let i=0;i<N;i++){const a=alvoL[i]-luz[i],b=alvoP[i]-par[i];
    if(Math.abs(a)>.004){luz[i]+=a*k;mexe=true}else luz[i]=alvoL[i];
    if(Math.abs(b)>.004){par[i]+=b*k;mexe=true}else par[i]=alvoP[i];
    if(clarao[i]>.01){clarao[i]*=.93;mexe=true}else clarao[i]=0}
  pinta();rodando=mexe?requestAnimationFrame(passo):0}
const anda=()=>{if(!rodando&&t15)rodando=requestAnimationFrame(passo)};
const ab=$('#abertura'),conta=$('#conta b'),chama=$('#conta span');
function estado(){for(let i=0;i<N;i++){const b=CHEIAS.includes(i)?1:i===MEIA?.42:0;alvoL[i]=tocou[i]?Math.max(b,.24):b;alvoP[i]=tocou[i]}}
function acende(i){if(i<0||i>=N||tocou[i])return;tocou[i]=1;clarao[i]=calmo?0:1;
  const n=tocou.reduce((a,b)=>a+b,0),pr=CHEIAS.reduce((a,b)=>a+tocou[b],0);
  conta.textContent=`${15+n} atendidos, ${8+pr+tocou[MEIA]} em reunião, ${7+pr} propostas.`;
  if(n===N)chama.textContent='O dobro da base, o dobro de propostas.';estado();anda()}
let ant=null;
const toque=e=>{if(e.pointerType==='mouse'&&e.type==='pointerdown'&&e.button)return;const i=Math.floor(e.clientX/p);if(ant!==null)for(let k=Math.min(ant,i);k<=Math.max(ant,i);k++)acende(k);else acende(i);ant=i};
ab.addEventListener('pointerdown',e=>{ant=null;if(e.pointerType==='mouse')toque(e)});
ab.addEventListener('click',e=>{ant=null;toque(e);ant=null});
ab.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.pressure>0||e.buttons)toque(e)});
for(const s of['pointerup','pointercancel','pointerleave'])ab.addEventListener(s,()=>ant=null);
if(matchMedia('(hover:hover) and (pointer:fine)').matches)chama.textContent='Passe o mouse na parede e dobre a base.';
function parede(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(w===W&&Math.abs(h-H)<2&&t15)return;W=w;H=h;D=Math.min(devicePixelRatio||1,W>900?1.5:2);cv.width=W*D;cv.height=H*D;p=W/N;t15=tabuas(N);t30=tabuas(N*2);pincel();pinta();anda()}
tab.onload=()=>{estado();luz.set(alvoL);parede();window.__parede=1;document.dispatchEvent(new Event('parede'))};tab.src='madeira.jpg';
let esp;addEventListener('resize',()=>{clearTimeout(esp);esp=setTimeout(()=>{parede();arruma()},140)});
})();
