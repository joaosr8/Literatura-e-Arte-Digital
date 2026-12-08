// Cabeçalho e rodapé compartilhados do Portal LAD (edite aqui para mudar em todas as páginas)
(function(){
 var b=document.body.getAttribute("data-base")||"",cur=document.body.getAttribute("data-nav")||"";
 var IG="https://www.instagram.com/literaturaeartedigital/";
 var ICON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
 var NAV=[["inicio","Início",""],["projeto","O projeto","sobre/"],["literatura","Literatura","livros/"],["galerias","Galerias","galerias/"],["autores","Autores","autores/"],["conhecimento","Conhecimento","conhecimento/"],["novasvozes","Novas Vozes","novas-vozes/"],["contato","Contato","contato/"]];
 var li=NAV.map(function(n){return '<li><a href="'+(b+n[2]||"./")+'"'+(n[0]===cur?' aria-current="page"':'')+'>'+n[1]+'</a></li>'}).join("");
 var h='<a class="skip" href="#conteudo">Ir para o conteúdo</a><header class="top"><div class="w bar"><a class="brand" href="'+(b||"./")+'" aria-label="Portal LAD, página inicial"><span class="lad">LAD</span><span class="sub">Portal<br>Literatura e Arte Digital</span></a><button class="menu" type="button" aria-expanded="false" aria-controls="menu-principal">Menu</button><nav id="menu-principal" aria-label="Principal"><ul>'+li+'</ul></nav></div></header>';
 var f='<footer class="foot"><div class="w"><div class="fcols">'
  +'<div><h4>Portal LAD</h4><p>Literatura e Arte Digital: um espaço para criar, conhecer e compartilhar.</p></div>'
  +'<div><h4>Contato</h4><p>Quer conversar sobre os livros, as obras ou o projeto? Entre em contato pelos nossos canais oficiais.</p><p><a class="igl" href="'+IG+'" target="_blank" rel="noopener">'+ICON+' @literaturaeartedigital</a></p><p>WhatsApp: <a href="https://wa.me/558287610350" target="_blank" rel="noopener">+55 82 8761-0350</a><br>E-mail: em breve.</p></div>'
  +'<div><h4>Conheça também</h4><p><b>Professor Alan Ribeiro</b><br>Trajetória acadêmica e profissional, educação, gestão pública, projetos e produção intelectual.<br><a href="https://www.professoralanribeiro.com.br" target="_blank" rel="noopener">www.professoralanribeiro.com.br</a></p><p><b>Núcleo Educação</b><br>Projetos educacionais, formação profissional, capacitações e consultoria em gestão pública.<br><a href="https://www.nucleoeducacao.net.br" target="_blank" rel="noopener">www.nucleoeducacao.net.br</a></p></div>'
  +'<div><h4>Informações</h4><ul><li><a href="'+b+'privacidade/">Política de privacidade</a></li><li><a href="'+b+'termos/">Termos de uso</a></li><li><a href="'+b+'condicoes-de-compra/">Condições de compra</a></li></ul></div>'
  +'</div><p class="copy">© 2026 Portal LAD – Literatura e Arte Digital. Todos os direitos reservados. Textos, imagens e obras pertencem a seus autores e artistas.</p>'
  +'<p>Desenvolvido por João Ribeiro | Criação &amp; Design · <a href="https://github.com/joaosr8" target="_blank" rel="noopener">GitHub</a> · <a href="https://www.linkedin.com/in/joaosr8/" target="_blank" rel="noopener">LinkedIn</a></p></div></footer>';
 var H=document.getElementById("site-header"),F=document.getElementById("site-footer");
 if(H)H.innerHTML=h;if(F)F.innerHTML=f;
 var bt=document.querySelector(".menu"),nv=document.getElementById("menu-principal");
 if(bt)bt.addEventListener("click",function(){var o=nv.classList.toggle("open");bt.setAttribute("aria-expanded",o?"true":"false")});
})();
