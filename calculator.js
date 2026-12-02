/* Vastuwalaa · direction calculator. Renders into every [data-calculadora] element.
   Optional attribute data-espaco="entrance|hall|kitchen|bedroom|bed"; ?space= in the URL wins. */
(() => {
  const D = window.VASTU_DATA, V = window.Vastu, S = window.SITE || {};
  if (!D || !V) return;
  const ordem = ["entrance", "hall", "kitchen", "bedroom", "bed"];
  let n = 0;

  const waLink = () => {
    const num = String((S.whatsapp && S.whatsapp.numero) || "").replace(/\D/g, "");
    const msg = (S.whatsapp && S.whatsapp.mensagemCalculadora) || "Hi Tusharr, I used the Vastuwalaa calculator and would like to discuss my space.";
    return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  };

  function montar(host) {
    const id = `calc${++n}`;
    const daUrl = new URLSearchParams(location.search).get("space");
    let espaco = ordem.includes(daUrl) ? daUrl : (ordem.includes(host.dataset.espaco) ? host.dataset.espaco : "entrance");

    host.classList.add("calc");
    host.innerHTML = `
      <div class="calc-bussola"></div>
      <div class="calc-painel">
        <div class="campo">
          <label for="${id}-esp">What are you checking?</label>
          <select id="${id}-esp">${ordem.map((k) => `<option value="${k}">${D.espacos[k].rotulo}</option>`).join("")}</select>
        </div>
        <p class="calc-medir" id="${id}-medir"></p>
        <div class="campo">
          <label for="${id}-graus"><span class="calc-pergunta"></span> <span class="calc-unid">(0–359°)</span></label>
          <div class="calc-entrada">
            <input id="${id}-graus" type="number" inputmode="decimal" min="0" max="359.9" step="any" placeholder="e.g. 135" aria-describedby="${id}-medir">
            <input id="${id}-faixa" type="range" min="0" max="359" step="1" value="0" aria-label="Bearing slider in degrees">
          </div>
        </div>
        <div class="calc-resultado" aria-live="polite" hidden>
          <p class="calc-direcao"></p>
          <span class="calc-tom"></span>
          <p class="calc-nota"></p>
          <p class="calc-texto"></p>
          <div class="calc-acoes">
            <button type="button" class="botao botao--linha calc-outro">Check another space</button>
            <a class="botao calc-whats" target="_blank" rel="noopener">Discuss My Space with Tusharr</a>
          </div>
        </div>
        <p class="calc-aviso">${D.status === "draft" ? "Draft guidance pending Tusharr's confirmation. " : ""}This gives a general, traditional reading of one direction. A full review looks at the whole plan together.</p>
      </div>`;

    const bus = V.compass(host.querySelector(".calc-bussola"), { label: "Compass showing the direction you entered" });
    const sel = host.querySelector("select"), num = host.querySelector(`#${id}-graus`), faixa = host.querySelector(`#${id}-faixa`);
    const res = host.querySelector(".calc-resultado"), medir = host.querySelector(".calc-medir"), perg = host.querySelector(".calc-pergunta");
    host.querySelector(".calc-whats").href = waLink();
    sel.value = espaco;

    const mostrar = () => {
      const e = D.espacos[sel.value];
      medir.textContent = e.medir;
      perg.textContent = e.pergunta;
      const v = parseFloat(String(num.value).replace(",", "."));
      if (num.value === "" || isNaN(v)) {
        res.hidden = true; bus.point(null); bus.highlight(null); return;
      }
      const deg = ((v % 360) + 360) % 360;
      const code = V.setor(deg);
      const dir = D.direcoes[code], [tom, texto] = e.leituras[code];
      bus.point(deg); bus.highlight(code);
      res.hidden = false;
      res.dataset.tom = tom;
      res.querySelector(".calc-direcao").innerHTML = `<strong>${dir.nome}</strong> <span>${dir.sanscrito} · ${Math.round(deg)}°</span>`;
      res.querySelector(".calc-tom").textContent = D.tons[tom];
      res.querySelector(".calc-nota").textContent = `${dir.nome}: ${dir.nota}`;
      res.querySelector(".calc-texto").textContent = texto;
    };

    sel.addEventListener("change", mostrar);
    num.addEventListener("input", () => { const v = parseFloat(num.value); if (!isNaN(v)) faixa.value = Math.round(((v % 360) + 360) % 360); mostrar(); });
    faixa.addEventListener("input", () => { num.value = faixa.value; mostrar(); });
    host.querySelector(".calc-outro").addEventListener("click", () => {
      num.value = ""; faixa.value = 0; mostrar(); sel.focus();
    });
    mostrar();
    return { escolher(k) { if (ordem.includes(k)) { sel.value = k; mostrar(); } } };
  }

  window.Vastu.calculadoras = [...document.querySelectorAll("[data-calculadora]")].map(montar);
})();
