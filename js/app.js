(() => {
  const C = window.ACVA, mk = C.marketing, ct = C.contacto, q = s => document.querySelector(s);
  const usd = n => "USD " + Math.round(n).toLocaleString("es-AR");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- origen de la visita (para saber qué anuncio trajo la consulta) ---------- */
  const params = new URLSearchParams(location.search);
  const origen = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]
    .forEach(k => params.get(k) && (origen[k] = params.get(k)));
  const guardar = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} };
  const leer = k => { try { return sessionStorage.getItem(k); } catch { return null; } };
  if (Object.keys(origen).length) guardar("acva_origen", JSON.stringify(origen));
  const origenActual = () => JSON.parse(leer("acva_origen") || "{}");

  /* ---------- medición ---------- */
  function cargar(src) { const s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function activarMedicion() {
    const gid = mk.googleAnalyticsId || mk.googleAdsId;
    if (gid) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      gtag("js", new Date());
      [mk.googleAnalyticsId, mk.googleAdsId].filter(Boolean).forEach(id => gtag("config", id));
      cargar("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gid));
    }
    if (mk.metaPixelId) {
      const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      f.queue = []; f.loaded = true; f.version = "2.0";
      cargar("https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", mk.metaPixelId); fbq("track", "PageView");
    }
  }
  function evento(nombre, datos = {}) {
    window.gtag && gtag("event", nombre, datos);
    if (window.fbq) nombre === "generate_lead" ? fbq("track", "Lead") : nombre === "contact" ? fbq("track", "Contact") : fbq("trackCustom", nombre, datos);
    if (nombre === "generate_lead" && window.gtag && mk.googleAdsId && mk.googleAdsLabelLead)
      gtag("event", "conversion", { send_to: mk.googleAdsId + "/" + mk.googleAdsLabelLead });
  }
  if (mk.metaPixelId || mk.googleAnalyticsId || mk.googleAdsId) {
    let previo = null; try { previo = localStorage.getItem("acva_cookies"); } catch {}
    if (previo === "1") activarMedicion();
    else if (previo === null) {
      const caja = q("#consentimiento"); caja.hidden = false;
      caja.addEventListener("click", e => {
        const ok = e.target.dataset.ok; if (ok === undefined) return;
        try { localStorage.setItem("acva_cookies", ok); } catch {}
        caja.hidden = true; if (ok === "1") activarMedicion();
      });
    }
  }

  /* ---------- video de portada (solo escritorio; en celular queda la foto) ---------- */
  const video = q(".portada-video");
  if (video && matchMedia("(min-width: 861px)").matches) {
    video.addEventListener("playing", () => { video.classList.add("listo"); video.parentElement.classList.add("con-video"); });
    const reproducir = () => { if (!video.src) video.src = video.dataset.src; video.currentTime = 0; video.play().catch(() => {}); };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) reproducir();
    else {                       // animaciones desactivadas en el sistema: se reproduce solo si lo piden
      const b = document.createElement("button");
      b.type = "button"; b.className = "ver-video"; b.textContent = "▶ Ver en movimiento";
      b.onclick = reproducir; video.parentElement.appendChild(b);
    }
  }

  /* ---------- menú ---------- */
  const btnMenu = q(".menu-btn"), menu = q("#menu");
  const abrir = v => { menu.classList.toggle("abierto", v); btnMenu.setAttribute("aria-expanded", v); };
  btnMenu.onclick = () => abrir(!menu.classList.contains("abierto"));
  menu.addEventListener("click", e => e.target.closest("a") && abrir(false));

  /* ---------- obras ---------- */
  const grilla = q("#grilla-obras");
  function pintarObras(filtro) {
    const lista = window.OBRAS.filter(o => filtro === "todas" || o.categoria === filtro || o.estado === filtro);
    grilla.innerHTML = lista.map(o => {
      const i = window.OBRAS.indexOf(o);
      const foto = o.fotos.length
        ? `<img src="${esc(o.fotos[0])}" alt="${esc(o.titulo)}" loading="lazy">`
        : `<span class="sin-foto"><img src="img/isotipo.svg" alt="">Fotos próximamente</span>`;
      return `<article class="obra">
        <button class="obra-foto" data-obra="${i}" aria-label="Ver fotos de ${esc(o.titulo)}">${foto}<span class="estado">${o.estado === "terminada" ? "Terminada" : "En obra"}</span></button>
        <div class="obra-texto"><h3>${esc(o.titulo)}</h3><p>${esc(o.descripcion)}</p>
        ${o.video ? `<a href="${esc(o.video)}" target="_blank" rel="noopener">Ver en Instagram →</a>` : ""}</div></article>`;
    }).join("") || `<p class="vacio">Todavía no hay obras cargadas en esta categoría.</p>`;
  }
  document.querySelector(".filtros").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll(".filtros button").forEach(x => x.classList.toggle("activo", x === b));
    pintarObras(b.dataset.filtro);
  });
  const visor = q("#visor"), visorImg = visor.querySelector("img");
  let fotos = [], pos = 0;
  const mostrar = () => { visorImg.src = fotos[pos]; };
  grilla.addEventListener("click", e => {
    const b = e.target.closest("[data-obra]"); if (!b) return;
    const o = window.OBRAS[b.dataset.obra]; if (!o.fotos.length) return;
    fotos = o.fotos; pos = 0; visorImg.alt = o.titulo; mostrar(); visor.showModal();
  });
  visor.addEventListener("click", e => {
    const paso = e.target.dataset.paso;
    if (paso) { pos = (pos + Number(paso) + fotos.length) % fotos.length; mostrar(); }
    else if (e.target === visor || e.target.closest("dialog>button")) visor.close();
  });
  pintarObras("todas");

  /* ---------- cotizador ---------- */
  const K = C.cotizador;
  const chip = (tipo, grupo, v, marcado, detalle = "") =>
    `<label><input type="${tipo}" name="${grupo}" value="${esc(v.id)}" ${marcado ? "checked" : ""}><span>${esc(v.nombre)}${detalle ? `<small>${esc(detalle)}</small>` : ""}</span></label>`;
  q("#c-tipos").innerHTML = K.tipos.map((t, i) => chip("radio", "tipo", t, !i)).join("");
  q("#c-terminaciones").innerHTML = K.terminaciones.map((t, i) => chip("radio", "term", t, !i, t.detalle)).join("");
  q("#c-extras").innerHTML = K.extras.map(x => chip("checkbox", "extra", x, false)).join("");
  const rango = q("#c-rango"), num = q("#c-m2");
  [rango, num].forEach(el => { el.min = K.minM2; el.max = K.maxM2; el.value = K.inicialM2; });
  rango.max = Math.min(K.maxM2, 600);
  let estimacion = "";
  function calcular() {
    const f = q("#form-coti");
    const tipo = K.tipos.find(t => t.id === f.querySelector("[name=tipo]:checked").value);
    const term = K.terminaciones.find(t => t.id === f.querySelector("[name=term]:checked").value);
    const extras = [...f.querySelectorAll("[name=extra]:checked")].map(i => K.extras.find(x => x.id === i.value));
    const m2 = Math.min(K.maxM2, Math.max(K.minM2, Number(num.value) || K.minM2));
    const valorM2 = K.baseUsdM2 * tipo.factor * term.factor;
    const total = valorM2 * m2 + extras.reduce((s, x) => s + x.usd, 0);
    q("#r-total").textContent = usd(total);
    q("#r-rango").textContent = `Rango orientativo: ${usd(total * (1 - K.margen))} a ${usd(total * (1 + K.margen))}`;
    q("#r-m2").textContent = usd(valorM2);
    q("#r-sup").textContent = m2.toLocaleString("es-AR") + " m²";
    q("#r-aviso").textContent = "Valor orientativo en dólares, no es una oferta. El presupuesto final depende del terreno, el proyecto y los materiales." +
      (K.esDeEjemplo ? " Ajustes por tipo, terminación y adicionales: valores de ejemplo." : "");
    estimacion = `${tipo.nombre}, ${m2} m², terminación ${term.nombre.toLowerCase()}${extras.length ? ", con " + extras.map(x => x.nombre.toLowerCase()).join(" y ") : ""}: aprox. ${usd(total)}`;
  }
  rango.addEventListener("input", () => { num.value = rango.value; calcular(); });
  num.addEventListener("input", () => { rango.value = num.value; calcular(); });
  num.addEventListener("change", () => { num.value = Math.min(K.maxM2, Math.max(K.minM2, Number(num.value) || K.minM2)); calcular(); });
  q("#form-coti").addEventListener("change", calcular);
  calcular();
  q("#r-pedir").onclick = () => {
    const p = q("#lead-estimacion");
    p.textContent = "Se envía con tu consulta → " + estimacion; p.hidden = false; p.dataset.valor = estimacion;
    evento("cotizacion", { detalle: estimacion });
    q("#contacto").scrollIntoView();
    q("#form-lead [name=nombre]").focus({ preventScroll: true });
  };

  /* ---------- contacto ---------- */
  const wa = texto => `https://wa.me/${ct.whatsapp}?text=${encodeURIComponent(texto)}`;
  q("#datos-contacto").innerHTML = [
    ct.whatsapp && `<li>WhatsApp: <a href="${wa("Hola ACVA, quiero consultar por una obra.")}" target="_blank" rel="noopener">${esc(ct.telefono || "+" + ct.whatsapp)}</a></li>`,
    `<li>Email: <a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a></li>`,
    `<li>Instagram: <a href="${esc(ct.instagram)}" target="_blank" rel="noopener">@redes.acvadesarrollos</a></li>`,
    `<li>${esc(ct.zona)}</li>`
  ].filter(Boolean).join("");
  q("#pie-zona").textContent = ct.zona;
  const flot = q("#flotante");
  if (ct.whatsapp) { flot.href = wa("Hola ACVA, quiero consultar por una obra."); flot.target = "_blank"; flot.rel = "noopener"; flot.textContent = "WhatsApp"; }
  document.addEventListener("click", e => e.target.closest('a[href*="wa.me"],a[href^="mailto:"]') && evento("contact"));

  q("#form-lead").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, estado = q("#lead-estado");
    if (f.empresa_web.value) return;                       // robot
    const digitos = f.telefono.value.replace(/\D/g, "");
    f.nombre.classList.toggle("mal", !f.nombre.value.trim());
    f.telefono.classList.toggle("mal", digitos.length < 8);
    if (!f.nombre.value.trim() || digitos.length < 8) { estado.textContent = "Completá tu nombre y un teléfono válido."; return; }
    const lead = {
      nombre: f.nombre.value.trim(), telefono: f.telefono.value.trim(), tipo: f.tipo.value,
      mensaje: f.mensaje.value.trim(), estimacion: q("#lead-estimacion").dataset.valor || "",
      origen: origenActual(), fecha: new Date().toISOString()
    };
    const ref = Object.values(lead.origen).slice(0, 3).join(" / ");
    const texto = [`Hola ACVA, soy ${lead.nombre}.`, `Quiero consultar por: ${lead.tipo}.`, lead.mensaje,
      lead.estimacion && "Cotizador: " + lead.estimacion, `Mi teléfono: ${lead.telefono}`, ref && `(ref: ${ref})`].filter(Boolean).join("\n");

    if (mk.endpointLeads) {
      estado.textContent = "Enviando…";
      try {
        const r = await fetch(mk.endpointLeads, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8", Accept: "application/json" }, body: JSON.stringify(lead) });
        if (!r.ok || (await r.json()).ok === false) throw new Error("rechazada");
        estado.textContent = "¡Gracias! Recibimos tu consulta y te vamos a escribir.";
        evento("generate_lead"); f.reset(); return;
      } catch { estado.textContent = "No se pudo enviar. Abrimos otra vía para que no se pierda."; }
    }
    if (ct.whatsapp) { window.open(wa(texto), "_blank", "noopener"); estado.textContent = "Se abrió WhatsApp: tocá enviar para completar la consulta."; }
    else { location.href = `mailto:${ct.email}?subject=${encodeURIComponent("Consulta de obra · " + lead.nombre)}&body=${encodeURIComponent(texto)}`; estado.textContent = "Se abrió tu correo: tocá enviar para completar la consulta."; }
    evento("generate_lead");
  });
})();
