(() => {
  const KEY = "tourmood-favoritos";
  const defaults = ["el-tunco", "lago-coatepeque", "ataco"];
  const getFavorites = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(stored) ? stored : defaults;
    } catch { return defaults; }
  };
  let favorites = getFavorites();
  const saveFavorites = () => localStorage.setItem(KEY, JSON.stringify(favorites));
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const money = (value) => new Intl.NumberFormat("es-SV", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
  const toneClass = (humor) => ({ Ola: "etiqueta-fuego", Altura: "etiqueta-verde", Pueblo: "etiqueta-oro", Memoria: "" }[humor] || "");
  const legacyAnchors = { "lago-coatepeque": "coatepeque", "volcan-santa-ana": "santa-ana", "el-boqueron": "boqueron", "ruta-flores": "ruta", "joya-ceren": "ceren" };
  const card = (place) => `<article id="${legacyAnchors[place.id] || place.id}" class="tarjeta destino-card" data-reveal>
    <img class="destino-imagen" src="${place.imagen}" alt="Ilustración de ${escapeHtml(place.nombre)}">
    <p class="etiquetas"><span class="etiqueta">${escapeHtml(place.departamento)}</span><span class="etiqueta ${toneClass(place.humor)}">${escapeHtml(place.tipo)}</span></p>
    <h3>${escapeHtml(place.nombre)}</h3><p>${escapeHtml(place.descripcion)}</p>
    <p class="costo">Desde ${money(place.costo)} por persona / día</p>
    <div class="acciones-card"><a class="boton" href="lugar.html?id=${encodeURIComponent(place.id)}">Ver ficha</a>
    <button class="favorito-btn ${favorites.includes(place.id) ? "guardado" : ""}" type="button" data-favorite="${place.id}" aria-label="${favorites.includes(place.id) ? "Quitar de" : "Agregar a"} favoritos" aria-pressed="${favorites.includes(place.id)}">${favorites.includes(place.id) ? "♥" : "♡"}</button></div>
  </article>`;
  const setupMenu = () => {
    const nav = document.querySelector("#menu nav");
    if (!nav) return;
    const button = document.createElement("button");
    button.className = "menu-toggle"; button.type = "button"; button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "site-navigation"); button.textContent = "☰ Menú";
    nav.id = "site-navigation"; nav.parentElement.insertBefore(button, nav);
    button.addEventListener("click", () => { const open = button.getAttribute("aria-expanded") !== "true"; button.setAttribute("aria-expanded", String(open)); nav.classList.toggle("menu-abierto", open); });
  };
  const observeCards = () => {
    document.querySelectorAll(".tarjeta:not([data-reveal])").forEach((item) => item.setAttribute("data-reveal", ""));
    const items = document.querySelectorAll("[data-reveal]:not(.visible)");
    if (!("IntersectionObserver" in window)) { items.forEach((item) => item.classList.add("visible")); return; }
    const observer = new IntersectionObserver((entries, current) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visible"); current.unobserve(entry.target); } }), { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  };
  const renderCatalog = () => {
    const root = document.querySelector("#catalogo-destinos"); if (!root) return;
    const filters = document.querySelector("#filtros-humor");
    const search = document.querySelector("#buscar-destino");
    const hashMood = { olas: "Ola", altura: "Altura", pueblo: "Pueblo", memoria: "Memoria" }[location.hash.slice(1).toLocaleLowerCase("es")];
    const requestedMood = new URLSearchParams(location.search).get("humor") || hashMood;
    let selected = ["Ola", "Altura", "Pueblo", "Memoria"].includes(requestedMood) ? requestedMood : "Todos";
    let selectedType = "Todos";
    const types = [...new Set(window.destinos.map((place) => place.tipo))].sort((a, b) => a.localeCompare(b, "es"));
    filters.innerHTML = ["Todos", "Ola", "Altura", "Pueblo", "Memoria"].map((mood) => `<button type="button" class="filtro-btn ${mood === selected ? "activo" : ""}" data-mood="${mood}" aria-pressed="${mood === selected}">${mood}</button>`).join("") +
      `<label class="filtro-tipo">Tipo <select aria-label="Filtrar por tipo" id="filtrar-tipo"><option value="Todos">Todos</option>${types.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join("")}</select></label>`;
    const render = () => {
      const query = search.value.trim().toLocaleLowerCase("es");
      const matches = window.destinos.filter((place) => (selected === "Todos" || place.humor === selected) && (selectedType === "Todos" || place.tipo === selectedType) && `${place.nombre} ${place.departamento}`.toLocaleLowerCase("es").includes(query));
      root.innerHTML = matches.length ? matches.map(card).join("") : `<p class="vacio">No encontramos destinos con esa búsqueda.</p>`;
      observeCards();
    };
    filters.addEventListener("click", (event) => { const button = event.target.closest("[data-mood]"); if (!button) return; selected = button.dataset.mood; filters.querySelectorAll("[data-mood]").forEach((b) => { b.classList.toggle("activo", b === button); b.setAttribute("aria-pressed", String(b === button)); }); render(); });
    filters.querySelector("#filtrar-tipo").addEventListener("change", (event) => { selectedType = event.target.value; render(); });
    search.addEventListener("input", render); render();
    if (location.hash && !hashMood) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    else if (hashMood) requestAnimationFrame(() => filters.scrollIntoView({ block: "center" }));
  };
  const renderFavorites = () => {
    const root = document.querySelector("#lista-favoritos"); if (!root) return;
    const places = favorites.map((id) => window.destinos.find((place) => place.id === id)).filter(Boolean);
    root.innerHTML = places.length ? places.map(card).join("") : `<div class="panel"><h2>Aún no guardaste destinos</h2><p>Explorá el catálogo y tocá el corazón de los lugares que te gusten.</p><a class="boton" href="destinos.html">Explorar destinos</a></div>`;
    const message = document.querySelector("#conteo-favoritos"); if (message) message.textContent = `${places.length} destino${places.length === 1 ? "" : "s"} guardado${places.length === 1 ? "" : "s"}.`;
    observeCards();
  };
  const renderDetail = () => {
    const root = document.querySelector("#ficha-destino"); if (!root) return;
    const id = new URLSearchParams(location.search).get("id") || "el-tunco";
    const place = window.destinos.find((item) => item.id === id);
    if (!place) { root.innerHTML = `<section class="panel"><h2>Destino no encontrado</h2><p>Elegí un lugar del catálogo para consultar su ficha.</p><a class="boton" href="destinos.html">Ver destinos</a></section>`; return; }
    document.title = `TourMood · ${place.nombre}`;
    root.innerHTML = `<h1>~ ${escapeHtml(place.nombre)} ~</h1><p class="etiquetas kicker"><span class="etiqueta">${escapeHtml(place.departamento)}</span><span class="etiqueta ${toneClass(place.humor)}">${escapeHtml(place.humor)}</span><span class="etiqueta">${escapeHtml(place.tipo)}</span></p>
      <section class="dos-columnas"><article class="panel"><h2>Cómo se siente</h2><p>${escapeHtml(place.descripcion)}</p><p class="bajada">Un día desde ${money(place.costo)} por persona, como referencia.</p><button class="favorito-btn ${favorites.includes(place.id) ? "guardado" : ""}" type="button" data-favorite="${place.id}" aria-pressed="${favorites.includes(place.id)}">${favorites.includes(place.id) ? "♥ Guardado" : "♡ Guardar en favoritos"}</button></article>
      <article class="panel"><h2>Datos para el viaje</h2><ul class="datos"><li><strong>Dónde</strong>${escapeHtml(place.departamento)}, El Salvador.</li><li><strong>Cómo llegar desde San Salvador</strong>${escapeHtml(place.comoLlegar)}</li><li><strong>Mejor época</strong>${escapeHtml(place.mejorEpoca)}</li><li><strong>Duración recomendada</strong>${escapeHtml(place.duracion)}</li><li><strong>Presupuesto</strong>${money(place.costo)} por persona al día, como referencia para el planificador.</li><li><strong>Plan</strong>Sumalo a favoritos para incluirlo en tu planificador.</li></ul></article></section>
      <section class="zona"><img class="destino-imagen detalle-imagen" src="${place.imagen}" alt="Ilustración de ${escapeHtml(place.nombre)}"></section>`;
  };
  const renderPlanner = () => {
    const form = document.querySelector("#form-plan"); if (!form) return;
    const select = document.querySelector("#dias");
    select.innerHTML = `<option value="1">Escapada de 1 día</option><option value="3" selected>Puente de 3 días</option><option value="5">Semana lenta de 5 días</option>`;
    const mood = document.querySelector("#animo"); mood.innerHTML = ["Todos", "Ola", "Altura", "Pueblo", "Memoria"].map((m) => `<option value="${m}">${m === "Todos" ? "Mezcla de humores" : m}</option>`).join("");
    const output = document.querySelector("#itinerario-generado");
    const budget = document.querySelector("#presupuesto-total");
    const budgetDetails = document.querySelector("#detalle-presupuesto");
    const picks = document.querySelector("#destinos-seleccionados");
    const fillPicks = () => {
      const saved = favorites.map((id) => window.destinos.find((place) => place.id === id)).filter(Boolean);
      const options = (saved.length ? saved : window.destinos).map((place) => `<label class="destino-opcion"><input type="checkbox" name="destino" value="${place.id}" ${saved.includes(place) ? "checked" : ""}><span>${escapeHtml(place.nombre)}</span></label>`).join("");
      picks.innerHTML = options || "<p>Guardá destinos para empezar tu selección.</p>";
    };
    fillPicks();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#nombre").value.trim();
      if (!name) { document.querySelector("#nombre").focus(); document.querySelector("#nombre").setCustomValidity("Escribí un nombre para tu ruta."); document.querySelector("#nombre").reportValidity(); return; }
      document.querySelector("#nombre").setCustomValidity("");
      const days = Number(select.value); const selectedMood = mood.value;
      let places = [...picks.querySelectorAll("input:checked")].map((input) => window.destinos.find((place) => place.id === input.value)).filter(Boolean);
      if (selectedMood !== "Todos") places = places.filter((place) => place.humor === selectedMood);
      if (!places.length) { output.innerHTML = `<p class="vacio">No hay destinos para esa selección. Elegí otro humor o agregá destinos.</p>`; budget.textContent = money(0); budgetDetails.textContent = ""; return; }
      const itinerary = Array.from({ length: days }, (_, i) => places[i % places.length]);
      const total = itinerary.reduce((sum, place) => sum + place.costo, 0);
      output.innerHTML = itinerary.map((place, i) => `<article class="tarjeta"><p class="etiquetas"><span class="etiqueta ${toneClass(place.humor)}">Día ${i + 1} · ${escapeHtml(place.humor)}</span></p><h3>${escapeHtml(place.nombre)}</h3><p>${escapeHtml(place.descripcion)}</p><p class="costo">Estimado del día: ${money(place.costo)} por persona</p><a class="boton" href="lugar.html?id=${encodeURIComponent(place.id)}">Ver ficha</a></article>`).join("");
      budget.textContent = money(total); budgetDetails.textContent = `${days} día${days === 1 ? "" : "s"} · ${money(total / days)} promedio diario por persona.`;
      const notes = document.querySelector("#notas").value.trim();
      const message = [`Plan ${name}`, ...itinerary.map((place, i) => `Día ${i + 1}: ${place.nombre}`), `Presupuesto estimado: ${money(total)} por persona`, notes].filter(Boolean).join("\n");
      document.querySelector("#compartir-plan").href = `https://wa.me/?text=${encodeURIComponent(message)}`;
      document.querySelector("#resultado-plan").hidden = false;
      document.querySelector("#resultado-plan").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-favorite]"); if (!button) return;
    const id = button.dataset.favorite;
    favorites = favorites.includes(id) ? favorites.filter((saved) => saved !== id) : [...favorites, id];
    saveFavorites();
    document.querySelectorAll(`[data-favorite="${CSS.escape(id)}"]`).forEach((item) => { const active = favorites.includes(id); item.classList.toggle("guardado", active); item.setAttribute("aria-pressed", String(active)); item.setAttribute("aria-label", `${active ? "Quitar de" : "Agregar a"} favoritos`); item.textContent = active ? "♥" : "♡"; });
    renderFavorites();
  });
  setupMenu(); renderCatalog(); renderFavorites(); renderDetail(); renderPlanner();
  const tide = document.querySelector("#marea-hoy");
  if (tide) { const states = ["marea suave", "marea media", "marea alta"]; const today = new Date().getDate(); tide.textContent = `Costa del Bálsamo\nhoy: ${states[today % states.length]}`; }
  observeCards();
})();
