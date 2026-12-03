(() => {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (x) => x * x * (3 - 2 * x);
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileMQ = matchMedia("(max-width: 820px)");
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  /* ---------- idioma ---------- */
  const LANGS = ["pt", "en", "es"];
  let lang = store.get("lang");
  if (!LANGS.includes(lang)) lang = (navigator.language || "pt").slice(0, 2);
  if (!LANGS.includes(lang)) lang = "pt";
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.pt : v);
  const U = (k) => L(D.ui[k]);

  /* ---------- ícones de tecnologia ---------- */
  const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
  const svg = (b) => "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${b}</svg>`);
  const TECH = {
    java: ["Java", DEV + "java/java-original.svg"],
    python: ["Python", DEV + "python/python-original.svg"],
    javascript: ["JavaScript", DEV + "javascript/javascript-original.svg"],
    html: ["HTML", DEV + "html5/html5-original.svg"],
    css: ["CSS", DEV + "css3/css3-original.svg"],
    spring: ["Spring Boot", DEV + "spring/spring-original.svg"],
    postgresql: ["PostgreSQL", DEV + "postgresql/postgresql-original.svg"],
    sqlite: ["SQLite", DEV + "sqlite/sqlite-original.svg"],
    junit: ["JUnit", DEV + "junit/junit-original.svg"],
    react: ["React", DEV + "react/react-original.svg"],
    git: ["Git", DEV + "git/git-original.svg"],
    github: ["GitHub", DEV + "github/github-original.svg"],
    arduino: ["Arduino", DEV + "arduino/arduino-original.svg"],
    cplusplus: ["C++", DEV + "cplusplus/cplusplus-original.svg"],
    sql: ["SQL", svg('<g fill="none" stroke="#ff6fa3" stroke-width="2.4"><ellipse cx="16" cy="7" rx="10" ry="4"/><path d="M6 7v18c0 2.2 4.5 4 10 4s10-1.8 10-4V7M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4"/></g>')],
    excel: ["Excel", svg('<rect x="4" y="5" width="24" height="22" rx="3" fill="#1d7a45"/><path d="M11 11l10 10M21 11L11 21" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')],
    claude: ["Claude API", svg('<path fill="#d97757" d="M16 3l2.2 9.2L27 9l-6.6 7L29 19l-9.2.8L22 29l-6-7.4L10 29l2.2-9.2L3 19l8.6-3L5 9l8.8 3.2z"/>')],
    gemini: ["Gemini API", svg('<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f8df7"/><stop offset="1" stop-color="#a77bf3"/></linearGradient></defs><path d="M16 2c.9 7.4 6.6 13.1 14 14-7.4.9-13.1 6.6-14 14-.9-7.4-6.6-13.1-14-14 7.4-.9 13.1-6.6 14-14z" fill="url(#g)"/>')],
    telegram: ["Telegram API", svg('<circle cx="16" cy="16" r="13" fill="#2aa3df"/><path d="M8.5 15.6l13.3-5.1c.6-.2 1.2.2 1 .9l-2.3 10.7c-.2.8-.7.9-1.3.6l-3.5-2.6-1.7 1.6c-.2.2-.4.3-.7.3l.3-3.6 6.4-5.8c.3-.3-.1-.4-.4-.2l-7.9 5-3.4-1.1c-.8-.2-.8-.7.2-1z" fill="#fff"/>')],
    railway: ["Railway", svg('<rect x="3" y="3" width="26" height="26" rx="7" fill="#2b1b24"/><path d="M8 13h16M7.5 17h17M8 21h16" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>')],
    p5: ["p5.js", svg('<rect x="3" y="3" width="26" height="26" rx="7" fill="#ed225d"/><text x="16" y="21" font-family="Arial" font-weight="700" font-size="11" fill="#fff" text-anchor="middle">p5</text>')],
    sketchup: ["SketchUp", svg('<path d="M16 3l11 6v14l-11 6-11-6V9z" fill="#005f9e"/><path d="M16 9l6 3.5v7L16 23l-6-3.5v-7z" fill="none" stroke="#fff" stroke-width="2"/>')],
  };
  const tech = (k) => TECH[k] || [k, ""];

  /* ---------- ícones sociais ---------- */
  const ICON = {
    github: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  };

  /* =========================================================
     Montagem das seções
     ========================================================= */
  const words = (text) =>
    esc(text)
      .split(/(\*[^*]+\*)/)
      .map((p) => {
        const hi = p.startsWith("*") && p.endsWith("*");
        const spans = (hi ? p.slice(1, -1) : p).split(/\s+/).filter(Boolean).map((w) => `<span class="w${hi ? " hi" : ""}">${w}</span>`).join(" ");
        // mantém os espaços do texto original (sem espaço antes de vírgula e ponto)
        return (/^\s/.test(p) ? " " : "") + spans + (/\s$/.test(p) ? " " : "");
      })
      .join("");
  const years = (a) => `${esc(a[0])}${a[1] === "" ? "" : ` –<br />${a[1] ? esc(a[1]) : esc(U("now"))}`}`;
  const corners = '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';
  const techList = (keys, cls) => keys.map((k) => { const [n, src] = tech(k); return `<li><img src="${src}" alt="" loading="lazy" /><span>${esc(n)}</span></li>`; }).join("");

  function html() {
    const st = U("svcTitle"), ct = U("careerTitle"), pt = U("projTitle"), cert = U("certTitle"), role = U("role");
    return `
    <section class="hero" id="inicio" data-avatar="1">
      <div class="passarela" aria-hidden="true"><i class="luz l"></i><i class="luz r"></i><i class="piso"></i></div>
      <div class="palco p-hero" aria-hidden="true"><i class="palco-i" data-clipe="ola" data-modo="corpo" data-giro="0"></i></div>
      <div class="hero-left">
        <p class="greet">${esc(U("greet"))}</p>
        <h1 class="name"><span class="name-first">${esc(D.nomeCapa[0])}</span><span class="name-last">${esc(D.nomeCapa[1])}</span></h1>
      </div>
      <div class="hero-right">
        <p class="stack">${esc(U("stack"))}</p>
        <h2 class="role"><span>${esc(role[0])}</span><span>${esc(role[1])}</span></h2>
      </div>
      <span class="scroll-hint" aria-hidden="true"></span>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">${(() => { const ws = L(D.ui.marquee).split("|").map((w) => `<span>${esc(w.trim())}</span><i>♡</i>`).join(""); return ws + ws + ws + ws; })()}</div></div>

    <section class="about" id="sobre" data-avatar="1">
      <div class="about-sticky">
        <div class="palco p-rosto" aria-hidden="true"><i class="palco-i" data-clipe="idle" data-modo="rosto" data-giro="0.1"></i></div>
        <div class="about-copy">
          <p class="script-label">${esc(U("aboutTag"))}</p>
          <p class="about-text">${words(L(D.sobre))}</p>
          <div class="about-extra">
            <div>
              <h3 class="mini-title">${esc(U("langsTitle"))}</h3>
              ${D.idiomas.map((i) => `<div class="lang-row"><p><b>${esc(L(i.nome))}</b><span>${esc(L(i.nivel))}</span></p><span class="lang-bar"><span style="--p:${i.pct}%"></span></span></div>`).join("")}
            </div>
            <div>
              <h3 class="mini-title">${esc(U("worldTitle"))}</h3>
              <div class="stamps">${D.viagens.map((v) => `<div class="stamp"><span>${v.flag}</span><b>${esc(L(v.titulo))}</b><small>${esc(L(v.texto))}</small></div>`).join("")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="services fabric" id="servicos" data-avatar="0">
      <div class="svc-left">
        <h2 class="mix-title"><span class="b">${esc(st[0])}</span> <span class="i">${esc(st[1])}</span><br /><span class="b">${esc(st[2])}</span> <span class="a">${esc(st[3])}</span></h2>
        <div class="desk-stage"><i class="palco-i" data-modo="mesa" data-giro="0.78"></i></div>
      </div>
      <div class="svc-list">
        ${D.servicos.map((s, i) => `
        <article class="svc${i === 0 ? " open" : ""}">
          ${corners}
          <button class="svc-head" aria-expanded="${i === 0}"><h3>${esc(L(s.titulo))}</h3><span class="chev" aria-hidden="true"></span></button>
          <div class="svc-body"><div>
            <h4>${esc(U("desc"))}</h4><p>${esc(L(s.descricao))}</p>
            <h4>${esc(U("skills"))}</h4>
            <ul class="tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </div></div>
        </article>`).join("")}
      </div>
    </section>

    <section class="career" id="carreira" data-avatar="0.22">
      <h2 class="center-title reveal">${esc(ct[0])} <em>&amp;</em><br />${esc(ct[1])}</h2>
      <div class="trilho">
      <i class="palco-i mastro" data-clipe="escorregar" data-modo="mastro" aria-hidden="true"></i>
      <div class="timeline">
        ${D.carreira.map((j) => `
        <article class="job reveal">
          <div class="job-role"><h3>${esc(L(j.cargo))}</h3><p class="job-org">${esc(j.org)}</p>${j.fotos ? `<div class="job-fotos">${j.fotos.map((f) => `<img src="${esc(f)}" alt="" loading="lazy" />`).join("")}</div>` : ""}</div>
          <p class="job-years">${years(j.anos)}</p>
          <p class="job-desc">${esc(L(j.descricao))}</p>
        </article>`).join("")}
      </div>
      <h3 class="edu-title reveal">${esc(U("eduTitle"))}</h3>
      <div class="timeline edu">
        ${D.formacao.map((f) => `
        <article class="job reveal">
          <div class="job-role"><h3>${esc(L(f.curso))}</h3><p class="job-org">${esc(f.org)}</p></div>
          <p class="job-years">${years(f.anos)}</p>
          <div class="job-desc">${L(f.descricao) ? `<p>${esc(L(f.descricao))}</p>` : ""}${f.destaque ? `<p class="award">${esc(L(f.destaque))}</p>` : ""}</div>
        </article>`).join("")}
      </div>
      </div>
    </section>

    <section class="projects" id="projetos" data-avatar="0">
      <div class="projects-sticky">
        <div class="palco p-proj" aria-hidden="true"><i class="palco-i" data-clipe="apresentar" data-modo="armario" data-giro="0.15"></i></div>
        <header class="projects-head">
          <h2>${esc(pt[0])} <em>${esc(pt[1])}</em></h2>
          <div class="projects-progress">
            <span class="projects-count"><b data-counter>01</b> / ${String(D.projetos.length).padStart(2, "0")}</span>
            <span class="bar"><span class="bar-fill"></span></span>
          </div>
        </header>
        <div class="armario">
        <div class="armario-dentro"><span class="varao" aria-hidden="true"></span>
        <div class="projects-viewport"><div class="projects-track">
          ${D.projetos.map((p, i) => {
            const link = p.site || p.github;
            return `
          <div class="cabide"><span class="gancho" aria-hidden="true"></span>
          <article class="pcard">
            <a class="pthumb" style="--h:${[330, 20, 290, 350, 10, 320, 15, 280][i % 8]}" ${link ? `href="${esc(link)}" target="_blank" rel="noopener"` : ""}>
              ${p.imagem ? `<img src="${esc(p.imagem)}" alt="" loading="lazy" style="object-position:${esc(p.foco || "center")}" />` : `<span class="pthumb-emoji">${p.emoji}</span><span class="pthumb-title">${esc(L(p.titulo))}</span>`}
              ${link ? '<span class="pthumb-arrow" aria-hidden="true">↗</span>' : ""}
            </a>
            <p class="pnum">${String(i + 1).padStart(2, "0")}</p>
            <h3>${esc(L(p.titulo))}</h3>
            <p class="pcat">${esc(L(p.categoria))}</p>
            ${p.stats.length ? `<div class="pstats">${p.stats.map((s) => `<div><b>${esc(s[0])}</b><span>${esc(L(s[1]))}</span></div>`).join("")}</div>` : ""}
            <p class="pdesc">${esc(L(p.descricao))}</p>
            <h4>${esc(U("tech"))}</h4>
            <ul class="ptech">${techList(p.tech)}</ul>
            <div class="plinks">${p.site ? `<a href="${esc(p.site)}" target="_blank" rel="noopener">${esc(U("site"))}</a>` : ""}${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}</div>
          </article></div>`;
          }).join("")}
        </div></div>
        </div>
        <span class="porta esq" aria-hidden="true"><i></i></span><span class="porta dir" aria-hidden="true"><i></i></span>
        </div>
      </div>
    </section>

    <section class="certs fabric" id="conquistas" data-avatar="0">
      <div class="palco p-r" aria-hidden="true"><i class="palco-i" data-clipe="comemorar" data-modo="corpo" data-giro="-0.15"></i></div>
      <h2 class="center-title reveal">${esc(cert[0])} <em>&amp;</em><br />${esc(cert[1])}</h2>
      <div class="numbers reveal">${D.numeros.map((n) => `<div class="num"><p class="num-val"><b data-count="${n.valor}">0</b>${esc(n.sufixo)}</p><p class="num-label">${esc(L(n.label))}</p></div>`).join("")}</div>
      <div class="cert-grid">
        ${D.certificados.map((g) => `
        <article class="cert reveal">
          ${corners}
          <header class="cert-top"><span class="cert-ico" aria-hidden="true">${g.icone || "✦"}</span><div><h3>${esc(L(g.grupo))}</h3><p class="cert-issuer">${esc(g.emissor)}</p></div><p class="cert-count">${g.itens.length}</p></header>
          <ul class="cert-chips">${g.itens.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </article>`).join("")}
      </div>
    </section>

    <section class="stack-section" id="tecnologias" data-avatar="0.3">
      <div class="palco p-l" aria-hidden="true"><i class="palco-i" data-clipe="apresentar" data-modo="corpo" data-giro="0.1"></i></div>
      <h2 class="center-title upper reveal">${esc(U("stackTitle"))}</h2>
      <p class="script-label center reveal">${esc(U("stackSub"))}</p>
      <ul class="tech-grid reveal">${D.tecnologias.map((k, i) => { const [n, src] = tech(k); return `<li style="--i:${i}"><span class="tech-bubble"><img src="${src}" alt="" loading="lazy" /></span><span>${esc(n)}</span></li>`; }).join("")}</ul>
    </section>

    <section class="contact" id="contato" data-avatar="1">
      <div class="cartoes">
        ${[["github", D.github, "AnaBia-Kurihara", "GitHub"], ["linkedin", D.linkedin, "ana-beatriz-de-oliveira-kurihara", "LinkedIn"]].map(([k, url, nome, rede]) => `
        <a class="cartao" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${rede}: ${nome}">
          <img src="assets/contato/${k}.jpg" alt="" width="1000" height="565" />
          <span class="cartao-leg"><b>${rede}</b><span>${nome}</span><i aria-hidden="true">↗</i></span>
        </a>`).join("")}
      </div>
      <h2 class="contact-title reveal">${esc(U("contact"))}</h2>
      <div class="contact-grid reveal">
        <div class="palco p-contato" aria-hidden="true"><i class="palco-i" data-clipe="despedida" data-modo="setas" data-giro="-0.1"></i></div>
        <div class="contact-col">
          <h4>Email</h4>
          <button class="contact-value" data-copy-email>${esc(D.email)}</button>
          <h4>${esc(U("location"))}</h4>
          <p class="contact-value">${esc(U("city"))}</p>
        </div>
        <div class="contact-col">
          <h4>Social</h4>
          <a class="arrow-link" data-seta href="${esc(D.github)}" target="_blank" rel="noopener">GitHub</a>
          <a class="arrow-link" data-seta href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
          <a class="arrow-link" href="mailto:${esc(D.email)}">Email</a>
        </div>
        <div class="contact-col signature">
          <p class="sig-by">${esc(U("by"))}</p>
          <p class="sig-name">${esc(D.apelido)}</p>
          <p class="copy">© ${new Date().getFullYear()}</p>
        </div>
      </div>
    </section>`;
  }

  /* =========================================================
     Render + ligações (refeito ao trocar de idioma)
     ========================================================= */
  const app = $("#app");
  let refs = {};
  const ids = ["sobre", "servicos", "carreira", "projetos", "contato"];

  function render() {
    root.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = `${D.apelido} Kurihara | ${U("pageTitle")}`;
    $("#logo").innerHTML = `${esc(D.iniciais)}<i>♡</i>`;
    $("#nav").innerHTML = U("nav").map((n, i) => `<a href="#${ids[i]}">${esc(n)}</a>`).join("");
    $("#modo-serio-texto").textContent = U("versaoPro");
    $("#modo-serio").setAttribute("aria-label", U("versaoPro"));
    $("#socials").innerHTML = `
      <a href="${esc(D.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICON.github}</a>
      <a href="${esc(D.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.linkedin}</a>
      <a href="mailto:${esc(D.email)}" aria-label="Email">${ICON.mail}</a>`;
    $$(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    app.innerHTML = html();
    bind();
  }

  function bind() {
    // menu (mobile)
    $$(".nav a").forEach((a) => a.addEventListener("click", () => { document.body.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", false); }));

    // acordeão: abre ao passar o mouse (e no toque/teclado, ao clicar); um aberto por vez
    const abrirSvc = (card, open) => $$(".svc").forEach((c) => {
      const on = c === card ? open : open ? false : c.classList.contains("open");
      c.classList.toggle("open", on);
      $(".svc-head", c).setAttribute("aria-expanded", on);
    });
    $$(".svc").forEach((card) => {
      $(".svc-head", card).addEventListener("click", () => abrirSvc(card, !card.classList.contains("open")));
      card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") abrirSvc(card, true); });
    });

    // certificados
    $$(".cert-more").forEach((b) =>
      b.addEventListener("click", () => {
        const open = b.previousElementSibling.classList.toggle("expanded");
        b.textContent = U("seeAll")[open ? 1 : 0];
      })
    );

    // copiar e-mail
    $$("[data-copy-email]").forEach((b) =>
      b.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(D.email);
          showToast(U("copied"));
        } catch (e) { location.href = "mailto:" + D.email; }
      })
    );

    // revelar
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        $$("[data-count]", e.target).forEach(countUp);
        io.unobserve(e.target);
      }),
      { threshold: 0.12 }
    );
    $$(".reveal, .lang-row, .svc").forEach((el) => io.observe(el));

    refs = {
      sections: $$("main section"),
      about: $(".about"),
      words: $$(".about-text .w"),
      services: $(".services"),
      palcos: $$("main section").map((x) => [x, $(".palco-i", x)]),
      jobs: $$(".trilho .job"),
      armario: $(".armario"),
      cartoes: $$(".cartao"), setas: $$("[data-seta]"),
      projects: $(".projects"),
      track: $(".projects-track"),
      pview: $(".projects-viewport"),
      counter: $("[data-counter]"),
      barFill: $(".projects .bar-fill"),
      cards: $$(".pcard"),
      navLinks: $$(".nav a"),
      deskStage: $(".desk-stage"),
    };
    litAnt = -1;
    sizeProjects();
  }

  // escreve um estilo só quando o valor muda: evita o navegador recalcular a página a cada quadro
  const escritos = new WeakMap();
  function css(el, prop, val) {
    let m = escritos.get(el);
    if (!m) escritos.set(el, (m = {}));
    if (m[prop] === val) return;
    m[prop] = val;
    if (prop.startsWith("--")) el.style.setProperty(prop, val);
    else if (prop === "text") el.textContent = val;
    else el.style[prop] = val;
  }
  let litAnt = -1;

  const toast = $(".toast");
  let toastT;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("show"), 2200);
  }
  function countUp(el) {
    const end = +el.dataset.count;
    if (reduced) return (el.textContent = end);
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- tema ---------- */
  const root = document.documentElement;
  const savedTheme = store.get("theme-v3");
  if (savedTheme) root.dataset.theme = savedTheme;
  $(".theme-toggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("theme-v3", root.dataset.theme);
  });

  /* ---------- menu ---------- */
  const menuBtn = $(".menu-btn");
  menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", document.body.classList.toggle("menu-open")));

  /* ---------- troca de idioma com cortina ---------- */
  const curtain = $(".lang-curtain");
  $$(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      const next = b.dataset.lang;
      const swap = () => {
        const y = scrollY;
        lang = next;
        store.set("lang", lang);
        render();
        scrollTo(0, y);
      };
      if (reduced) return swap();
      curtain.classList.remove("run");
      void curtain.offsetWidth;
      curtain.classList.add("run");
      setTimeout(swap, 380);
    })
  );

  /* =========================================================
     Projetos: carrossel horizontal guiado pela rolagem
     ========================================================= */
  let trackDist = 0;
  const horizontal = () => !mobileMQ.matches && !reduced;
  function sizeProjects() {
    if (!refs.projects) return;
    if (!horizontal()) { refs.projects.style.height = ""; refs.track.style.transform = ""; return; }
    trackDist = Math.max(0, refs.track.scrollWidth - refs.pview.clientWidth);
    refs.projects.style.height = innerHeight + abreDist() + trackDist + "px";
  }
  // trecho de rolagem em que a boneca vai até o armário, abre e volta
  function abreDist() { return innerHeight * 1.3; }

  /* =========================================================
     Avatar: segue o cursor + coreografia da rolagem
     ========================================================= */
  const avatar = $(".avatar"), move = $(".avatar-move"), tiltEl = $(".avatar-tilt");
  const [IMG_W, IMG_H] = D.rig.size || [543, 1825];
  const RATIO = IMG_W / IMG_H;
  $$(".avatar-rig, .avatar-fallback").forEach((el) => (el.style.aspectRatio = `${IMG_W} / ${IMG_H}`));
  // boneca 2D: só é montada se a 3D não puder ser usada (economiza o download e o recorte da imagem)
  let rig = null;
  function usar2D() {
    if (rig) return;
    document.body.classList.remove("wait-3d");
    $(".avatar-fallback").src = D.boneca;
    rig = new DollRig($(".avatar-rig"), D.boneca, D.rig);
    if (rig.failed) { $(".avatar-rig").hidden = true; $(".avatar-fallback").hidden = false; }
  }

  // corações que sobem quando ela manda beijo
  function coracoes(x, y, escala) {
    if (reduced) return;
    for (let i = 0; i < 9; i++) {
      const c = document.createElement("span");
      c.className = "coracao";
      c.textContent = "♥";
      c.style.cssText = `left:${x}px;top:${y}px;--x:${(Math.random() - 0.35) * escala * 0.5}px;--y:${-escala * (0.35 + Math.random() * 0.45)}px;--r:${(Math.random() - 0.5) * 60}deg;font-size:${escala * (0.03 + Math.random() * 0.045)}px;animation-delay:${i * 0.09}s;color:${["var(--accent)", "#e0607f", "var(--accent-2)"][i % 3]}`;
      c.addEventListener("animationend", () => c.remove());
      document.body.appendChild(c);
    }
  }

  // ---------- modelo 3D (opcional) ----------
  let avatar3d = null;
  if (D.modelo3d) {
    document.body.classList.add("wait-3d");
    const s = document.createElement("script");
    s.type = "module";
    s.onerror = usar2D;
    s.src = "js/avatar3d.js?v=23";
    document.body.appendChild(s);
    const start = async () => {
      try {
        avatar3d = await window.Avatar3D.create($(".avatar"), D.modelo3d, { reduced, aoBeijar: coracoes });
        document.body.classList.add("has-3d");
      } catch (e) {
        console.warn("Modelo 3D não carregou, usando a boneca 2D:", e);
        usar2D();
      }
    };
    if (window.Avatar3D) start(); else addEventListener("avatar3d-ready", start, { once: true });
  } else usar2D();

  // estado do olhar
  const pointer = { x: 0, y: 0 };
  const cartaoT = [-1, -1]; // quando cada cartão das redes saiu da seta
  const headLook = { x: 0, y: 0 }, eyeLook = { x: 0, y: 0 }, wander = { x: 0, y: 0 };
  let lastMove = -1e9, nextWander = 0, nextBlink = performance.now() + 1800, blinkStart = -1, doubleBlink = false;
  let lastY = scrollY, scrollVel = 0, lean = 0;
  const setPointer = (x, y) => { pointer.x = x; pointer.y = y; lastMove = performance.now(); };
  addEventListener("pointermove", (e) => setPointer(e.clientX, e.clientY));
  addEventListener("touchmove", (e) => e.touches[0] && setPointer(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  const cur = { h: 0, top: 0, x: 0.5, op: 1, z: 0 };
  let firstFrame = true;

  /* =========================================================
     Loop
     ========================================================= */
  const bar = $(".progress span");
  let lastT = performance.now();

  function frame(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const vw = innerWidth, vh = innerHeight, y = scrollY, mob = mobileMQ.matches;
    if (!refs.about) return requestAnimationFrame(frame);

    css(bar, "transform", `scaleX(${(y / Math.max(1, root.scrollHeight - vh)).toFixed(4)})`);
    document.body.classList.toggle("scrolled", y > 30);
    css(root, "--hero-out", clamp(y / (vh * 0.45)).toFixed(3)); // na raiz: só reescreve enquanto a capa sai

    // Sobre: palavras acendem
    const ar = refs.about.getBoundingClientRect();
    const ap = reduced ? 1 : clamp((vh * 0.7 - ar.top) / Math.max(1, ar.height - vh * 0.7));
    const lit = Math.round(ap * refs.words.length * 1.15);
    if (lit !== litAnt) { refs.words.forEach((w, i) => w.classList.toggle("lit", i < lit)); litAnt = lit; }

    // projetos
    let qArm = 1; // 0 = armário fechado · 1 = aberto e a boneca de volta ao lado
    if (horizontal()) {
      const pr = refs.projects.getBoundingClientRect();
      qArm = clamp(-pr.top / abreDist());
      const p = clamp((-pr.top - abreDist()) / Math.max(1, trackDist));
      if (pr.top < vh && pr.bottom > 0) { // só mexe nos cabides com a seção na tela
        css(refs.track, "--bal", `${clamp(-scrollVel / 350, -7, 7).toFixed(1)}deg`); // cabides balançam
        css(refs.track, "transform", `translate3d(${(-p * trackDist).toFixed(1)}px,0,0)`);
      }
      css(refs.barFill, "transform", `scaleX(${p.toFixed(4)})`);
      css(refs.counter, "text", String(Math.min(refs.cards.length, Math.floor(p * (refs.cards.length - 0.01)) + 1)).padStart(2, "0"));
    } else {
      const p = clamp(refs.pview.scrollLeft / Math.max(1, refs.pview.scrollWidth - refs.pview.clientWidth));
      css(refs.barFill, "transform", `scaleX(${p.toFixed(4)})`);
      css(refs.counter, "text", String(Math.min(refs.cards.length, Math.round(p * (refs.cards.length - 1)) + 1)).padStart(2, "0"));
    }

    if (mob && !reduced) qArm = clamp((vh * 0.75 - refs.armario.getBoundingClientRect().top) / (vh * 0.6));
    css(refs.armario, "--abre", ease(clamp((qArm - 0.4) / 0.28)).toFixed(3));

    const arm = refs.projects.getBoundingClientRect();
    document.body.classList.toggle("armario-aberto", qArm > 0.45 && arm.top < 0 && arm.bottom > vh * 0.6); // a porta cobre os ícones laterais

    // cena da mesa
    const sr = refs.services.getBoundingClientRect();
    let sp = clamp((vh * 0.35 - sr.top) / Math.max(1, sr.height - vh * 1.1));
    if (mob) { const dr = refs.deskStage.getBoundingClientRect(); sp = clamp((vh * 0.9 - dr.top) / Math.max(1, vh * 0.9)); }

    // menu ativo e opacidade do avatar: uma leitura de posição por seção
    let active = "", op = 1;
    const secTop = refs.sections.map((s) => s.getBoundingClientRect());
    refs.sections.forEach((s, i) => {
      const r = secTop[i];
      if (r.top < vh * 0.45) active = s.id;
      if (r.top < vh * 0.55 && r.bottom > vh * 0.55) op = parseFloat(s.dataset.avatar); // data-avatar da seção no meio da tela
    });
    refs.navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + active));

    /* ---------- avatar ---------- */
    if (mob && !["inicio", "sobre", "contato"].includes(active || "inicio")) op = 0;
    if (mob && active === "sobre") op = 0.25;

    // hero → "Sobre": a câmera aproxima e a boneca vai para a esquerda
    const z = sr.top > vh * 0.5 ? ease(clamp(y / Math.max(1, refs.about.offsetTop))) : 0;
    const bust = { h: vh * (mob ? 1.45 : 1.95), top: vh * (mob ? 0.3 : 0.12), x: 0.5 };
    const close = { h: vh * (mob ? 2.2 : 3.3), top: vh * (mob ? 0.12 : 0.04), x: mob ? 0.5 : 0.27 };
    const tH = lerp(bust.h, close.h, z), tTop = lerp(bust.top, close.top, z), tX = lerp(bust.x, close.x, z);
    const k = firstFrame || reduced ? 1e3 : op > cur.op + 0.5 ? 1e3 : 5.5;
    cur.h = damp(cur.h, tH, k, dt);
    cur.top = damp(cur.top, tTop, k, dt);
    cur.x = damp(cur.x, tX, k, dt);
    cur.op = damp(cur.op, op, 6, dt);
    cur.z = damp(cur.z, z, k, dt);
    firstFrame = false;

    const w = cur.h * RATIO;
    if (!avatar3d) { // a boneca 2D (reserva) é posicionada pelo CSS; a 3D desenha no próprio canvas
      css(move, "transform", `translate3d(${(cur.x * vw - w / 2).toFixed(1)}px, ${cur.top.toFixed(1)}px, 0)`);
      css(move, "width", w.toFixed(1) + "px");
      css(move, "height", cur.h.toFixed(1) + "px");
    }
    css(avatar, "opacity", avatar3d ? "1" : cur.op.toFixed(3));

    /* ---------- olhar: cabeça e olhos seguem o cursor ---------- */
    // velocidade da rolagem (ela "acompanha" o site com o olhar e o corpo)
    const vel = (y - lastY) / Math.max(dt, 0.001);
    lastY = y;
    scrollVel = damp(scrollVel, clamp(vel, -4000, 4000), 6, dt);

    // posição da cabeça na tela
    const left = cur.x * vw - w / 2;
    const c3 = avatar3d && avatar3d.cabeca();
    const hx = c3 ? c3.x : left + (D.rig.head[0] / IMG_W) * w;
    const hy = c3 ? c3.y : cur.top + (D.rig.face[1] / IMG_H) * cur.h;

    let tx, ty;
    const idle = now - lastMove > 2600 || reduced;
    if (!idle) {
      tx = clamp((pointer.x - hx) / (vw * 0.38), -1, 1);
      ty = clamp((pointer.y - hy) / (vh * 0.42), -1, 1);
    } else {
      // parada: olha em volta de vez em quando
      if (now > nextWander) {
        wander.x = (Math.random() * 2 - 1) * 0.45;
        wander.y = (Math.random() * 2 - 1) * 0.25;
        nextWander = now + 1400 + Math.random() * 2200;
      }
      tx = wander.x; ty = wander.y;
    }
    ty = clamp(ty + scrollVel / 5000, -1, 1); // olha para onde a página vai

    // olhos chegam primeiro, a cabeça acompanha com inércia
    eyeLook.x = damp(eyeLook.x, tx, 18, dt);
    eyeLook.y = damp(eyeLook.y, ty, 18, dt);
    headLook.x = damp(headLook.x, tx * 0.9, 4.2, dt);
    headLook.y = damp(headLook.y, ty * 0.8, 4.2, dt);

    // piscadas naturais (às vezes duas seguidas)
    let blink = 0;
    if (!reduced) {
      if (blinkStart < 0 && now > nextBlink) { blinkStart = now; doubleBlink = Math.random() < 0.2; }
      if (blinkStart >= 0) {
        const bt = (now - blinkStart) / 150;
        if (bt < 1) blink = Math.sin(bt * Math.PI);
        else if (doubleBlink && bt < 2.2) blink = bt > 1.2 ? Math.sin((bt - 1.2) * Math.PI) : 0;
        else { blinkStart = -1; nextBlink = now + 2200 + Math.random() * 3800; }
      }
    }

    // fim do site: cada seta tocada solta o cartão da rede social
    const noFim = scrollY + vh > document.documentElement.scrollHeight - 40;
    const toques = avatar3d ? avatar3d.toques() : noFim ? 2 : 0;
    refs.cartoes.forEach((c, i) => {
      // sai da seta, fica um tempinho à mostra e volta para dentro dela
      if (i >= toques) cartaoT[i] = -1;
      else if (cartaoT[i] < 0) cartaoT[i] = now;
      const vista = cartaoT[i] >= 0 && now - cartaoT[i] < 4800;
      // depois disso, passar o mouse (ou o foco) na seta mostra o cartão de novo
      const abre = vista || refs.setas[i].matches(":hover, :focus-visible") || (c.classList.contains("aberto") && c.matches(":hover, :focus-visible"));
      if (abre === c.classList.contains("aberto")) return;
      const f = refs.setas[i].getBoundingClientRect(), r = c.parentElement.getBoundingClientRect(); // origem: a pontinha da seta
      c.style.setProperty("--dx", `${f.right - r.left - c.offsetLeft - c.offsetWidth / 2}px`);
      c.style.setProperty("--dy", `${f.top + f.height / 2 - r.top - c.offsetTop - c.offsetHeight / 2}px`);
      if (abre) void c.offsetWidth; // aplica a origem antes de animar
      c.classList.toggle("aberto", abre); refs.setas[i].classList.toggle("tocada", abre);
    });

    if (/[?&]rig=blink/.test(location.search)) blink = 1; // teste da piscada
    if (avatar3d) {
      // trajetória: acende a experiência por onde a boneca está passando
      const cb = avatar3d.cabeca(), cy = cb.y + cb.r;
      const cr = secTop[refs.sections.findIndex((s) => s.id === "carreira")];
      if (cr && cr.top < vh && cr.bottom > 0) refs.jobs.forEach((j) => { const r = j.getBoundingClientRect(); j.classList.toggle("ativo", cy > r.top - 20 && cy < r.bottom + 20); });
      // palco da seção que ocupa o meio da tela
      let el = refs.palcos[0][1], secao = "inicio";
      refs.palcos.forEach(([x, p], i) => { if (p && secTop[i].top < vh * 0.55) { el = p; secao = x.id; } });
      avatar3d.update({ dt, look: headLook, eye: eyeLook, blink, el, mobile: mob, progresso: secao === "servicos" ? sp : secao === "projetos" ? qArm : secao === "contato" && noFim ? 1 : 0 });
    }
    else if (rig) {
      rig.render({ head: [headLook.x, headLook.y], eye: [eyeLook.x, eyeLook.y], blink: Math.min(1, blink * 1.1) });
      // corpo 2D: respira, balança de leve e inclina com a rolagem
      lean = damp(lean, clamp(scrollVel / 3000, -1, 1), 5, dt);
      const breath = reduced ? 0 : Math.sin(now / 900);
      const sway = reduced ? 0 : Math.sin(now / 2100) * 0.4;
      tiltEl.style.transform = `perspective(1600px) translate3d(${headLook.x * 6}px, ${breath * 2 + lean * 6}px, 0) rotateY(${headLook.x * 3}deg) rotate(${sway + lean * 1.2}deg) scale(${1 + breath * 0.004}, ${1 + breath * 0.006})`;
    }

    requestAnimationFrame(frame);
  }

  // clicar na boneca: ela reage
  addEventListener("click", (e) => {
    if (!avatar3d || e.target.closest("a, button")) return;
    const c = avatar3d.cabeca();
    if (Math.hypot(e.clientX - c.x, e.clientY - c.y) < c.r) avatar3d.reagir();
  });
  addEventListener("resize", sizeProjects);
  addEventListener("load", sizeProjects);
  mobileMQ.addEventListener("change", sizeProjects);

  /* ---------- rastro de brilhinhos ---------- */
  if (!reduced && matchMedia("(pointer: fine)").matches) {
    const glyphs = ["✦", "✧", "♡", "⋆"];
    let lastS = 0, live = 0;
    addEventListener("pointermove", (e) => {
      const t = performance.now();
      if (t - lastS < 55 || live > 22) return;
      lastS = t;
      const sp = document.createElement("span");
      sp.className = "sparkle";
      sp.textContent = glyphs[(Math.random() * glyphs.length) | 0];
      sp.style.left = e.clientX + "px";
      sp.style.top = e.clientY + "px";
      sp.style.setProperty("--dx", (Math.random() - 0.5) * 40 + "px");
      sp.style.setProperty("--s", 0.6 + Math.random() * 0.7);
      document.body.appendChild(sp);
      live++;
      sp.addEventListener("animationend", () => { sp.remove(); live--; });
    });
  }

  render();
  requestAnimationFrame(frame);
})();
