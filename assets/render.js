// Funções que montam cartões e galerias a partir de dados.js
function esc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function BASE(){return document.body.getAttribute("data-base")||""}
function $id(i){return document.getElementById(i)}
function renderLivros(id){var el=$id(id);if(!el)return;var b=BASE();
 el.innerHTML=LIVROS.map(function(l){return '<article class="item"><img src="'+b+l.capa+'" alt="'+esc(l.alt)+'" loading="lazy"><div><p class="tag">Romance</p><h3>'+esc(l.titulo)+'</h3><p class="sub">'+esc(l.subtitulo)+'</p><p>'+esc(l.resumo)+'</p><dl class="ficha"><dt>Autor</dt><dd>'+esc(l.autor)+'</dd><dt>Gênero</dt><dd>'+esc(l.genero)+'</dd><dt>ISBN físico</dt><dd>'+esc(l.isbn)+'</dd><dt>Formato</dt><dd>'+esc(l.formato)+'</dd></dl><a class="btn" href="'+b+l.url+'">Conheça o livro</a></div></article>'}).join("")}
function renderColecoes(id){var el=$id(id);if(!el)return;var b=BASE();
 el.innerHTML=COLECOES.map(function(c){
  if(c.status==="publicada")return '<a class="card" href="'+b+c.url+'"><img src="'+b+c.capa+'" alt="Obra da coleção '+esc(c.titulo)+'" loading="lazy"><h3>'+esc(c.titulo)+'</h3><p>'+esc(c.resumo)+'</p><span class="more">Explorar a galeria →</span></a>';
  return '<div class="card off"><span class="badge">Em preparação</span><h3>'+esc(c.titulo)+'</h3><p>'+esc(c.resumo)+'</p></div>'}).join("")}
function renderAutores(id){var el=$id(id);if(!el)return;var b=BASE();
 el.innerHTML=AUTORES.map(function(a){var ext=/^https?:\/\//.test(a.url);return '<a class="card" href="'+esc(ext?a.url:b+a.url)+'"'+(ext?' target="_blank" rel="noopener"':'')+'><h3>'+esc(a.nome)+'</h3><p>'+esc(a.papel)+'</p><span class="more">'+esc(a.cta||(ext?'Visitar o site':'Conheça o autor'))+' →</span></a>'}).join("")}
function renderLista(id,arr,vazio,tipo){var el=$id(id);if(!el)return;
 if(!arr.length){el.innerHTML='<p class="vazio">'+vazio+'</p>';return}
 el.innerHTML=arr.map(function(i){return '<article class="card"><h3>'+esc(i.titulo||i.nome)+'</h3><p class="mut">'+esc(i.data||"")+(i.local?' · '+esc(i.local):'')+'</p><p>'+esc(i.resumo||i.organizador||"")+'</p>'+(i.url?'<a class="more" href="'+esc(i.url)+'">'+(tipo==="evento"?"Link oficial":"Ler")+' →</a>':'')+'</article>'}).join("");el.className="grid"}
// Galeria com visualização ampliada (anterior/próxima/teclado)
function renderObras(id,slug){var el=$id(id);if(!el)return;var b=BASE();
 var c=COLECOES.filter(function(x){return x.slug===slug})[0];if(!c)return;var G=c.obras,cur=0,lb=null,ret=null;
 el.innerHTML=G.map(function(o,i){return '<figure><a href="'+b+o.arquivo+'" data-i="'+i+'" aria-label="Ampliar: '+esc(o.titulo)+'"><img src="'+b+o.arquivo+'" alt="Obra '+(i+1)+': '+esc(o.titulo)+', coleção '+esc(c.titulo)+'" loading="lazy"></a><figcaption>'+(i+1)+'. '+esc(o.titulo)+'</figcaption></figure>'}).join("");
 function show(i){cur=(i+G.length)%G.length;if(!lb){lb=document.createElement("div");lb.className="lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","Visualização ampliada");lb.onclick=function(e){if(e.target===lb)fecha()};document.body.appendChild(lb)}
  var o=G[cur];lb.innerHTML='<img src="'+b+o.arquivo+'" alt="'+esc(o.titulo)+'"><p>'+(cur+1)+'. '+esc(o.titulo)+'</p><small>Coleção '+esc(c.titulo)+' · '+esc(c.autor)+' · Arte contemporânea digital</small><div><button type="button" id="lb-p">← Anterior</button><button type="button" id="lb-f">Fechar</button><button type="button" id="lb-n">Próxima →</button></div>';
  $id("lb-p").onclick=function(){show(cur-1)};$id("lb-n").onclick=function(){show(cur+1)};$id("lb-f").onclick=fecha;$id("lb-f").focus()}
 function fecha(){if(lb){lb.remove();lb=null;if(ret)ret.focus()}}
 el.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();ret=a;show(+a.getAttribute("data-i"))})});
 document.addEventListener("keydown",function(e){if(!lb)return;if(e.key==="Escape")fecha();if(e.key==="ArrowRight")show(cur+1);if(e.key==="ArrowLeft")show(cur-1)})}
