#!/usr/bin/env python3
"""Coleta notícias de feeds RSS/Atom e grava data/noticias.json e data/noticias.js.

Executado automaticamente pelo GitHub Actions (.github/workflows/noticias.yml).
Guarda apenas título, trecho curto, data e link da matéria original (sem imagens
e sem o texto completo). Usa só a biblioteca padrão do Python.
"""
import html
import json
import os
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA_JSON = os.path.join(RAIZ, "data", "noticias.json")
SAIDA_JS = os.path.join(RAIZ, "data", "noticias.js")
UA = "Mozilla/5.0 (compatible; PortalLAD-Noticias/1.0; +https://literaturaeartedigital.com.br/)"

MAX_POR_FONTE = 12   # itens guardados por fonte
MAX_TOTAL = 36       # itens guardados no total
DIAS_VALIDADE = 60   # descarta notícias mais antigas que isso
TAM_TITULO = 200
TAM_RESUMO = 220

# Para incluir outra fonte, acrescente um bloco aqui. Se "feeds" falhar, o script
# procura sozinho o feed na página inicial do site.
FONTES = [
    {"id": "nonada", "nome": "Nonada Jornalismo", "site": "https://www.nonada.com.br/",
     "feeds": ["https://www.nonada.com.br/feed/"]},
    {"id": "arte-que-acontece", "nome": "Arte que Acontece", "site": "https://artequeacontece.com.br/",
     "feeds": ["https://artequeacontece.com.br/feed/"]},
    {"id": "agencia-brasil", "nome": "Agência Brasil · Cultura", "site": "https://agenciabrasil.ebc.com.br/cultura",
     "feeds": ["https://agenciabrasil.ebc.com.br/rss/cultura/feed.xml"]},
]


def baixar(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, text/html;q=0.8, */*;q=0.5"})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read()


def descobrir_feeds(site):
    try:
        pagina = baixar(site).decode("utf-8", "replace")
    except Exception:
        return []
    achados = []
    for tag in re.findall(r"<link\b[^>]*>", pagina, flags=re.I):
        if re.search(r'type=["\']application/(rss|atom)\+xml["\']', tag, re.I):
            m = re.search(r'href=["\']([^"\']+)["\']', tag, re.I)
            if m:
                achados.append(urllib.parse.urljoin(site, html.unescape(m.group(1))))
    return achados


def _nome(tag):
    return tag.rsplit("}", 1)[-1].lower()


def _texto(el):
    return "".join(el.itertext()) if el is not None else ""


def limpar(t):
    s = t or ""
    for _ in range(2):  # trata HTML escapado duas vezes
        s = re.sub(r"<[^>]+>", " ", s)
        s = html.unescape(s)
    s = re.sub(r"\s*(O post|The post)\b.*?(apareceu primeiro em|appeared first on).*$", "", s, flags=re.S)
    return re.sub(r"\s+", " ", s).strip()


def resumir(t, n):
    if len(t) <= n:
        return t
    corte = t[:n].rsplit(" ", 1)[0].rstrip(" ,;:.-–")
    return corte + "…"


def parse_data(s):
    s = (s or "").strip()
    if not s:
        return None
    try:
        dt = parsedate_to_datetime(s)
    except Exception:
        dt = None
    if dt is None:
        try:
            dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except Exception:
            return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def parse_feed(dados):
    raiz = ET.fromstring(dados)
    itens = []
    for el in raiz.iter():
        if _nome(el.tag) not in ("item", "entry"):
            continue
        d = {}
        for f in el:
            k = _nome(f.tag)
            if k == "link":
                href = f.get("href")
                if href and f.get("rel", "alternate") == "alternate":
                    d.setdefault("link", href)
                elif (f.text or "").strip():
                    d.setdefault("link", f.text.strip())
            elif k in ("title", "description", "summary", "encoded", "content", "pubdate", "published", "updated", "date"):
                d.setdefault(k, _texto(f))
        titulo = limpar(d.get("title"))
        link = (d.get("link") or "").strip()
        data = parse_data(d.get("pubdate") or d.get("published") or d.get("updated") or d.get("date"))
        corpo = limpar(d.get("description") or d.get("summary") or d.get("encoded") or d.get("content"))
        if not titulo or not re.match(r"^https?://", link) or data is None:
            continue
        resumo = "" if corpo.lower() == titulo.lower() else resumir(corpo, TAM_RESUMO)
        itens.append({"titulo": resumir(titulo, TAM_TITULO), "resumo": resumo,
                      "data": data.isoformat(timespec="seconds"), "url": link})
    return itens


def tentar(urls):
    ultimo_erro = None
    for u in urls:
        try:
            itens = parse_feed(baixar(u))
            if itens:
                return itens, None
            ultimo_erro = "feed sem itens: " + u
        except Exception as e:
            ultimo_erro = "%s (%s)" % (u, e)
    return [], ultimo_erro


def coletar(fonte):
    itens, erro = tentar(fonte["feeds"])
    if not itens:
        extras = [u for u in descobrir_feeds(fonte["site"]) if u not in fonte["feeds"]]
        itens, erro2 = tentar(extras)
        erro = erro2 or erro
    return itens, erro


def ler_anterior():
    try:
        with open(SAIDA_JSON, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {"atualizado": None, "fontes": [], "itens": []}


def main():
    agora = datetime.now(timezone.utc)
    limite = agora - timedelta(days=DIAS_VALIDADE)
    anterior = ler_anterior()
    todos, fontes = [], []
    for f in FONTES:
        itens, erro = coletar(f)
        if itens:
            status = "ok"
        else:
            status = "erro"
            itens = [i for i in anterior.get("itens", []) if i.get("fonte") == f["id"]]
            print("AVISO: sem notícias novas de %s: %s" % (f["nome"], erro), file=sys.stderr)
        validos = []
        for i in itens:
            i = dict(i)
            i["fonte"] = f["id"]
            dt = parse_data(i["data"])
            if dt and dt >= limite:
                validos.append(i)
        validos.sort(key=lambda i: i["data"], reverse=True)
        validos = validos[:MAX_POR_FONTE]
        todos += validos
        fontes.append({"id": f["id"], "nome": f["nome"], "site": f["site"], "status": status, "total": len(validos)})
    vistos, unicos = set(), []
    for i in sorted(todos, key=lambda i: i["data"], reverse=True):
        if i["url"] not in vistos:
            vistos.add(i["url"])
            unicos.append(i)
    unicos = unicos[:MAX_TOTAL]
    novo = {"atualizado": anterior.get("atualizado"), "fontes": fontes, "itens": unicos}
    if (novo["itens"], novo["fontes"]) == (anterior.get("itens"), anterior.get("fontes")) and anterior.get("atualizado"):
        print("Sem mudanças.")
        return
    novo["atualizado"] = agora.isoformat(timespec="seconds")
    os.makedirs(os.path.dirname(SAIDA_JSON), exist_ok=True)
    with open(SAIDA_JSON, "w", encoding="utf-8") as f:
        json.dump(novo, f, ensure_ascii=False, indent=1)
    with open(SAIDA_JS, "w", encoding="utf-8") as f:
        f.write("window.NOTICIAS_DATA=" + json.dumps(novo, ensure_ascii=False) + ";\n")
    print("Notícias atualizadas: %d itens." % len(unicos))


if __name__ == "__main__":
    main()
