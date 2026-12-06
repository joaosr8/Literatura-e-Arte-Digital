// Mostra as notícias coletadas automaticamente (data/noticias.js, atualizado pelo GitHub Actions)
function renderNoticiasTempoReal(listaId,filtroId,statusId,maisId,fontesId){
 var D=window.NOTICIAS_DATA||{atualizado:null,fontes:[],itens:[]},filtro="todas",limite=12;
 var lista=$id(listaId),fl=$id(filtroId),st=$id(statusId),mais=$id(maisId),fo=$id(fontesId);
 if(!lista)return;
 var nomes={};(D.fontes||[]).forEach(function(f){nomes[f.id]=f.nome});
 function dataBR(iso){var d=new Date(iso);return isNaN(d)?"":d.toLocaleDateString("pt-BR")}
 function chips(){if(!fl)return;var ids=["todas"];(D.fontes||[]).forEach(function(f){if(D.itens.some(function(i){return i.fonte===f.id}))ids.push(f.id)});
  if(ids.length<3){fl.innerHTML="";return}
  fl.innerHTML=ids.map(function(id){return '<button type="button" class="chip" data-f="'+esc(id)+'" aria-pressed="'+(id===filtro)+'">'+(id==="todas"?"Todas":esc(nomes[id]))+'</button>'}).join("");
  fl.querySelectorAll("button").forEach(function(b){b.onclick=function(){filtro=b.getAttribute("data-f");limite=12;chips();desenhar()}})}
 function desenhar(){var itens=D.itens.filter(function(i){return filtro==="todas"||i.fonte===filtro&&/^https?:\/\//.test(i.url)});
  itens=itens.filter(function(i){return /^https?:\/\//.test(i.url)});
  if(!itens.length){lista.className="";lista.innerHTML='<p class="vazio">Nenhuma notícia disponível no momento. Volte em breve.</p>';if(mais)mais.hidden=true;return}
  lista.className="grid";
  lista.innerHTML=itens.slice(0,limite).map(function(i){return '<article class="card news"><span class="badge">'+esc(nomes[i.fonte]||"Fonte")+'</span><h3>'+esc(i.titulo)+'</h3><p class="mut">'+dataBR(i.data)+'</p>'+(i.resumo?'<p>'+esc(i.resumo)+'</p>':'')+'<a class="more" href="'+esc(i.url)+'" target="_blank" rel="noopener">Leia na fonte original →</a></article>'}).join("");
  if(mais)mais.hidden=itens.length<=limite}
 if(mais)mais.onclick=function(){limite+=12;desenhar()};
 if(st){if(D.atualizado){var d=new Date(D.atualizado);st.textContent="Última atualização: "+d.toLocaleDateString("pt-BR")+" às "+d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})+". Atualização automática a cada 30 minutos."}else st.textContent="Aguardando a primeira atualização automática."}
 if(fo&&D.fontes&&D.fontes.length)fo.innerHTML="Fontes: "+D.fontes.map(function(f){return '<a href="'+esc(f.site)+'" target="_blank" rel="noopener">'+esc(f.nome)+'</a>'}).join(" · ")+".";
 chips();desenhar()}
