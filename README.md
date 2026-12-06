# Portal LAD — Literatura e Arte Digital

Portal cultural independente idealizado por Alan Ribeiro, publicado em **literaturaeartedigital.com.br** (GitHub Pages). HTML, CSS e JavaScript puro, sem build.

## Mapa do site

| Endereço | Conteúdo |
|---|---|
| `/` | Início |
| `/sobre/` | O projeto (propósito, missão, visão, eixos, princípios) |
| `/livros/` | Literatura (lista de livros) |
| `/livros/contrastes/` | Landing de vendas do CONTRASTES (endereço preservado) |
| `/galerias/` e `/galerias/contrastes/` | Galerias de arte e coleção CONTRASTES |
| `/autores/` e `/autores/alan-ribeiro/` | Diretório e perfil do idealizador |
| `/conhecimento/` | Conhecimento (linhas editoriais e artigos) |
| `/noticias/` e `/agenda/` | **Ocultas por enquanto**: arquivos mantidos, sem link no site, fora do sitemap e com noindex |
| `/novas-vozes/` | Programa Novas Vozes |
| `/contato/` | Contato |
| `/privacidade/`, `/termos/`, `/condicoes-de-compra/` | Páginas legais |
| `/artes/` e `/artes/sete-obras/` | Redirecionam para as galerias |

## Estrutura de arquivos

```
.
├── index.html · 404.html · CNAME · robots.txt · sitemap.xml
├── assets/
│   ├── site.css      # visual (azul-petróleo #081E26, dourado #B69A60, branco quente #F6EFDF)
│   ├── layout.js     # cabeçalho, menu e rodapé de TODAS as páginas
│   ├── dados.js      # livros, coleções, autores, artigos e eventos
│   └── render.js     # monta cartões e galerias a partir do dados.js
├── data/            # noticias.json e noticias.js (gerados pelo robô)
├── tools/           # atualizar_noticias.py
├── .github/workflows/noticias.yml
├── images/           # capa.jpeg, quartacapa.jpeg, sobreoautor.jpeg, sobreolivro.jpeg e 01_… a 07_…
├── livros/contrastes/
│   ├── index.html    # landing (CFG no início do script: preço, estoque, Pix, WhatsApp…)
│   └── images/       # as mesmas imagens usadas pela landing
└── (demais pastas de páginas)
```

As imagens ficam em `images/` na raiz (portal) e em `livros/contrastes/images/` (landing). Mantenha as duas pastas.

## Como editar

- **Menu e rodapé:** `assets/layout.js` (vale para todas as páginas, inclusive WhatsApp e e-mail quando definidos).
- **Novo livro:** crie `livros/nome/index.html` (copie o do CONTRASTES) e acrescente um bloco em `LIVROS`, em `assets/dados.js`. Inclua a URL no `sitemap.xml`.
- **Nova coleção ou obra:** acrescente em `COLECOES` (com `obras`). A página da galeria `/galerias/nome/` copia `galerias/contrastes/index.html`, trocando o slug em `renderObras("obras","slug")`.
- **Novo autor:** bloco em `AUTORES` e página `autores/nome/index.html` copiada do perfil do Alan, somente com autorização do autor.
- **Artigos e eventos:** blocos em `ARTIGOS` e `EVENTOS`. As páginas mostram a lista automaticamente; sem itens, exibem um aviso.
- **WhatsApp da landing:** `CFG.whatsapp` (vazio = "WhatsApp em breve").

## Notícias em tempo real (`/noticias/`) — pausadas por enquanto

Para reativar: coloque o link "Notícias e agenda" de volta no menu (`assets/layout.js`, lista `NAV`: `["noticias","Notícias e agenda","noticias/"]`), restaure a seção na página inicial, remova o `noindex` das duas páginas, tire o `Disallow` do `robots.txt`, reponha as duas URLs no `sitemap.xml` e reative o `schedule` em `.github/workflows/noticias.yml`.

Como o site é estático e os navegadores bloqueiam a leitura direta de outros sites, as notícias são coletadas por um robô do GitHub:

1. `.github/workflows/noticias.yml` roda **a cada 30 minutos** (e manualmente em *Actions → Atualizar notícias → Run workflow*).
2. Ele executa `tools/atualizar_noticias.py`, que lê os feeds RSS de **Nonada Jornalismo**, **Arte que Acontece** e **Agência Brasil (Cultura)**.
3. O resultado fica em `data/noticias.json` e `data/noticias.js`, que o robô grava no repositório só quando há novidade.
4. A página `/noticias/` lê `data/noticias.js` e mostra título, trecho curto, data, fonte e o link "Leia na fonte original". Não são guardados imagens nem o texto completo.

**Adicionar ou trocar fontes:** edite a lista `FONTES` em `tools/atualizar_noticias.py`. Se o endereço do feed falhar, o script tenta descobrir o feed pela página inicial do site.

**Se uma fonte falhar:** o script mantém as notícias antigas dela e registra o aviso no log da execução (aba *Actions*).

**Cuidados:**
- A pasta `.github` é oculta no Windows; confirme que ela foi copiada para o repositório.
- Em *Settings → Actions → General*, o item *Workflow permissions* deve permitir *Read and write permissions*.
- O GitHub pode pausar workflows agendados em repositórios parados por muito tempo; se acontecer, reative em *Actions*.
- Verifique os termos de uso de cada fonte. A Agência Brasil permite reproduzir citando a fonte; para Nonada e Arte que Acontece, vale pedir autorização ou confirmar a política de uso.

## Pendências para aprovação (do documento do projeto)

Slogan, paleta e marca LAD final; textos curatoriais e fichas das obras; dados de contato (e-mail e WhatsApp); preço, estoque e condições comerciais do livro; revisão jurídica das páginas legais; rotina editorial; datas dos sites Professor Alan Ribeiro e Núcleo Educação (cartões "Em desenvolvimento"; o do Professor Alan Ribeiro já aponta para professoralanribeiro.com.br e o do Núcleo Educação segue sem link até a publicação). A coleção TRAJETÓRIAS e o professor convidado só entram após validação do autor.

## Publicação

GitHub Pages, branch `main`, pasta raiz. O arquivo `CNAME` mantém o domínio. Teste no celular e no computador antes de liberar vendas.

Direitos: textos, imagens e obras pertencem a seus autores e artistas.

Desenvolvido por João Ribeiro | Criação & Design — [GitHub](https://github.com/joaosr8) · [LinkedIn](https://www.linkedin.com/in/joaosr8/)
