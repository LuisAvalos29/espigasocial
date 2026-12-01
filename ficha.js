/* ===================== Ficha del producto =====================
   Cada producto tiene una ficha: cómo viene, cómo se vende (menudeo / mayoreo), temporada, usos y marcas.
   La ficha NO se escribe tal cual en la publicación: sirve para que las frases y la IA sean congruentes
   (por ejemplo, no hablar de "fresco" o "aroma" en unos duraznos de lata). */
const VIENE = { natural: "Natural / a granel", hecho: "Hecho aquí", pieza: "Por pieza, sin empaque", lata: "Enlatado", botella: "Embotellado", bolsa: "Embolsado", caja: "En caja o envase", bote: "En bote o frasco", paquete: "En paquete" };
const EMPACADO = ["lata", "botella", "bolsa", "caja", "bote", "paquete"];
const UNIDADES = ["pieza", "kilo", "medio kilo", "litro", "lata", "bote", "botella", "bolsa", "paquete", "caja", "bulto", "costal", "docena", "rollo"];
const USOS = { desayuno: "Desayuno", comida: "Comida", cena: "Cena", postre: "Postre", botana: "Botana", bebida: "Bebida", fiestas: "Fiestas y reuniones", negocio: "Para negocio", hogar: "Hogar y limpieza", animales: "Animales" };
const DIC = { desde: "12-01", hasta: "12-31" };
const FICHAS_DEF = {
  tortilla:    { viene: "hecho",   menudeo: "kilo",    mayoreo: "",       usos: ["desayuno", "comida", "cena", "negocio"] },
  huevo:       { viene: "pieza",   menudeo: "pieza",   mayoreo: "caja",   usos: ["desayuno", "comida", "negocio"], marcas: "Calvario" },
  leche:       { viene: "caja",    menudeo: "pieza",   mayoreo: "caja",   usos: ["desayuno", "postre"], marcas: "Lala" },
  yogurt:      { viene: "caja",    menudeo: "pieza",   mayoreo: "caja",   usos: ["desayuno", "botana"], marcas: "Lala" },
  mantequilla: { viene: "paquete", menudeo: "pieza",   mayoreo: "caja",   usos: ["desayuno", "postre"], marcas: "Gloria" },
  queso:       { viene: "pieza",   menudeo: "pieza",   mayoreo: "",       usos: ["botana", "fiestas", "cena"], marcas: "El Gallo Azul", temporada: DIC },
  pan_bimbo:   { viene: "paquete", menudeo: "pieza",   mayoreo: "",       usos: ["desayuno", "cena"], marcas: "Bimbo" },
  marinela:    { viene: "paquete", menudeo: "pieza",   mayoreo: "caja",   usos: ["botana", "postre"], marcas: "Marinela" },
  sabritas:    { viene: "bolsa",   menudeo: "pieza",   mayoreo: "caja",   usos: ["botana", "fiestas"], marcas: "Sabritas" },
  barcel:      { viene: "bolsa",   menudeo: "pieza",   mayoreo: "caja",   usos: ["botana", "fiestas"], marcas: "Barcel" },
  nissin:      { viene: "paquete", menudeo: "pieza",   mayoreo: "caja",   usos: ["comida", "botana"], marcas: "Nissin" },
  cocacola:    { viene: "botella", menudeo: "pieza",   mayoreo: "caja",   usos: ["bebida", "comida", "fiestas"], marcas: "Coca-Cola" },
  pepsi:       { viene: "botella", menudeo: "pieza",   mayoreo: "caja",   usos: ["bebida", "comida", "fiestas"], marcas: "Pepsi" },
  arizona:     { viene: "lata",    menudeo: "lata",    mayoreo: "caja",   usos: ["bebida"], marcas: "Arizona" },
  chiva:       { viene: "botella", menudeo: "pieza",   mayoreo: "caja",   usos: ["bebida", "comida"], marcas: "Chiva Cola" },
  horchata:    { viene: "bolsa",   menudeo: "pieza",   mayoreo: "caja",   usos: ["bebida", "comida"] },
  azucar:      { viene: "natural", menudeo: "kilo",    mayoreo: "bulto",  usos: ["desayuno", "postre", "negocio"] },
  maiz:        { viene: "natural", menudeo: "kilo",    mayoreo: "bulto",  usos: ["negocio", "animales"] },
  frijol:      { viene: "natural", menudeo: "kilo",    mayoreo: "bulto",  usos: ["comida", "negocio"] },
  cacao:       { viene: "natural", menudeo: "kilo",    mayoreo: "",       usos: ["bebida", "desayuno"], temporada: { desde: "10-20", hasta: "11-02" } },
  cacahuate:   { viene: "natural", menudeo: "kilo",    mayoreo: "bulto",  usos: ["botana", "negocio"] },
  campi:       { viene: "bolsa",   menudeo: "kilo",    mayoreo: "bulto",  usos: ["animales"], marcas: "Campi" },
  mayonesa:    { viene: "bote",    menudeo: "pieza",   mayoreo: "caja",   usos: ["comida", "botana", "negocio"], marcas: "McCormick" },
  salsa:       { viene: "botella", menudeo: "pieza",   mayoreo: "caja",   usos: ["comida", "botana", "negocio"], marcas: "San Luis" },
  duraznos:    { viene: "lata",    menudeo: "lata",    mayoreo: "caja",   usos: ["postre", "fiestas"], marcas: "Los García, La Costeña", temporada: DIC },
  ariel:       { viene: "bolsa",   menudeo: "pieza",   mayoreo: "caja",   usos: ["hogar"], marcas: "Ariel" },
  bolsas:      { viene: "paquete", menudeo: "rollo",   mayoreo: "paquete", usos: ["negocio", "hogar"] },
  carbon:      { viene: "bolsa",   menudeo: "bolsa",   mayoreo: "",       usos: ["comida", "fiestas"] }
};
const FICHA_VACIA = { viene: "", menudeo: "", mayoreo: "", todoAnio: true, temporada: null, usos: [], marcas: "", noDecir: "" };

