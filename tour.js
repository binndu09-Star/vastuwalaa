/* Vastuwalaa · compass-led home tour: hero compass, sticky tour compass, room guides */
(() => {
  const V = window.Vastu, D = window.VASTU_DATA;
  if (!V || !D) return;
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Every [data-bussola] becomes a compass with that sector highlighted
  const bussolas = new Map();
  document.querySelectorAll("[data-bussola]").forEach((host) => {
    const mini = host.classList.contains("mini-bussola") || host.classList.contains("faixa-simbolo");
    const b = V.compass(host, { labels: true });
    if (mini) b.svg.classList.add("bussola-svg--mini");
    if (host.classList.contains("mini-bussola") && D.direcoes[host.dataset.bussola]) {
      const leg = document.createElement("span");
      leg.className = "mini-legenda";
      leg.textContent = D.direcoes[host.dataset.bussola].nome;
      host.appendChild(leg);
    }
    b.point(null);
    b.highlight(host.dataset.bussola);
    bussolas.set(host, b);
  });

  // Hero: the dial spins in, the needle settles on North; while the film moves into the hall,
  // the highlight slides from North (entrance) to North-East (hall), handing over to the tour compass
  const heroi = document.querySelector(".bussola-heroi");
  const wrap = document.querySelector(".heroi-bussola-wrap");
  const cine = document.querySelector(".cine");
  if (heroi) {
    const bH = bussolas.get(heroi);
    bH && bH.point(0);
    const legenda = wrap && wrap.querySelector(".heroi-legenda");
    const mostrar = () => { wrap && wrap.classList.add("visivel"); heroi.classList.add("assentada"); };
    if (reduzir) mostrar(); else setTimeout(mostrar, 250);
    let fase = "N";
    const seguir = () => {
      if (!cine || !bH) return;
      const r = cine.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / ((cine.offsetHeight - innerHeight) || 1)));
      const nova = p > 0.62 ? "NE" : "N";
      if (nova !== fase) {
        fase = nova;
        bH.highlight(nova);
        if (legenda) {
          legenda.querySelector("b").textContent = nova === "N" ? "North" : "North-East";
          legenda.querySelector("span").textContent = nova === "N" ? "the entrance" : "the hall";
          legenda.classList.add("troca"); setTimeout(() => legenda.classList.remove("troca"), 450);
        }
      }
    };
    addEventListener("scroll", () => requestAnimationFrame(seguir), { passive: true });
    seguir();
  }

  // Tour: active room drives the sticky compass, caption, nav and lighting
  const tour = document.querySelector(".tour");
  const hostTour = document.querySelector(".bussola-tour");
  const bTour = hostTour && bussolas.get(hostTour);
  const salas = [...document.querySelectorAll(".sala")];
  const legSala = document.querySelector(".tour-sala"), legDir = document.querySelector(".tour-dir");
  const links = [...document.querySelectorAll(".tour-nav a")];

  const ativar = (sala) => {
    const code = sala.dataset.setor;
    bTour && bTour.highlight(code);
    if (legSala) legSala.textContent = sala.dataset.nome;
    if (legDir) legDir.textContent = D.direcoes[code].nome;
    tour.dataset.luz = sala.dataset.luz;
    links.forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === `#${sala.id}`));
    salas.forEach((s) => s.classList.toggle("ativa", s === sala));
  };
  if (tour && salas.length) {
    // The active room is the one crossing the middle of the screen (robust in both scroll directions)
    let atual = null, pedido = false;
    const verificar = () => {
      pedido = false;
      const meio = innerHeight * 0.5;
      let escolhida = salas[0];
      for (const s of salas) if (s.getBoundingClientRect().top <= meio) escolhida = s;
      if (escolhida !== atual) { atual = escolhida; ativar(escolhida); }
    };
    addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(verificar); } }, { passive: true });
    addEventListener("resize", verificar);
    verificar();
  }

  // Room guides in a native <dialog> (keyboard accessible, Esc closes)
  const dlg = document.querySelector("dialog.guia");
  const espacoDoGuia = { "hall-entrada": "entrance", "hall-assentos": "hall", "cozinha-direcao": "kitchen", "cozinha-fogao": "kitchen", "quarto-direcao": "bedroom", "quarto-cama": "bed" };
  let origem = null;
  if (dlg) {
    document.querySelectorAll("[data-guia]").forEach((btn) => btn.addEventListener("click", () => {
      const g = D.guias[btn.dataset.guia];
      if (!g) return;
      origem = btn;
      dlg.querySelector(".guia-sala").textContent = g.sala;
      dlg.querySelector("#guia-titulo").textContent = g.titulo;
      dlg.querySelector(".guia-texto").innerHTML = g.corpo.map((p) => `<p>${p}</p>`).join("");
      dlg.querySelector(".guia-calc").href = `vastu-calculator/index.html?space=${espacoDoGuia[btn.dataset.guia] || "entrance"}`;
      dlg.showModal();
    }));
    dlg.querySelector(".guia-fechar").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => origem && origem.focus());
  }
})();
