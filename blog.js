/* Vastuwalaa · blog tools.
   [data-planta="kitchen|bedroom|hall"]: tap where the room sits on a 3×3 plan (North up).
   [data-planta="bed"]: tap the direction your head points; the centre shows a bed. */
(() => {
  const D = window.VASTU_DATA;
  if (!D) return;
  const ordem = ["NW", "N", "NE", "W", "C", "E", "SW", "S", "SE"];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.querySelectorAll("[data-planta]").forEach((host, n) => {
    const espaco = host.dataset.planta;
    const e = D.espacos[espaco];
    if (!e) return;
    const cama = espaco === "bed";
    const id = `pl${n}`;

    host.classList.add("planta");
    host.innerHTML = `
      <div class="planta-grade" role="group" aria-label="${cama ? "Directions around the bed, North at the top" : "Floor plan divided into nine zones, North at the top"}">
        <span class="planta-norte" aria-hidden="true">N ▲</span>
        ${ordem.map((c) => c === "C"
          ? (cama
              ? `<div class="planta-centro planta-cama" aria-hidden="true"><span></span></div>`
              : `<button type="button" class="planta-zona planta-centro" data-c="C" aria-pressed="false">Centre<small>Brahmasthan</small></button>`)
          : `<button type="button" class="planta-zona" data-c="${c}" aria-pressed="false">${c}<small>${D.direcoes[c].nome}</small></button>`).join("")}
      </div>
      <div class="planta-resultado" id="${id}" aria-live="polite">
        <p class="planta-dica">${cama ? "Tap the direction your head points while you sleep." : `Tap the zone where your ${espaco === "hall" ? "hall" : espaco} sits, measured from the centre of the plan.`}</p>
      </div>`;

    const res = host.querySelector(".planta-resultado");
    host.querySelectorAll(".planta-zona").forEach((b) => b.addEventListener("click", () => {
      host.querySelectorAll(".planta-zona").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const c = b.dataset.c;
      const [tom, texto] = c === "C" ? D.brahmasthan.leituras[espaco] : e.leituras[c];
      const nome = c === "C" ? D.brahmasthan.nome : `${D.direcoes[c].nome} · ${D.direcoes[c].sanscrito}`;
      const nota = c === "C" ? D.brahmasthan.nota : D.direcoes[c].nota;
      res.dataset.tom = tom;
      res.innerHTML = `
        <p class="planta-dir">${esc(cama ? "Head towards " : "")}${esc(nome)}</p>
        <span class="calc-tom">${esc(D.tons[tom])}</span>
        <p class="calc-nota">${esc(nota.charAt(0).toUpperCase() + nota.slice(1))}.</p>
        <p class="planta-texto">${esc(texto)}</p>`;
    }));
  });
})();