function fichaDe(k){
  if (!k || k === "tienda" || !S.banco || !S.banco.productos[k]) return null;
  return Object.assign(clone(FICHA_VACIA), clone(FICHAS_DEF[k] || {}), clone((S.fichas || {})[k] || {}));
}
const fichaDeFoto = f => f && f.prod ? fichaDe(f.prod) : null;
function fichasTodas(){ const o = {}; Object.keys((S.banco && S.banco.productos) || {}).forEach(k => { const fi = fichaDe(k); if (fi) o[k] = fi; }); return o; }
async function guardarFichas(){ await kvSet("fichas", S.fichas); }

/* ---------- Temporada ---------- */
function enTemporada(fi, fecha){
  if (!fi || !fi.temporada || !fi.temporada.desde || !fi.temporada.hasta) return false;
  const md = String(fecha).slice(5), d = fi.temporada.desde, h = fi.temporada.hasta;
  return d <= h ? (md >= d && md <= h) : (md >= d || md <= h);
}
function disponible(fi, fecha){ return !fi || fi.todoAnio !== false || !fi.temporada || enTemporada(fi, fecha); }
const fechaMD = md => { const [m, d] = String(md || "").split("-").map(Number); return m ? d + " " + MESES[m - 1] : ""; };

/* ---------- Frases congruentes ---------- */
const RX_FRESCO = /\b(fresc(o|a|os|as|ura)\b|aroma|olor(cito)? a\b|reci[eé]n (hech|salid|cortad|cosechad)|calientit|vapor\b|jugos|madur|cosech|huerta|de temporada natural|a mordidas|escoge (los|las) más|más bonit|fruta lista)/i;
const RX_TORTILLA = /calientit|reci[eé]n hech|vapor\b|de la m[aá]quina|salieron/i;
const RX_UNIDAD = /\bpor (pieza|kilo|medio kilo|litro|lata|bote|botella|bolsa|paquete|caja|bulto|costal|docena|rollo)s?\b/gi;
function fraseOk(t, fi){
  if (!fi || !t) return true;
  const s = String(t).toLowerCase().replace(/aguas? frescas?/g, "");
  if (EMPACADO.includes(fi.viene) && RX_FRESCO.test(s)) return false;
  if (fi.viene && fi.viene !== "hecho" && RX_TORTILLA.test(s)) return false;
  if (!fi.mayoreo && /\bmayoreo\b/.test(s)) return false;
  const unidades = [fi.menudeo, fi.mayoreo].filter(Boolean).map(u => u.toLowerCase());
  if (unidades.length) for (const m of s.match(RX_UNIDAD) || []) { const u = m.toLowerCase().replace(/^por /, "").replace(/s$/, ""); if (!unidades.includes(u)) return false; }
  const no = String(fi.noDecir || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  return !no.some(w => s.includes(w));
}
function filtrarFrases(lista, fi){ const l = (lista || []).filter(t => fraseOk(typeof t === "string" ? t : t && t.t, fi)); return l.length ? l : null; }
function fraseVenta(fi, cuerpo){
  if (!fi || !fi.menudeo) return "";
  const men = fi.menudeo, may = fi.mayoreo, c = String(cuerpo || "").toLowerCase();
  if (c.includes("por " + men) || (may && c.includes("por " + may))) return "";
  if (may) return pick(["Tenemos {producto} por " + men + " y, si es para tu negocio o para surtirte, también por " + may + ".",
    "Por " + men + " para la casa o por " + may + " si tienes negocio: {producto} como más te convenga.",
    "¿Para la casa o para tu negocio? Llévate {producto} por " + men + " o por " + may + "."]);
  return pick(["Encuentra {producto} por " + men + ", a la vuelta de tu casa.", "Aquí tienes {producto} por " + men + ", cuando lo necesites."]);
}
function fraseTemporada(fi, fecha){
  if (!fi || !enTemporada(fi, fecha)) return "";
  return pick(["🗓️ Ya es temporada de {producto}. ¡Aprovecha!", "🗓️ En estas fechas no puede faltar {producto}.", "🗓️ Temporada de {producto}: ya lo tenemos listo para ti."]);
}

/* ---------- Para la IA ---------- */
function fichaTexto(k){
  const fi = fichaDe(k), p = S.banco.productos[k]; if (!fi || !p) return p ? p.nombre : "";
  const x = [];
  if (fi.viene) x.push("viene: " + VIENE[fi.viene]);
  if (fi.menudeo) x.push("menudeo por " + fi.menudeo);
  x.push(fi.mayoreo ? "mayoreo por " + fi.mayoreo : "sin mayoreo");
  x.push(fi.todoAnio !== false ? "se vende todo el año" : "solo de temporada");
  if (fi.temporada && fi.temporada.desde) x.push("temporada fuerte del " + fechaMD(fi.temporada.desde) + " al " + fechaMD(fi.temporada.hasta));
  if (fi.usos && fi.usos.length) x.push("usos: " + fi.usos.map(u => USOS[u] || u).join(", "));
  if (fi.marcas) x.push("marcas: " + fi.marcas);
  if (fi.noDecir) x.push("NUNCA menciones: " + fi.noDecir);
  return p.nombre + " (" + x.join("; ") + ")";
}
const REGLAS_FICHA = "Congruencia con la ficha de cada producto:\n- Escribe según cómo viene. Si es enlatado, embotellado, embolsado, en caja, en bote o en paquete, NO hables de frescura, aroma, cosecha, que esté maduro o recién hecho, ni lo describas como fruta o verdura natural: habla de su sabor, sus usos, lo práctico y que siempre lo tienes.\n- No menciones el empaque (\"en bolsa\", \"en lata\") salvo que sea parte del nombre; sí di cómo se vende (por pieza, por kilo, por caja, por bulto) usando solo las unidades de la ficha.\n- Solo menciona mayoreo si la ficha lo tiene.\n- Menciona la temporada solo si la fecha cae dentro de ella.\n- Usa solo las marcas de la ficha; no inventes otras.";

async function identificarFotoIA(f){
  const lista = Object.entries(S.banco.productos).filter(([k]) => k !== "tienda").map(([k, p]) => { const fi = fichaDe(k); return k + ": " + p.nombre + (fi && fi.viene ? " [" + VIENE[fi.viene] + "]" : "") + (fi && fi.marcas ? " (marcas: " + fi.marcas + ")" : ""); }).join("\n");
  const r = await iaLlamar("Eres el encargado de inventario de " + S.cfg.nombre + " (tortillería y tienda de abarrotes en " + S.cfg.ciudad + "). Mira la foto e identifica EXACTAMENTE qué producto es y cómo viene.\n\n" +
    "Productos que ya vende la tienda (clave: nombre [cómo viene] (marcas)):\n" + lista + "\ntienda: La tienda en general (fachada, mostrador o varios productos distintos juntos)\n\n" +
    "Reglas:\n- Usa una clave de la lista SOLO si es el mismo producto y la misma forma (duraznos en lata NO son duraznos frescos; frijol a granel NO es frijol enlatado).\n- Si no está en la lista, deja clave vacía y describe el producto.\n- Si hay varios productos distintos, usa la clave tienda.\n\n" +
    "Responde SOLO JSON así:\n{\"clave\":\"\",\"nombre\":\"nombre corto como lo diría el dueño, con marca si se ve\",\"marca\":\"\",\"viene\":\"" + Object.keys(VIENE).join("|") + "\",\"categoria\":\"" + Object.keys(S.banco.categorias).join("|") + "\",\"menudeo\":\"" + UNIDADES.join("|") + "\",\"mayoreo\":\"unidad de mayoreo probable o vacío\",\"confianza\":\"alta|media|baja\",\"explicacion\":\"qué ves, en una frase\"}",
    { images: [f.blob], json: true });
  if (!r || typeof r !== "object") throw new Error("La IA no respondió bien. Intenta de nuevo.");
  if (r.clave && !S.banco.productos[r.clave]) r.clave = "";
  if (!VIENE[r.viene]) r.viene = "";
  if (!S.banco.categorias[r.categoria]) r.categoria = "despensa";
  if (!UNIDADES.includes(r.menudeo)) r.menudeo = "";
  if (!UNIDADES.includes(r.mayoreo)) r.mayoreo = "";
  return r;
}
// Caja "✨ ¿Qué producto es?" dentro de los modales de foto (etiquetar y abrir foto).
async function iaSugerirEnModal(m, f){
  const box = m.querySelector("#iaFoto"), sel = m.querySelector("#eCat"); if (!box || !sel) return;
  box.className = "aviso small"; box.innerHTML = "✨ La IA está viendo la foto…";
  let r;
  try { r = await identificarFotoIA(f); } catch(e){ if (document.body.contains(box)) box.innerHTML = "✨ No se pudo identificar: " + esc(e.message); return; }
  if (!document.body.contains(box)) return;
  const conf = { alta: "segura", media: "casi segura", baja: "no muy segura" }[r.confianza] || "";
  if (r.clave) {
    const antes = sel.value;
    if (r.confianza !== "baja" || !antes) sel.value = r.clave;
    box.innerHTML = "✨ La IA " + (conf ? "está " + conf + " de que " : "cree que ") + "es <b>" + esc(S.banco.productos[r.clave].nombre) + "</b>." + (r.explicacion ? '<br><span class="muted">' + esc(r.explicacion) + "</span>" : "") +
      (antes && antes !== "__nuevo" && antes !== r.clave ? '<br>⚠️ Estaba como <b>' + esc((S.banco.productos[antes] || {}).nombre || antes) + "</b>. Revisa cuál es el correcto." : "");
    return;
  }
  box.innerHTML = "✨ Parece un producto que aún no tienes: <b>" + esc(r.nombre || "producto nuevo") + "</b>" + (r.viene ? " (" + esc(VIENE[r.viene].toLowerCase()) + ")" : "") + "." + (r.explicacion ? '<br><span class="muted">' + esc(r.explicacion) + "</span>" : "") +
    '<button class="btn verde" data-x="crearIA" style="margin-top:8px">＋ Crear "' + esc(r.nombre || "producto") + '" con su ficha</button>';
  box.querySelector('[data-x="crearIA"]').onclick = async () => {
    const nombre = String(r.nombre || "Producto nuevo").trim().slice(0, 60);
    let key = slug(nombre), i = 2; while (S.banco.productos[key]) key = slug(nombre) + "_" + i++;
    const claves = [nombre.toLowerCase()]; if (r.marca) claves.push(String(r.marca).toLowerCase());
    S.banco.productos[key] = { nombre, cat: r.categoria, claves, tags: "", ganchos: [], frases: [], propio: true };
    S.fichas[key] = { viene: r.viene, menudeo: r.menudeo, mayoreo: r.mayoreo, marcas: r.marca || "" };
    await guardarBanco(); await guardarFichas();
    sel.innerHTML = opcionesProd(key) + '<option value="__nuevo">＋ Nuevo producto…</option>'; sel.value = key;
    box.innerHTML = "✅ Producto <b>" + esc(nombre) + "</b> creado. Revisa su ficha en Más → Frases. La IA está escribiendo sus frases…";
    try { const n = await frasesProductoIA(key); toast("✅ " + n + " frases nuevas para " + nombre, 3500); } catch(e){ toast(e.message, 5000); }
  };
}

/* ---------- Editor de la ficha (Más → Frases → producto) ---------- */
function vFicha(k){
  const fi = fichaDe(k); if (!fi) return "";
  const optU = (sel, vacio) => '<option value="">' + vacio + '</option>' + UNIDADES.concat(sel && !UNIDADES.includes(sel) ? [sel] : []).map(u => '<option' + (u === sel ? " selected" : "") + '>' + esc(u) + '</option>').join("");
  const temp = !!(fi.temporada && fi.temporada.desde), y = new Date().getFullYear();
  let h = '<div class="card" style="border-color:var(--verde)"><h3>📋 Ficha del producto</h3><p class="muted small">No se escribe tal cual en la publicación: sirve para que las frases y la IA hablen del producto como es (por ejemplo, no decir "fresco" de algo enlatado).</p>';
  h += '<label>¿Cómo viene?</label><select id="fiViene"><option value="">— Elige —</option>' + Object.entries(VIENE).map(([v, l]) => '<option value="' + v + '"' + (v === fi.viene ? " selected" : "") + '>' + esc(l) + '</option>').join("") + '</select>';
  h += '<div class="row"><div><label>Menudeo (por…)</label><select id="fiMen">' + optU(fi.menudeo, "—") + '</select></div><div><label>Mayoreo (por…)</label><select id="fiMay">' + optU(fi.mayoreo, "No manejo") + '</select></div></div>';
  h += '<label>¿Cuándo se vende?</label><div class="dias"><label><input type="checkbox" id="fiTodo"' + (fi.todoAnio !== false ? " checked" : "") + '> Todo el año</label><label><input type="checkbox" id="fiTemp"' + (temp ? " checked" : "") + '> De temporada</label></div>';
  h += '<div id="fiFechas"' + (temp ? "" : ' class="hidden"') + '><div class="row"><div><label>Desde</label><input type="date" id="fiDesde" value="' + (temp ? y + "-" + fi.temporada.desde : "") + '"></div><div><label>Hasta</label><input type="date" id="fiHasta" value="' + (temp ? y + "-" + fi.temporada.hasta : "") + '"></div></div><p class="muted small" style="margin:4px 0 0">Se repite cada año. Si marcas las dos casillas, se vende siempre y en estas fechas se publica más.</p></div>';
  h += '<label>¿Para qué se usa?</label><div class="dias">' + Object.entries(USOS).map(([u, l]) => '<label><input type="checkbox" data-fiuso="' + u + '"' + ((fi.usos || []).includes(u) ? " checked" : "") + '> ' + esc(l) + '</label>').join("") + '</div>';
  h += '<label>Marcas</label><input id="fiMarcas" placeholder="Ej.: La Costeña, Los García" value="' + esc(fi.marcas) + '">';
  h += '<label>Lo que NO debe decir <span class="muted small">(opcional, separado por comas)</span></label><input id="fiNo" placeholder="Ej.: importado, sin azúcar" value="' + esc(fi.noDecir) + '">';
  h += '<button class="btn verde" id="btnFicha">Guardar ficha</button>';
  const p = S.banco.productos[k], todas = [...(p.ganchos || []), ...(p.frases || [])], malas = todas.filter(t => !fraseOk(t, fi)).length;
  if (malas) h += '<p class="small" style="margin-bottom:0">ℹ️ ' + malas + ' frase' + (malas > 1 ? "s" : "") + ' de este producto no cuadra' + (malas > 1 ? "n" : "") + ' con la ficha y no se usará' + (malas > 1 ? "n" : "") + ' (están marcadas con 🚫 abajo).</p>';
  return h + '</div>';
}
function bindFicha(k){
  const q = id => document.getElementById(id); if (!q("btnFicha")) return;
  q("fiTemp").onchange = () => q("fiFechas").classList.toggle("hidden", !q("fiTemp").checked);
  q("btnFicha").onclick = async () => {
    const todo = q("fiTodo").checked, temp = q("fiTemp").checked, d = q("fiDesde").value, h = q("fiHasta").value;
    if (temp && (!d || !h)) { toast("Elige las fechas de la temporada"); return; }
    if (!todo && !temp) { toast("Marca \"Todo el año\", \"De temporada\" o las dos"); return; }
    S.fichas[k] = { viene: q("fiViene").value, menudeo: q("fiMen").value, mayoreo: q("fiMay").value, todoAnio: todo,
      temporada: temp ? { desde: d.slice(5), hasta: h.slice(5) } : null,
      usos: [...document.querySelectorAll("[data-fiuso]")].filter(i => i.checked).map(i => i.dataset.fiuso),
      marcas: q("fiMarcas").value.trim(), noDecir: q("fiNo").value.trim() };
    await guardarFichas(); toast("✅ Ficha guardada"); render();
  };
}

/* ---------- Revisar todas las fotos con IA ---------- */
function vRevisarFotos(){
  if (!iaLista() || !S.fotos.length) return "";
  let h = '<div class="card"><h3>🔍 Revisar mis fotos con IA</h3><p class="muted small">La IA mira cada foto y te avisa si el producto que tiene no coincide. No cambia nada sin que tú lo confirmes. Tarda unos ' + Math.max(1, Math.ceil(S.fotos.length * (S.ia.proveedor === "gemini" ? 15 : 5) / 60)) + ' min (puedes seguir usando la app, pero no la cierres).</p>';
  h += S.revOcupada ? '<div class="aviso small">⏳ ' + esc(S.revMsg || "Revisando…") + '</div><button class="btn borde" id="btnRevStop">Detener</button>' : '<button class="btn claro" id="btnRev">🔍 Revisar ' + S.fotos.length + ' fotos</button>';
  (S.revFotos || []).forEach((x, i) => {
    const f = fotoById(x.fid); if (!f) return;
    const actual = (S.banco.productos[f.prod] || {}).nombre || "sin producto", nuevo = x.clave ? S.banco.productos[x.clave].nombre : x.nombre;
    h += '<div class="post" style="cursor:default;margin-top:8px"><img src="' + urlFoto(f) + '" alt=""><div class="bd"><div class="small">Está como <b>' + esc(actual) + '</b>; la IA cree que es <b>' + esc(nuevo) + '</b>' + (x.clave ? "" : " (producto nuevo)") + '.</div>' + (x.explicacion ? '<div class="muted small">' + esc(x.explicacion) + '</div>' : "") +
      '<div class="row" style="margin-top:6px">' + (x.clave ? '<button class="btn verde" style="margin:0;padding:8px" data-rev-si="' + i + '">Cambiar</button>' : '<button class="btn claro" style="margin:0;padding:8px" data-foto="' + f.id + '">Abrir foto</button>') + '<button class="btn borde" style="margin:0;padding:8px" data-rev-no="' + i + '">Dejar así</button></div></div></div>';
  });
  if (S.revFin && !S.revOcupada && !(S.revFotos || []).length) h += '<p class="small" style="margin-bottom:0">✅ Todas tus fotos coinciden con su producto.</p>';
  return h + '</div>';
}
async function revisarFotos(){
  S.revOcupada = true; S.revStop = false; S.revFotos = []; S.revFin = false;
  const lista = S.fotos.slice();
  for (let i = 0; i < lista.length && !S.revStop; i++) {
    const f = lista[i]; S.revMsg = "Revisando foto " + (i + 1) + " de " + lista.length + "…"; if (vista() === "mas") render();
    try {
      const r = await identificarFotoIA(f);
      if (r.confianza !== "baja" && (r.clave || r.nombre) && r.clave !== f.prod && !(r.clave === "" && f.prod === "tienda")) S.revFotos.push({ fid: f.id, clave: r.clave, nombre: r.nombre, explicacion: r.explicacion });
    } catch(e){ if (/límite/.test(e.message)) { await esperar(60000); i--; continue; } }
    if (i < lista.length - 1) await pausaIA();
  }
  S.revOcupada = false; S.revFin = true; S.revMsg = "";
  toast(S.revFotos.length ? "🔍 " + S.revFotos.length + " fotos para revisar" : "✅ Revisión terminada", 4000); render();
}
function bindRevisarFotos(){
  const q = id => document.getElementById(id);
  q("btnRev") && (q("btnRev").onclick = () => revisarFotos());
  q("btnRevStop") && (q("btnRevStop").onclick = () => { S.revStop = true; S.revMsg = "Deteniendo…"; render(); });
  document.querySelectorAll("[data-rev-si]").forEach(b => b.onclick = async () => {
    const x = S.revFotos[Number(b.dataset.revSi)], f = fotoById(x.fid);
    if (f) { f.prod = x.clave; const p = prodDe(f); if (p) f.categoria = p.cat; await fotoPut(f); }
    S.revFotos.splice(Number(b.dataset.revSi), 1); toast("Cambiada"); render();
  });
  document.querySelectorAll("[data-rev-no]").forEach(b => b.onclick = () => { S.revFotos.splice(Number(b.dataset.revNo), 1); render(); });
}
