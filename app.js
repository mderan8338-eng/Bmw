(function () {
  const MODELS = window.MODELS;
  const $ = (s) => document.querySelector(s);
  const stage = $("#stage"), rail = $("#rail"), wrap = $("#carWrap");
  const angleIn = $("#angle"), angleOut = $("#angleOut"), tech = $("#tech");

  const PAINTS = [
    ["Alpine White", "#f2f2ef"],
    ["Black Sapphire", "#101722"],
    ["Mineral Grey", "#6d7075"],
    ["Portimao Blue", "#1f4e8c"],
    ["Melbourne Red", "#9b1c24"],
    ["Frozen Brilliant White", "#dfe3e8"]
  ];
  const BODY = { s: "Sedan", c: "Coupe / Convertible", u: "SUV / Crossover" };

  let fam = "All", cur = 0, angle = 0, spinning = false, dragging = false, lastX = 0;
  let paint = PAINTS[0][1];

  /* ---------- Vehicle SVG (stylised placeholder silhouette; swap for licensed renders) ---------- */
  const SEDAN = `<path class="body" d="M40 180 L60 140 Q80 118 130 112 L190 88 Q230 74 330 74 Q400 76 440 100 L500 124 Q545 134 560 160 L566 186 Q568 200 552 200 L40 200 Q36 200 40 180 Z"/>
    <path class="glass" d="M150 112 L200 92 Q235 84 330 84 Q380 86 420 104 L440 116 L150 116 Z"/>
    <path class="shine" d="M60 140 Q80 118 130 112 L560 160 L566 186 L40 180 Z"/>`;
  const SUV = `<path class="body" d="M40 190 L44 120 Q48 80 100 72 L420 66 Q470 66 500 100 L540 140 Q562 150 562 180 L562 200 L40 200 Z"/>
    <path class="glass" d="M110 92 L420 86 Q455 88 478 110 L500 128 L110 128 Z"/>
    <path class="shine" d="M44 120 Q48 80 100 72 L500 100 L540 140 L44 140 Z"/>`;
  const WHEELS = (x1, x2, r) => [x1, x2].map((x) =>
    `<circle class="wheel" cx="${x}" cy="200" r="${r}"/><circle class="rim" cx="${x}" cy="200" r="${r * 0.5}"/>`
  ).join("");

  function drawCar(m) {
    const suv = m.body === "u";
    $("#carBody").innerHTML = (suv ? SUV + WHEELS(150, 478, 34) : SEDAN + WHEELS(156, 476, 30));
    $("#car").style.setProperty("--paint", paint);
  }

  /* ---------- Rail & filters ---------- */
  function visible() { return fam === "All" ? MODELS : MODELS.filter((m) => m.fam === fam); }

  function renderRail() {
    rail.innerHTML = visible().map((m) => {
      const i = MODELS.indexOf(m);
      return `<button class="thumb${i === cur ? " on" : ""}" data-i="${i}"><b>${m.name}</b><span>${m.hp} hp</span></button>`;
    }).join("");
  }

  rail.addEventListener("click", (e) => {
    const b = e.target.closest(".thumb");
    if (b) select(+b.dataset.i);
  });

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll("#filters button").forEach((x) => x.classList.toggle("on", x === b));
    fam = b.dataset.fam;
    renderRail();
    select(MODELS.indexOf(visible()[0]));
  });

  /* ---------- Swatches ---------- */
  function renderSwatches() {
    $("#swatches").innerHTML = PAINTS.map(([name, hex]) =>
      `<button class="sw${hex === paint ? " on" : ""}" title="${name}" aria-label="${name}" data-hex="${hex}" data-name="${name}" style="background:${hex}"></button>`
    ).join("");
    const p = PAINTS.find((x) => x[1] === paint);
    $("#paintName").textContent = p ? p[0] + " (approximate render colour)" : "";
  }
  $("#swatches").addEventListener("click", (e) => {
    const b = e.target.closest(".sw");
    if (!b) return;
    paint = b.dataset.hex;
    $("#car").style.setProperty("--paint", paint);
    renderSwatches();
  });

  /* ---------- Angle / 360 spin / drag ---------- */
  function wrapAngle(a) { return ((((a + 180) % 360) + 360) % 360) - 180; }
  function setAngle(a) {
    angle = wrapAngle(a);
    wrap.style.transform = `perspective(1400px) rotateY(${angle}deg)`;
    angleIn.value = Math.round(angle);
    angleOut.textContent = Math.round(angle) + "°";
  }
  angleIn.addEventListener("input", (e) => setAngle(+e.target.value));

  $("#spin").addEventListener("click", (e) => {
    spinning = !spinning;
    e.currentTarget.textContent = spinning ? "Stop spin" : "Auto spin";
    e.currentTarget.classList.toggle("primary", spinning);
  });

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button,input,.thumb,.sw,#tech")) return;
    dragging = true; lastX = e.clientX; spinning = false;
    $("#spin").textContent = "Auto spin";
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    setAngle(angle + (e.clientX - lastX) * 0.4);
    lastX = e.clientX;
  });
  window.addEventListener("pointerup", () => { dragging = false; });

  (function loop() {
    if (spinning && !dragging) setAngle(angle + 0.6);
    requestAnimationFrame(loop);
  })();

  /* ---------- Details / engine table ---------- */
  function renderTech(m) {
    const rows = [
      ["Model", m.name],
      ["Family", window.FAMILY_NAMES[m.fam]],
      ["Body", BODY[m.body]],
      ["Engine / powertrain", m.eng],
      ["Power", m.hp + " hp"],
      ["Torque", m.nm + " lb-ft"],
      ["Transmission", m.trans],
      ["Drivetrain", m.drive]
    ];
    $("#techTable").innerHTML = rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("");
  }
  $("#details").addEventListener("click", () => {
    const open = tech.classList.toggle("open");
    if (open) tech.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Model switch with animated transition ---------- */
  function render(m) {
    cur = MODELS.indexOf(m);
    document.documentElement.style.setProperty("--accent", m.accent);
    $("#famLabel").textContent = window.FAMILY_NAMES[m.fam];
    $("#name").textContent = m.name;
    $("#tag").textContent = BODY[m.body] + " · " + m.eng;
    $("#hp").textContent = m.hp + " hp";
    $("#nm").textContent = m.nm + " lb-ft";
    const big = $("#bigword");
    big.textContent = m.name.split(" ")[0];
    big.classList.remove("in"); void big.offsetWidth; big.classList.add("in");
    drawCar(m);
    renderTech(m);
    renderSwatches();
    renderRail();
    setAngle(angle);
  }

  function select(i) {
    if (i < 0 || i === cur) return;
    stage.classList.add("swap");
    setTimeout(() => { render(MODELS[i]); stage.classList.remove("swap"); }, 380);
  }

  /* ---------- Init ---------- */
  const intro = $("#intro");
  const hideIntro = () => intro.classList.add("done");
  intro.addEventListener("click", hideIntro);
  setTimeout(hideIntro, 2200);

  render(MODELS[0]);
  renderRail();
  setAngle(0);
  document.querySelector(".stage").classList.remove("swap");
})();
