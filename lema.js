/* Espiga Social — Lema para grupos de Facebook.
   Eliges varias fotos; la app arma UNA imagen (collage) con tu nombre y WhatsApp, y un texto distinto para cada grupo
   (cambia la primera línea y el orden de las categorías, para que Facebook no lo tome como spam).
   Se carga antes del script principal; usa S, render, toast, etc. al llamarse. */
"use strict";

const LEMA_DEF = {
  intro: [
    "Tortillas de maíz recién hechas todos los días 🔥",
    "Tortilla calientita desde las 6 de la mañana 🔥",
    "Tu tortillería de confianza en Macuspana 🌽",
    "Tortillas recién salidas del comal, todos los días 🔥"
  ],
  lineas: [
    "🌾 *Granos y semillas* (por kilo o por bulto): Azúcar · Maíz · Frijol Michigan · Cacao · Cacahuate crudo",
    "🐔 *Alimento para animales:* Alimentos Campi",
    "🥚 *Huevo Calvario*",
    "🥛 *Lácteos:* Leche Lala · Yogurt Lala · Mantequilla Gloria · Queso de bola Edam",
    "🍞 *Pan Bimbo* y pastelitos Marinela",
    "🍑 *Duraznos en almíbar:* Los Garcías 3 kg · La Costeña 3 kg · La Costeña 850 g",
    "🫙 *Despensa:* Mayonesa McCormick · Salsa San Luis",
    "🟢 *De temporada:* Nance curtido Curados del Istmo",
    "🍿 *Botanas:* Sabritas · Barcel · Sopas Nissin",
    "🧼 *Hogar:* Jabón Ariel · Rollos de bolsa · Carbón",
    "🥤 Refrescos de varias marcas, de lata y retornables ‼️"
  ],
  cierre: "…¡y muchos artículos más!\n\n● *Mayoreo y menudeo en todos los productos* ●\n\nPregunta sin compromiso, estamos para atenderte 😃\n📲 WhatsApp: {whatsapp}{walink}\n📍 Cerrada a un costado de Del Sol, atrás de El Changarreo, frente a La Placita",
  enlace: true
};
function lemaCfg(){ return Object.assign({}, LEMA_DEF, S.mkt.lema || {}); }

/* ---------- Primera línea según la temporada ---------- */
function lineaTemporada(fecha){
  const md = fecha.slice(5), dia = Number(fecha.slice(8)), ult = new Date(Number(fecha.slice(0, 4)), Number(fecha.slice(5, 7)), 0).getDate();
  if (md >= "12-01" && md <= "12-24") return "🎄 ¿Posada o cena navideña? Encarga tus tortillas con tiempo por WhatsApp.";
  if (md >= "12-25" && md <= "12-31") return "🎆 Para la cena de fin de año, tortillas calientitas y todo para tu despensa.";
  if (md >= "01-01" && md <= "01-06") return "👑 Para la Rosca de Reyes y el chocolate caliente: leche, cacao y azúcar aquí.";
  if (md >= "02-01" && md <= "02-02") return "🫔 Día de la Candelaria: maíz y todo para tus tamales.";
  if (md >= "05-07" && md <= "05-10") return "💐 Para la comida del 10 de mayo, encarga tus tortillas con tiempo.";
  if (md >= "09-10" && md <= "09-16") return "🇲🇽 ¡Viva México! Para tus antojitos patrios, tortillas y despensa aquí.";
  if (md >= "10-28" && md <= "11-02") return "🕯️ Para tu altar y tus tamales: maíz, cacao, azúcar y más.";
  if ([14, 15, 16].includes(dia) || dia >= ult - 1 || dia === 1) return "💰 ¡Llegó la quincena! Surte tu despensa en un solo lugar.";
  return "";
}

