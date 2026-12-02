/* Vastuwalaa · brushed-gold compass (SVG), shared by the home tour and the calculator.
   Vastu.compass(el, { labels: true }) → { highlight(code|null), point(deg|null), settle() } */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const CODES = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  let uid = 0;

  const pt = (deg, r) => {
    const a = (deg * Math.PI) / 180;
    return [+(Math.sin(a) * r).toFixed(2), +(-Math.cos(a) * r).toFixed(2)];
  };
  const wedge = (c, r1, r2) => {
    const [a1, a2] = [c - 22.5, c + 22.5];
    const p1 = pt(a1, r2), p2 = pt(a2, r2), p3 = pt(a2, r1), p4 = pt(a1, r1);
    return `M${p1}A${r2} ${r2} 0 0 1 ${p2}L${p3}A${r1} ${r1} 0 0 0 ${p4}Z`;
  };
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent && parent.appendChild(n);
    return n;
  };

  function compass(host, opts = {}) {
    const id = `vw${++uid}`;
    const svg = el("svg", { viewBox: "-112 -122 224 234", class: "bussola-svg", role: "img", "aria-label": opts.label || "Vastu compass with North at the top" });
    const defs = el("defs", {}, svg);
    const g1 = el("linearGradient", { id: `${id}a`, x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
    [["0", "#F6E7C2"], [".35", "#D4AA55"], [".6", "#E9CF8E"], ["1", "#9A6828"]].forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g1));
    const g2 = el("radialGradient", { id: `${id}b`, cx: ".42", cy: ".38", r: ".75" }, defs);
    [["0", "#FFFDF6"], [".7", "#FBF0D6"], ["1", "#F2E0B6"]].forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g2));
    // brushed texture: fine concentric lines
    const brush = el("pattern", { id: `${id}c`, width: "3", height: "3", patternUnits: "userSpaceOnUse" }, defs);
    el("path", { d: "M0 1.5H3", stroke: "#fff", "stroke-opacity": ".18", "stroke-width": ".6" }, brush);

    el("circle", { r: 106, fill: `url(#${id}a)`, class: "b-aro" }, svg);
    el("circle", { r: 106, fill: `url(#${id}c)` }, svg);
    el("circle", { r: 95, fill: `url(#${id}b)`, stroke: "#9A6828", "stroke-opacity": ".55", "stroke-width": ".8" }, svg);

    const setores = {};
    const gs = el("g", { class: "b-setores" }, svg);
    CODES.forEach((c, i) => {
      setores[c] = el("path", { d: wedge(i * 45, 30, 88), class: "b-setor", "data-code": c }, gs);
    });

    // ticks every 5°, longer every 45°
    const gt = el("g", { stroke: "#9A6828", "stroke-linecap": "round" }, svg);
    for (let d = 0; d < 360; d += 5) {
      const longo = d % 45 === 0, medio = d % 15 === 0;
      const [x1, y1] = pt(d, 95), [x2, y2] = pt(d, longo ? 86 : medio ? 89.5 : 91.5);
      el("line", { x1, y1, x2, y2, "stroke-width": longo ? 1.4 : .6, "stroke-opacity": longo ? 1 : .7 }, gt);
    }
    // eight sector divisions (dashed, like a floor plan grid)
    const gd = el("g", { stroke: "#9A6828", "stroke-opacity": ".35", "stroke-width": ".5", "stroke-dasharray": "2 2.5" }, svg);
    for (let d = 22.5; d < 360; d += 45) {
      const [x1, y1] = pt(d, 30), [x2, y2] = pt(d, 88);
      el("line", { x1, y1, x2, y2 }, gd);
    }

    if (opts.labels !== false) {
      const gl = el("g", { class: "b-rotulos" }, svg);
      CODES.forEach((c, i) => {
        const [x, y] = pt(i * 45, 62);
        const t = el("text", { x, y, "text-anchor": "middle", "dominant-baseline": "central", class: c.length === 1 ? "b-card" : "b-inter" }, gl);
        t.textContent = c;
      });
    }

    // eight-point star
    const star = [];
    for (let k = 0; k < 16; k++) {
      const r = k % 4 === 0 ? 28 : k % 2 === 0 ? 17 : 7;
      star.push(pt(k * 22.5, r).join(","));
    }
    el("polygon", { points: star.join(" "), fill: `url(#${id}a)`, stroke: "#9A6828", "stroke-width": ".6" }, svg);

    // pointer (calculator)
    const ponteiro = el("g", { class: "b-ponteiro" }, svg);
    el("path", { d: "M0 -84 L5 -12 L0 -4 L-5 -12 Z", fill: "#39271B" }, ponteiro);
    el("path", { d: "M0 34 L3.5 10 L0 4 L-3.5 10 Z", fill: "#F2E0B6", stroke: "#9A6828", "stroke-width": ".5" }, ponteiro);

    el("circle", { r: 5, fill: "#39271B" }, svg);
    el("circle", { r: 2, fill: "#D4AA55" }, svg);

    // gold North marker
    const n = el("g", { class: "b-norte" }, svg);
    el("path", { d: "M0 -121 L9 -104 L-9 -104 Z", fill: "#D4AA55", stroke: "#9A6828", "stroke-width": "1" }, n);
    const nt = el("text", { x: 0, y: -108.5, "text-anchor": "middle", "dominant-baseline": "central", class: "b-n" }, n);
    nt.textContent = "N";

    host.appendChild(svg);

    return {
      svg,
      highlight(code) {
        for (const c of CODES) setores[c].classList.toggle("ativo", c === code);
        host.dataset.ativo = code || "";
      },
      point(deg) {
        if (deg == null || isNaN(deg)) { ponteiro.style.opacity = 0; return; }
        ponteiro.style.opacity = 1;
        ponteiro.style.transform = `rotate(${deg}deg)`;
      },
      settle() { host.classList.add("assentar"); },
    };
  }

  const setor = (deg) => CODES[Math.round((((deg % 360) + 360) % 360) / 45) % 8];

  window.Vastu = Object.assign(window.Vastu || {}, { compass, setor, CODES });
})();
