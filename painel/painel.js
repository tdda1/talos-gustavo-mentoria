(()=>{
const CHAVE='gustavo-pagina-v2',ORIG=JSON.parse(JSON.stringify(window.PAGINA)),$=s=>document.querySelector(s);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const copia=o=>JSON.parse(JSON.stringify(o));let d=copia(ORIG),aberto=null;
try{const g=JSON.parse(localStorage.getItem(CHAVE));if(g&&g.versao===ORIG.versao&&Array.isArray(g.quadros))d={...g,zap:ORIG.zap}}catch(_){}
const quadro=$('iframe'),pub=$('#publicar'),nota=$('#nota');
const vai=()=>{const w=quadro.contentWindow,q=aberto&&w.document.getElementById('q-'+aberto);if(q&&w.innerHeight)w.scrollTo({top:q.getBoundingClientRect().top+w.scrollY-Math.max(70,(w.innerHeight-q.offsetHeight)/2),behavior:'instant'})};
let esp;const mostra=()=>{clearTimeout(esp);esp=setTimeout(()=>{try{quadro.contentWindow.GUSTAVO.monta(copia(d));vai()}catch(_){}},120)};
quadro.onload=mostra;
const mudou=()=>{pub.disabled=false;pub.textContent='Publicar';mostra()};
pub.disabled=true;pub.textContent='Publicado';
pub.onclick=()=>{try{const g=copia(d);delete g.zap;localStorage.setItem(CHAVE,JSON.stringify(g));pub.disabled=true;pub.textContent='Publicado';nota.textContent='Publicado neste aparelho. Abra a página para conferir.'}catch(_){nota.textContent='Não coube na memória deste aparelho. Use uma foto menor ou tire um quadro.'}};
$('#volta').onclick=e=>{const b=e.currentTarget;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Toque de novo para confirmar';setTimeout(()=>{delete b.dataset.ok;b.textContent='Desfazer tudo e voltar ao original'},4000);return}
 d=copia(ORIG);aberto=null;try{localStorage.removeItem(CHAVE)}catch(_){}delete b.dataset.ok;b.textContent='Desfazer tudo e voltar ao original';tudo();mostra();pub.disabled=true;pub.textContent='Publicado';nota.textContent='A página voltou ao original.'};
document.querySelectorAll('#abas button').forEach(b=>b.onclick=()=>{$('main').dataset.aba=b.dataset.a;document.querySelectorAll('#abas button').forEach(o=>o.setAttribute('aria-pressed',o===b));scrollTo(0,0);setTimeout(vai,200)});

const TIPO={video:'Vídeo',foto:'Foto',texto:'Frase',numero:'Número',agenda:'Agenda',funil:'Ferramenta',desenho:'Exemplo'};
function campo(rotulo,o,k,linhas,dica){const l=el('label','',rotulo),i=el(linhas?'textarea':'input');if(linhas)i.rows=linhas;else i.type='text';i.value=o[k]||'';if(dica)i.placeholder=dica;i.oninput=()=>{o[k]=i.value;mudou();if(o.id){const b=document.querySelector(`li[data-id="${o.id}"] .nome b`);if(b&&k==='titulo')b.textContent=i.value||'Sem título'}};l.append(i);return l}
function escolha(rotulo,ops,atual,faz){const p=el('div','par');p.append(el('span','',rotulo));for(const[v,t]of ops){const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed',v===atual);b.onclick=()=>{p.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o===b));faz(v)};p.append(b)}return p}
const miniatura=(m,q)=>{m.textContent='';m.style.backgroundImage='';if(q.foto)m.style.backgroundImage=`url("${q.foto.startsWith('data:')?q.foto:'../'+q.foto}")`;else m.textContent=q.tipo==='numero'?q.titulo.slice(0,3):q.tipo==='texto'?'“”':q.tipo==='agenda'?'31':q.tipo==='funil'?'V':'+'};
function reduz(arq){return new Promise((ok,no)=>{const u=URL.createObjectURL(arq),i=new Image();i.onload=()=>{const f=Math.min(1,1100/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*f;c.height=i.height*f;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok([c.toDataURL('image/jpeg',.82),`${Math.round(c.width)}/${Math.round(c.height)}`])};i.onerror=no;i.src=u})}
function ficha(q){const f=el('div','ficha');
 if(q.exemplo)f.append(el('p','','Este quadro é um exemplo. Ponha o link e a foto de verdade para ele virar conteúdo.'));
 f.append(campo(q.tipo==='numero'?'Número':q.tipo==='texto'?'Frase':'Título',q,'titulo',q.tipo==='numero'?0:2));
 f.append(campo(q.tipo==='agenda'?'Uma data por linha: quando | o quê':'Texto',q,'texto',q.tipo==='agenda'?5:2));
 if(q.tipo==='foto'||q.tipo==='desenho'){const l=campo('Link que o quadro abre',q,'link',0,'https://');l.querySelector('input').inputMode='url';l.querySelector('input').addEventListener('change',e=>{let v=e.target.value.trim();if(v&&!/^https?:\/\//i.test(v))v='https://'+v;v=v.replace(/^http:/i,'https:');e.target.value=q.link=v;if(v&&q.exemplo){q.exemplo=false;if(q.tipo==='desenho'&&q.foto)q.tipo='foto'}mudou()});f.append(l)}
 f.append(escolha('Tamanho',[['metade','Meia parede'],['inteiro','Parede inteira']],q.tamanho,v=>{q.tamanho=v;mudou()}));
 f.append(escolha('Onde fica',[[1,'Conteúdos'],[2,'Mais']],q.parede,v=>{q.parede=v;listas();mudou()}));
 const p=el('div','par');
 if(q.tipo==='foto'||q.tipo==='desenho'){const a=el('input');a.type='file';a.accept='image/*';a.tabIndex=-1;a.setAttribute('aria-hidden','true');const b=el('button','acao',q.foto?'Trocar a foto':'Pôr uma foto');b.type='button';b.onclick=()=>a.click();
  a.onchange=async()=>{if(!a.files[0])return;try{[q.foto,q.prop]=await reduz(a.files[0]);if(q.tipo==='desenho')q.tipo='foto';q.exemplo=false;listas();mudou()}catch(_){nota.textContent='Não consegui abrir essa imagem. Tente em JPG ou PNG.'}};p.append(a,b)}
 const t=el('button','acao tira','Tirar da parede');t.type='button';t.onclick=()=>{if(!t.dataset.ok){t.dataset.ok=1;t.textContent='Toque de novo para tirar';return}d.quadros=d.quadros.filter(o=>o!==q);aberto=null;listas();mudou()};p.append(t);f.append(p);return f}
function item(q){const li=el('li',q.visivel?'':'oculto');li.dataset.id=q.id;const l=el('div','linha'),al=el('button','alca'),m=el('span','mini'),n=el('button','nome'),c=el('button','chave');
 al.type=n.type=c.type='button';al.setAttribute('aria-label','Mudar a posição de '+q.titulo+'. Use as setas para cima e para baixo');miniatura(m,q);
 n.append(el('b','',q.titulo||'Sem título'),el('small','',(q.exemplo?'Exemplo':TIPO[q.tipo])+(q.visivel?'':' · escondido')));n.setAttribute('aria-expanded',aberto===q.id);n.onclick=()=>{aberto=aberto===q.id?null:q.id;listas();vai()};
 c.setAttribute('role','switch');c.setAttribute('aria-checked',q.visivel);c.setAttribute('aria-label','Mostrar '+q.titulo+' na página');c.onclick=()=>{q.visivel=!q.visivel;c.setAttribute('aria-checked',q.visivel);li.classList.toggle('oculto',!q.visivel);n.lastChild.textContent=(q.exemplo?'Exemplo':TIPO[q.tipo])+(q.visivel?'':' · escondido');mudou()};
 al.onkeydown=e=>{const s={ArrowUp:-1,ArrowDown:1}[e.key];if(!s)return;e.preventDefault();const g=d.quadros.filter(o=>o.parede===q.parede),v=g[g.indexOf(q)+s];if(!v)return;const a=d.quadros.indexOf(q),b=d.quadros.indexOf(v);[d.quadros[a],d.quadros[b]]=[v,q];listas();mudou();document.querySelector(`li[data-id="${q.id}"] .alca`).focus()};
 al.onpointerdown=e=>{e.preventDefault();al.setPointerCapture(e.pointerId);li.classList.add('leva');const ol=li.parentNode;let y0=e.clientY;
  const move=v=>{let dy=v.clientY-y0;const a=li.previousElementSibling,b=li.nextElementSibling;
   if(a&&dy<-a.offsetHeight/2){y0-=a.offsetHeight;ol.insertBefore(li,a);dy=v.clientY-y0}else if(b&&dy>b.offsetHeight/2){y0+=b.offsetHeight;ol.insertBefore(b,li);dy=v.clientY-y0}
   li.style.transform=`translateY(${dy}px)`};
  const fim=()=>{al.onpointermove=al.onpointerup=al.onpointercancel=null;li.classList.remove('leva');li.style.transform='';const ids=[...document.querySelectorAll('.lista li')].map(x=>x.dataset.id);d.quadros.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));mudou()};
  al.onpointermove=move;al.onpointerup=al.onpointercancel=fim};
 l.append(al,m,n,c);li.append(l);if(aberto===q.id)li.append(ficha(q));return li}
function listas(){document.querySelectorAll('.lista').forEach(o=>o.replaceChildren(...d.quadros.filter(q=>q.parede===+o.dataset.parede).map(item)))}
document.querySelectorAll('#novo button').forEach(b=>b.onclick=()=>{const t=b.dataset.n,id='q'+Date.now().toString(36);
 d.quadros.unshift({id,tipo:t,parede:1,tamanho:t==='agenda'?'inteiro':'metade',visivel:true,titulo:{foto:'Título do quadro',texto:'“Sua frase aqui.”',numero:'10',agenda:'Próximas datas'}[t],texto:{foto:'Texto curto',texto:'De onde ela veio',numero:'o que esse número conta',agenda:'Data | o que acontece'}[t],link:'',foto:'',prop:'4/5'});
 aberto=id;listas();mudou();const n=document.querySelector(`li[data-id="${id}"]`);n.scrollIntoView({block:'center'});n.querySelector('.ficha input,.ficha textarea').focus()});
function tudo(){listas();const m=$('#ments');m.replaceChildren();d.mentorias.forEach(x=>m.append(el('h3','',x.titulo),campo('Título',x,'titulo'),campo('Texto',x,'texto',3),campo('Frase',x,'frase',2),campo('Texto do link',x,'botao'),campo('Mensagem que chega no seu WhatsApp',x,'mensagem',3)));$('#cont').replaceChildren(campo('Mensagem que chega no seu WhatsApp',d,'contato',3))}
tudo();
})();