/* ---------- Texto (distinto por grupo) ---------- */
function azar(semilla){ let s = 0; for (const c of String(semilla)) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function textoLema(variante, semilla){
  const L = lemaCfg(), r = azar(semilla + hoyStr()), lineas = L.lineas.slice();
  // Las tres primeras van fijas arriba; el resto cambia de orden en cada grupo. Refrescos siempre al final.
  const refresco = lineas.findIndex(t => /refresco/i.test(t)), fin = refresco >= 0 ? lineas.splice(refresco, 1) : [];
  const fijas = lineas.splice(0, Math.min(3, lineas.length));   // granos, alimento para animales y huevo siempre arriba
  for (let i = lineas.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [lineas[i], lineas[j]] = [lineas[j], lineas[i]]; }
  lineas.unshift(...fijas);
  const temp = lineaTemporada(hoyStr());
  const t = (temp ? temp + "\n\n" : "") + "🌽 *Tortillería \"La Espiga Dorada\"* 🌽\n" + L.intro[variante % L.intro.length] + "\n\nAdemás encuentras:\n\n" + lineas.concat(fin).join("\n") + "\n" + L.cierre;
  const wa = String(S.cfg.whatsapp || "").replace(/\D/g, "");
  return t.replace("{whatsapp}", S.cfg.whatsapp || "").replace("{walink}", L.enlace && wa ? "\n👉 wa.me/52" + wa.slice(-10) : "").replace(/\*/g, "");
}

/* ---------- Imagen (collage) ---------- */
function cargarImg(blob){ return new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = URL.createObjectURL(blob); }); }
function cubrir(g, img, x, y, w, h){
  const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s;
  g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}
function cajas(n, x, y, w, h, sep){
  const half = (a, b) => (a - sep) / b;
  if (n === 1) return [[x, y, w, h]];
  if (n === 2) return [[x, y, w, half(h, 2)], [x, y + half(h, 2) + sep, w, half(h, 2)]];
  if (n === 3) { const top = h * 0.55, bot = h - top - sep; return [[x, y, w, top], [x, y + top + sep, half(w, 2), bot], [x + half(w, 2) + sep, y + top + sep, half(w, 2), bot]]; }
  if (n === 4) return [0, 1, 2, 3].map(i => [x + (i % 2) * (half(w, 2) + sep), y + Math.floor(i / 2) * (half(h, 2) + sep), half(w, 2), half(h, 2)]);
  const cols = 2, rows = Math.ceil(n / cols), ch = (h - sep * (rows - 1)) / rows;
  return Array.from({ length: n }, (_, i) => { const row = Math.floor(i / cols), enFila = row === rows - 1 && n % cols ? 1 : cols, cw = (w - sep * (enFila - 1)) / enFila;
    return [x + (i % cols) * (cw + sep), y + row * (ch + sep), cw, ch]; });
}
async function collageLema(fotos){
  const W = 1080, H = 1350, top = 190, bot = 150, sep = 8, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  g.fillStyle = "#FBF6EA"; g.fillRect(0, 0, W, H);
  const imgs = []; for (const f of fotos) { try { imgs.push(await cargarImg(f.blob)); } catch(e){} }
  cajas(imgs.length, sep, top + sep, W - sep * 2, H - top - bot - sep * 2, sep).forEach((c, i) => cubrir(g, imgs[i], ...c));
  g.fillStyle = "#2F5D3A"; g.fillRect(0, 0, W, top); g.fillRect(0, H - bot, W, bot);
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "bold 62px -apple-system, system-ui, sans-serif"; g.fillText("🌽 La Espiga Dorada 🌽", W / 2, 78);
  g.font = "600 36px -apple-system, system-ui, sans-serif"; g.fillStyle = "#F3D77A"; g.fillText("Tortillería · Mayoreo y menudeo", W / 2, 145);
  g.fillStyle = "#fff"; g.font = "bold 46px -apple-system, system-ui, sans-serif"; g.fillText("📲 WhatsApp " + (S.cfg.whatsapp || ""), W / 2, H - bot + 52);
  g.font = "30px -apple-system, system-ui, sans-serif"; g.fillText("📍 Atrás de El Changarreo, frente a La Placita · Macuspana", W / 2, H - bot + 108);
  return await new Promise(ok => cv.toBlob(ok, "image/jpeg", 0.9));
}

