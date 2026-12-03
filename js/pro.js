/* Versão profissional — usa o mesmo conteúdo (js/data.js) da versão AnaBia way */
(() => {
  const D = window.PORTFOLIO;
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const LANGS = ["pt", "en", "es"];
  let lang = store.get("lang");
  if (!LANGS.includes(lang)) lang = (navigator.language || "pt").slice(0, 2);
  if (!LANGS.includes(lang)) lang = "pt";
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.pt : v);
  const U = (k) => L(D.ui[k]);
  // a versão séria não usa emojis nem asteriscos de destaque
  const limpo = (t) => String(t).replace(/\p{Extended_Pictographic}️?/gu, "").replace(/\*/g, "").trim();

  const T = {
    pt: { skip: "Pular para o conteúdo", papel: "Software Developer · Software · Data · AI · Automation", ver: "Ver projetos", falar: "Entrar em contato", areas: "Áreas de atuação", exp: "Experiência", proj: "Projetos", cred: "Certificações", stack: "Tecnologias", contato: "Contato", sobre: "Sobre", inter: "Vivência internacional", mais: "Outros projetos", copiar: "Copiar e-mail", copiado: "E-mail copiado", linhas: "linhas", consulta: "Consulta", codigo: "Código", tabs: ["Perfil", "Experiência", "Projetos", "Idiomas"], grupos: ["Linguagens", "Back-end e dados", "IA e web", "Ferramentas"], nav: ["Sobre", "Áreas", "Experiência", "Projetos", "Certificações", "Contato"], ver_todos: "Mostrar todas", ver_menos: "Mostrar menos", anterior: "Projeto anterior", proximo: "Próximo projeto" },
    en: { skip: "Skip to content", papel: "Software Developer · Software · Data · AI · Automation", ver: "View projects", falar: "Get in touch", areas: "Areas", exp: "Experience", proj: "Projects", cred: "Certifications", stack: "Technologies", contato: "Contact", sobre: "About", inter: "International experience", mais: "Other projects", copiar: "Copy email", copiado: "Email copied", linhas: "rows", consulta: "Query", codigo: "Code", tabs: ["Profile", "Experience", "Projects", "Languages"], grupos: ["Languages", "Back-end and data", "AI and web", "Tools"], nav: ["About", "Areas", "Experience", "Projects", "Certifications", "Contact"], ver_todos: "Show all", ver_menos: "Show less", anterior: "Previous project", proximo: "Next project" },
    es: { skip: "Ir al contenido", papel: "Software Developer · Software · Data · AI · Automation", ver: "Ver proyectos", falar: "Contactar", areas: "Áreas", exp: "Experiencia", proj: "Proyectos", cred: "Certificaciones", stack: "Tecnologías", contato: "Contacto", sobre: "Sobre mí", inter: "Experiencia internacional", mais: "Otros proyectos", copiar: "Copiar correo", copiado: "Correo copiado", linhas: "filas", consulta: "Consulta", codigo: "Código", tabs: ["Perfil", "Experiencia", "Proyectos", "Idiomas"], grupos: ["Lenguajes", "Back-end y datos", "IA y web", "Herramientas"], nav: ["Sobre mí", "Áreas", "Experiencia", "Proyectos", "Certificaciones", "Contacto"], ver_todos: "Mostrar todas", ver_menos: "Mostrar menos", anterior: "Proyecto anterior", proximo: "Proyecto siguiente" },
  };
  // "DADOS & ANALYTICS" → "Dados e analytics", mantendo siglas
  const frase = (s) => { const x = s.replace(/\S+/g, (w) => (/^(IA|AI|APIs)$/.test(w) ? w : w.toLowerCase())).replace("&", { pt: "e", en: "and", es: "y" }[lang]); return x[0].toUpperCase() + x.slice(1); };
  const NOME = { java: "Java", python: "Python", javascript: "JavaScript", sql: "SQL", html: "HTML", css: "CSS", spring: "Spring Boot", postgresql: "PostgreSQL", sqlite: "SQLite", junit: "JUnit", railway: "Railway", react: "React", claude: "Claude API", gemini: "Gemini API", telegram: "Telegram Bot API", p5: "p5.js", git: "Git", github: "GitHub", excel: "Excel", arduino: "Arduino", cplusplus: "C++", sketchup: "SketchUp" };
  const STACK = [["java", "python", "javascript", "sql", "html", "css"], ["spring", "postgresql", "sqlite", "junit", "railway"], ["claude", "gemini", "telegram", "react", "p5"], ["git", "github", "excel", "arduino"]];
  const IDS = ["sobre", "areas", "experiencia", "projetos", "certificacoes", "contato"];
  const anos = (a) => `${esc(a[0])}${a[1] === "" ? "" : ` – ${esc(a[1] || U("now"))}`}`;
  const tags = (l) => `<ul class="tags">${l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const links = (p) => `<p class="links">${p.site ? `<a href="${esc(p.site)}" target="_blank" rel="noopener">${esc(U("site"))}</a>` : ""}${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">${esc(T[lang].codigo)}</a>` : ""}</p>`;
  // seção no estilo limpo: número, título grande e conteúdo embaixo
  const bloco = (id, n, tit, corpo, extra = "") => `<section class="bloco" id="${id}"><header class="bloco-cab rev"><span class="idx">${String(n).padStart(2, "0")}</span><h2>${esc(tit)}</h2>${extra}</header>${corpo}</section>`;
  // "DATA ANALYTICS & BUSINESS INTELLIGENCE" → "Data Analytics & Business Intelligence"
  const titulo = (s) => s.toLowerCase().replace(/(^|[\s(])(\p{L})/gu, (m, a, c) => a + c.toUpperCase()).replace(/\b(Ai|Bi|Sap|Api|Apis)\b/g, (w) => ({ Ai: "AI", Bi: "BI", Sap: "SAP", Api: "API", Apis: "APIs" }[w]));

  /* ---------- painel de consultas: dados reais do portfólio ---------- */
  const consultas = () => [
    { sql: "SELECT name, role, school, city\nFROM profile;", col: ["field", "value"], lin: [["name", D.nomeCapa.join(" ")], ["role", L(D.carreira[0].cargo)], ["school", `FIAP · ${L(D.formacao[0].curso)}`], ["city", U("city")]] },
    { sql: "SELECT since, role, company\nFROM experience\nORDER BY since DESC;", col: ["since", "role", "company"], lin: [...D.carreira].sort((a, b) => b.anos[0] - a.anos[0]).map((j) => [j.anos[0], L(j.cargo), j.org]) },
    { sql: "SELECT name, category\nFROM projects\nLIMIT 5;", col: ["name", "category"], lin: D.projetos.slice(0, 5).map((p) => [L(p.titulo), limpo(L(p.categoria))]) },
    { sql: "SELECT language, level\nFROM languages;", col: ["language", "level"], lin: D.idiomas.map((i) => [L(i.nome), L(i.nivel)]) },
  ];
  const pinta = (s) => esc(s).replace(/\b(SELECT|FROM|ORDER BY|DESC|LIMIT)\b/g, "<b>$1</b>").replace(/\b(\d+)\b/g, "<i>$1</i>");
  let rodada = 0;
  async function rodar(i) {
    const eu = ++rodada, q = consultas()[i], cod = $(".sql code"), res = $(".res");
    $$(".abas button").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    const tabela = `<table><thead><tr>${q.col.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${q.lin.map((l, k) => `<tr style="--i:${k}">${l.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="conta">${q.lin.length} ${esc(T[lang].linhas)}</p>`;
    if (reduced) { cod.innerHTML = pinta(q.sql); res.innerHTML = tabela; return; }
    res.innerHTML = "";
    for (let n = 2; n <= q.sql.length + 1; n += 2) {
      if (eu !== rodada) return;
      cod.innerHTML = pinta(q.sql.slice(0, n)) + '<span class="cursor"></span>';
      await new Promise((r) => setTimeout(r, 16));
    }
    if (eu !== rodada) return;
    cod.innerHTML = pinta(q.sql);
    res.innerHTML = tabela;
  }

  function html() {
    const t = T[lang], [dest, ...resto] = D.projetos;
    const num = D.numeros.slice(0, 3);
    return `
    <section class="hero" id="inicio">
      <div class="hero-txt">
        <h1>${D.nomeCapa.map(esc).join("<br />")}</h1>
        <p class="papel">${esc(t.papel)}</p>
        <p class="onde">${esc(L(D.carreira[0].cargo))} · ${esc(L(D.formacao[0].curso))}, FIAP</p>
        <p class="cta"><a class="bt cheio" href="#projetos">${esc(t.ver)}</a><a class="bt" href="#contato">${esc(t.falar)}</a></p>
      </div>
      <div class="painel">
        <div class="abas" role="tablist" aria-label="${esc(t.consulta)}">${t.tabs.map((x, i) => `<button role="tab" aria-selected="${i === 0}" data-q="${i}">${esc(x)}</button>`).join("")}</div>
        <pre class="sql"><code></code></pre>
        <div class="res"></div>
      </div>
    </section>
    ${bloco("sobre", 1, t.sobre, `
      <p class="lead rev">${esc(limpo(L(D.sobre)))}</p>
      <div class="fatos rev">
        <div><h3>${esc(U("langsTitle"))}</h3><ul>${D.idiomas.map((i) => `<li><span>${esc(L(i.nome))}</span><span>${esc(L(i.nivel))}</span></li>`).join("")}</ul></div>
        <div><h3>${esc(t.inter)}</h3><ul>${D.viagens.map((v) => `<li><span>${esc(L(v.titulo))}</span><span>${esc(L(v.texto))}</span></li>`).join("")}</ul></div>
      </div>`)}
    ${bloco("areas", 2, t.areas, `
      <div class="acordeao">${D.servicos.map((s, i) => `
        <details class="rev"${i === 0 ? " open" : ""}><summary><span class="n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(titulo(L(s.titulo)))}</h3><span class="mais" aria-hidden="true"></span></summary>
          <div class="ac-corpo"><p>${esc(L(s.descricao))}</p>${tags(s.tags)}</div></details>`).join("")}</div>`)}
    ${bloco("experiencia", 3, t.exp, `
      <ol class="tempo">${[...D.carreira].sort((a, b) => b.anos[0] - a.anos[0]).map((j) => `
        <li class="rev"><time>${anos(j.anos)}</time><div><h3>${esc(L(j.cargo))}</h3><p class="org">${esc(j.org)}</p></div><p class="desc">${esc(L(j.descricao))}</p></li>`).join("")}</ol>
      <h3 class="sub rev">${esc(U("eduTitle"))}</h3>
      <ol class="tempo">${D.formacao.map((f) => `
        <li class="rev"><time>${anos(f.anos)}</time><div><h3>${esc(L(f.curso))}</h3><p class="org">${esc(f.org)}</p></div><p class="desc">${f.destaque ? esc(limpo(L(f.destaque))) : ""}</p></li>`).join("")}</ol>`)}
    ${bloco("projetos", 4, t.proj, `
      <div class="trilho-proj" tabindex="0" aria-label="${esc(t.proj)}">${D.projetos.map((p, i) => `
        <article class="pc">
          <p class="pc-topo"><span class="n">${String(i + 1).padStart(2, "0")}</span><span>${esc(limpo(L(p.categoria)))}</span></p>
          <h3>${esc(L(p.titulo))}</h3>
          ${p.stats.length ? `<dl class="pc-num">${p.stats.map((s) => `<div><dd>${esc(s[0])}</dd><dt>${esc(L(s[1]))}</dt></div>`).join("")}</dl>` : ""}
          <p class="desc">${esc(L(p.descricao))}</p>
          ${tags(p.tech.map((k) => NOME[k] || k))}
          ${links(p)}
        </article>`).join("")}</div>`,
      `<div class="contador"><span class="atual">01</span> / ${String(D.projetos.length).padStart(2, "0")}<button class="seta" data-dir="-1" aria-label="${esc(t.anterior)}">←</button><button class="seta" data-dir="1" aria-label="${esc(t.proximo)}">→</button></div>`)}
    ${bloco("certificacoes", 5, t.cred, `
      <div class="numeros rev">${num.map((n) => `<div><b>${n.valor}${esc(n.sufixo)}</b><span>${esc(L(n.label))}</span></div>`).join("")}</div>
      <div class="grupos">${D.certificados.map((g) => `
        <div class="grupo rev"><p class="g-cab"><span>${esc(g.emissor)}</span><span class="n">${g.itens.length}</span></p><h3>${esc(L(g.grupo))}</h3><ul>${g.itens.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>`)}
    ${bloco("tecnologias", 6, t.stack, `
      <div class="grupos stack-g">${STACK.map((g, i) => `<div class="grupo rev"><h3>${esc(t.grupos[i])}</h3><ul class="pilulas">${g.map((k) => `<li>${esc(NOME[k])}</li>`).join("")}</ul></div>`).join("")}</div>`)}
    <section class="bloco contato" id="contato">
      <h2 class="gigante rev">${esc(t.contato)}</h2>
      <div class="rodape-grade rev">
        <div><h3>Email</h3><a class="email" href="mailto:${esc(D.email)}">${esc(D.email)}</a><button class="copiar" data-copia>${esc(t.copiar)}</button></div>
        <div><h3>Social</h3><a class="seta-link" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn</a><a class="seta-link" href="${esc(D.github)}" target="_blank" rel="noopener">GitHub</a></div>
        <div><h3>${esc(U("location"))}</h3><p>${esc(U("city"))}</p></div>
        <div class="assina"><p>© ${new Date().getFullYear()}</p><p>Ana Beatriz Kurihara</p></div>
      </div>
    </section>`;
  }

  const root = document.documentElement;
  let obs;
  function render() {
    root.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = `Ana Beatriz Kurihara | ${U("pageTitle")}`;
    $("#skip").textContent = T[lang].skip;
    $("#nav").innerHTML = T[lang].nav.map((n, i) => `<a href="#${IDS[i]}">${esc(n)}</a>`).join("");
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("#conteudo").innerHTML = html();
    $$(".abas button").forEach((b) => b.addEventListener("click", () => rodar(+b.dataset.q)));
    $$("#nav a").forEach((a) => a.addEventListener("click", () => fechar()));
    $("[data-copia]").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(D.email); avisar(T[lang].copiado); } catch (e) { location.href = "mailto:" + D.email; }
    });
    obs?.disconnect();
    obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) $$("#nav a").forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$(".bloco").forEach((s) => obs.observe(s));
    // entrada suave dos blocos ao rolar
    const ver = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); ver.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".rev").forEach((el) => (reduced ? el.classList.add("visto") : ver.observe(el)));
    // projetos: contador "01 / 08" e setas
    const trilho = $(".trilho-proj"), cards = $$(".pc", trilho), atual = $(".contador .atual");
    const conta = () => {
      const meio = trilho.scrollLeft + 24;
      let i = cards.findIndex((c) => c.offsetLeft + c.offsetWidth / 2 > meio);
      if (trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4) i = cards.length - 1;
      atual.textContent = String(Math.max(0, i) + 1).padStart(2, "0");
    };
    trilho.addEventListener("scroll", conta, { passive: true });
    $$(".contador .seta").forEach((b) => b.addEventListener("click", () => trilho.scrollBy({ left: +b.dataset.dir * (cards[0].offsetWidth + 20), behavior: reduced ? "auto" : "smooth" })));
    rodar(0);
  }
  let avisoT;
  function avisar(m) { const a = $(".aviso"); a.textContent = m; a.classList.add("on"); clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove("on"), 2000); }
  const menu = $(".menu");
  function fechar() { document.body.classList.remove("aberto"); menu.setAttribute("aria-expanded", false); }
  menu.addEventListener("click", () => menu.setAttribute("aria-expanded", document.body.classList.toggle("aberto")));
  $$(".lang button").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang === lang) return; const y = scrollY; lang = b.dataset.lang; store.set("lang", lang); render(); scrollTo({ top: y, behavior: "instant" }); }));
  const salvo = store.get("tema-pro"); if (salvo) root.dataset.theme = salvo;
  $(".tema").addEventListener("click", () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("tema-pro", root.dataset.theme); });
  // a malha de fundo acende perto do cursor
  addEventListener("pointermove", (e) => { root.style.setProperty("--mx", e.clientX + "px"); root.style.setProperty("--my", e.clientY + "px"); }, { passive: true });
  render();
})();

/* botão AnaBia way: solta corações, estrelas e brilhos */
(() => {
  const way = document.querySelector(".way");
  if (!way || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const EMOJIS = ["💖", "⭐", "✨", "💕", "🌟", "💗"];
  function soltar(n) {
    const r = way.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"), ang = Math.PI * (0.12 + Math.random() * 0.76), d = 45 + Math.random() * 60;
      s.className = "confete";
      s.setAttribute("aria-hidden", "true");
      s.textContent = EMOJIS[(Math.random() * EMOJIS.length) | 0];
      // o botão fica no topo da tela, então eles caem em leque para baixo e para os lados
      s.style.cssText = `left:${r.left + Math.random() * r.width}px;top:${r.bottom - 2}px;font-size:${13 + Math.random() * 11}px;--x:${Math.cos(ang) * d}px;--y:${Math.sin(ang) * d}px;--r:${(Math.random() - 0.5) * 120}deg`;
      s.addEventListener("animationend", () => s.remove());
      document.body.appendChild(s);
    }
  }
  setInterval(() => { if (!document.hidden) soltar(2); }, 550);
  way.addEventListener("pointerenter", () => soltar(14));
  way.addEventListener("focus", () => soltar(8));
})();