/* ---------- Vista ---------- */
function vLema(){
  S.lemaSel = S.lemaSel || [];
  const mk = S.mkt, hoy = hoyStr(), sel = S.lemaSel.filter(id => fotoById(id));
  let h = '<div class="card"><h2>📣 Lema con fotos para grupos</h2><p class="small">Elige de <b>2 a 6 fotos</b>. La app las une en <b>una sola imagen</b> con tu nombre y WhatsApp, y te da un <b>texto distinto para cada grupo</b>, para que Facebook no lo tome como spam.</p>';
  if (!S.fotos.length) return h + '<p class="muted small">Primero agrega fotos en Más → Fotos.</p></div>';
  h += '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">' + S.fotos.map(f => { const i = sel.indexOf(f.id);
    return '<button data-lsel="' + f.id + '" style="position:relative;padding:0;border:3px solid ' + (i >= 0 ? "var(--verde,#2F5D3A)" : "transparent") + ';border-radius:10px;overflow:hidden;background:none"><img src="' + urlFoto(f) + '" style="width:100%;aspect-ratio:1;object-fit:cover;display:block' + (i >= 0 ? "" : ";opacity:.75") + '">' + (i >= 0 ? '<span style="position:absolute;top:4px;right:4px;background:#2F5D3A;color:#fff;border-radius:50%;width:24px;height:24px;font-size:14px;line-height:24px">' + (i + 1) + '</span>' : "") + '</button>'; }).join("") + '</div>';
  h += '<p class="muted small">' + sel.length + ' de 6 elegidas.</p>';
  h += S.lemaOcupado ? '<button class="btn" disabled>⏳ Armando…</button>' : '<button class="btn verde" id="btnLema"' + (sel.length >= 1 ? "" : " disabled") + '>✨ Armar publicación para grupos</button>';
  h += '<button class="btn borde" id="btnLemaEdit">✏️ Editar el lema</button>';
  if (S.lemaImg) {
    h += '<img src="' + S.lemaImgUrl + '" style="width:100%;border-radius:12px;margin-top:10px"><button class="btn claro" id="btnLemaImg">📤 Compartir / guardar imagen</button>';
    const grupos = mk.grupos.length ? mk.grupos : [{ id: "general", nombre: "Cualquier grupo" }];
    h += '<p class="small" style="margin-top:10px"><b>Grupos esta semana:</b> ' + mk.grupos.filter(g => g.ult && sumaDias(g.ult, 7) > hoy).length + ' de ' + mk.grupos.length + ' listos. Mejor hora: 1 a 2 pm o 7 a 8 pm.</p>';
    grupos.forEach((g, i) => {
      const ya = g.ult && sumaDias(g.ult, 7) > hoy, des = g.excluidoHasta > hoy;
      h += '<div class="card" style="margin:8px 0' + (ya || des ? ";opacity:.55" : "") + '"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(g.nombre) + '</b><span class="pill' + (ya ? " v" : "") + '">' + (des ? "🚫 Descansa" : ya ? "✔ Esta semana" : "Pendiente") + '</span></div>' +
        '<details style="margin-top:6px"><summary class="small">Ver texto</summary><div class="small" style="white-space:pre-wrap;margin-top:6px">' + esc(textoLema(i, g.id)) + '</div></details>' +
        '<div class="row"><button class="btn claro" data-lcp="' + i + '" style="margin:0">📋 Copiar texto</button>' + (g.url ? '<a class="btn borde" href="' + esc(g.url) + '" target="_blank" rel="noopener" style="margin:0">Abrir grupo</a>' : "") + '</div>' +
        (g.id !== "general" && !ya ? '<button class="btn" data-lok="' + i + '">✔ Ya lo publiqué aquí</button>' : "") + '</div>';
    });
  }
  return h + '</div>';
}
function bindLema(){
  S.lemaSel = S.lemaSel || [];
  $app.querySelectorAll("[data-lsel]").forEach(b => b.onclick = () => {
    const id = b.dataset.lsel, i = S.lemaSel.indexOf(id);
    if (i >= 0) S.lemaSel.splice(i, 1); else if (S.lemaSel.length >= 6) { toast("Máximo 6 fotos"); return; } else S.lemaSel.push(id);
    render();
  });
  const q = id => document.getElementById(id);
  q("btnLema") && (q("btnLema").onclick = async () => {
    S.lemaOcupado = true; render();
    try {
      const fotos = S.lemaSel.map(fotoById).filter(Boolean);
      S.lemaImg = await collageLema(fotos);
      if (S.lemaImgUrl) URL.revokeObjectURL(S.lemaImgUrl);
      S.lemaImgUrl = URL.createObjectURL(S.lemaImg);
    } catch(e){ toast("No se pudo armar la imagen: " + e.message, 5000); }
    S.lemaOcupado = false; render();
  });
  q("btnLemaImg") && (q("btnLemaImg").onclick = async () => {
    const file = new File([S.lemaImg], "espiga-lema.jpg", { type: "image/jpeg" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch(e){ if (e.name !== "AbortError") toast("No se pudo compartir"); } }
    else { descargar("espiga-lema.jpg", S.lemaImg); toast("Imagen descargada"); }
  });
  const grupos = S.mkt.grupos.length ? S.mkt.grupos : [{ id: "general", nombre: "Cualquier grupo" }];
  $app.querySelectorAll("[data-lcp]").forEach(b => b.onclick = () => { const i = Number(b.dataset.lcp); copiar(textoLema(i, grupos[i].id)); toast("Texto copiado. Pégalo en el grupo y agrega la imagen."); });
  $app.querySelectorAll("[data-lok]").forEach(b => b.onclick = async () => { const g = grupos[Number(b.dataset.lok)]; g.ult = hoyStr(); await guardarMkt(); if (!gruposDisponibles().length) await marcarHecho("grupos"); render(); });
  q("btnLemaEdit") && (q("btnLemaEdit").onclick = editarLema);
}
function editarLema(){
  const L = lemaCfg();
  const m = modal('<h3 style="margin-top:0">✏️ Editar el lema</h3><p class="muted small">Una categoría por renglón. Lo que pongas entre *asteriscos* se usa como título. No pongas precios.</p>' +
    '<label>Productos (un renglón por categoría)</label><textarea id="leLin" rows="12">' + esc(L.lineas.join("\n")) + '</textarea>' +
    '<label>Frases de entrada (una por renglón; se turnan entre grupos)</label><textarea id="leIn" rows="4">' + esc(L.intro.join("\n")) + '</textarea>' +
    '<label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="leWa" style="width:auto"' + (L.enlace ? " checked" : "") + '> Poner enlace directo a WhatsApp (wa.me)</label><p class="muted small">Algunos grupos borran publicaciones con enlaces. Si te borran una, quítalo.</p>' +
    '<button class="btn verde" data-x="ok">Guardar</button><button class="btn borde" data-x="def">Restaurar el original</button><button class="btn borde" data-x="c">Cancelar</button>');
  const lineas = s => s.split("\n").map(x => x.trim()).filter(Boolean);
  m.querySelector('[data-x="ok"]').onclick = async () => {
    S.mkt.lema = { lineas: lineas(m.querySelector("#leLin").value), intro: lineas(m.querySelector("#leIn").value), enlace: m.querySelector("#leWa").checked };
    if (!S.mkt.lema.lineas.length) delete S.mkt.lema.lineas; if (!S.mkt.lema.intro.length) delete S.mkt.lema.intro;
    await guardarMkt(); m.remove(); toast("Lema guardado"); render();
  };
  m.querySelector('[data-x="def"]').onclick = async () => { delete S.mkt.lema; await guardarMkt(); m.remove(); toast("Lema original restaurado"); render(); };
  m.querySelector('[data-x="c"]').onclick = () => m.remove();
}
