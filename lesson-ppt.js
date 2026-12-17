/* Maths Quest: download a lesson as an editable PowerPoint file (.pptx).
   Text, questions and notes stay editable in PowerPoint. Pictures and worked examples are added as images.
   Uses PptxGenJS (libdoc/pptxgen.bundle.js), loaded only when a teacher downloads. Nothing is uploaded. */
(function () {
  "use strict";
  const NAVY = "1B2445", BLUE = "0597E4", GOLD = "FFBC04", CREAM = "FEF6E1", MUTED = "5B7177";
  const FONT = "Arial";
  let LIB = null;
  function loadLib() {
    if (window.PptxGenJS) return Promise.resolve(window.PptxGenJS);
    if (LIB) return LIB;
    LIB = new Promise((res, rej) => {
      const s = document.createElement("script"); s.src = "libdoc/pptxgen.bundle.js";
      s.onload = () => res(window.PptxGenJS); s.onerror = () => { LIB = null; rej(new Error("pptx")); };
      document.head.appendChild(s);
    });
    return LIB;
  }
  const hex = c => String(c || BLUE).replace("#", "").toUpperCase();
  const clean = t => String(t == null ? "" : t).replace(/\s+/g, " ").trim();

  /* ---------- pictures ---------- */
  function loadImg(src) {
    return new Promise(res => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  }
  async function toPng(img, w, h, bg) {
    const k = 2, c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
    const x = c.getContext("2d"); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); }
    x.drawImage(img, 0, 0, c.width, c.height);
    try { return { data: c.toDataURL("image/png"), w, h }; } catch (e) { return null; }
  }
  async function svgToPng(svgStr) {
    if (!svgStr) return null;
    let w, h; const vb = svgStr.match(/viewBox="([\d.\s-]+)"/);
    if (vb) { const v = vb[1].trim().split(/\s+/).map(Number); w = v[2]; h = v[3]; }
    else { const mw = svgStr.match(/\swidth="([\d.]+)/), mh = svgStr.match(/\sheight="([\d.]+)/); w = mw ? +mw[1] : 300; h = mh ? +mh[1] : 200; }
    let s = svgStr.replace(/<svg([^>]*?)style="[^"]*"/, "<svg$1");
    if (!/xmlns=/.test(s)) s = s.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    s = s.replace(/<svg([^>]*?)\swidth="[^"]*"/, "<svg$1").replace(/<svg([^>]*?)\sheight="[^"]*"/, "<svg$1").replace("<svg", `<svg width="${w}" height="${h}"`);
    const img = await loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s));
    return img ? toPng(img, w, h, "#FFFFFF") : null;
  }
  async function urlToPng(src) {
    const img = await loadImg(src); if (!img) return null;
    const w = img.naturalWidth || img.width || 300, h = img.naturalHeight || img.height || 300;
    return toPng(img, Math.min(w, 1200), Math.min(w, 1200) * h / w, null);
  }
  /* a question's picture may be an <svg>, a table or simple boxes */
  async function visual(v) {
    if (!v) return null;
    const box = document.createElement("div"); box.innerHTML = v;
    const svg = box.querySelector("svg"); if (svg) return { img: await svgToPng(svg.outerHTML) };
    const tb = box.querySelector("table");
    if (tb) return { table: [...tb.querySelectorAll("tr")].map(tr => [...tr.children].map(td => clean(td.textContent))) };
    const leaves = [...box.querySelectorAll("div,p,li")].filter(d => !d.querySelector("div,p,li")).map(d => clean(d.textContent)).filter(Boolean);
    const t = leaves.length > 1 ? leaves.join("\n") : clean(box.textContent); return t ? { text: t } : null;
  }
  const FRIEND = {};
  async function friend(name) {
    if (FRIEND[name] !== undefined) return FRIEND[name];
    try { const r = await fetch("img/friend-" + name + ".svg"); FRIEND[name] = r.ok ? await svgToPngTransparent(await r.text()) : null; }
    catch (e) { FRIEND[name] = null; }
    return FRIEND[name];
  }
  async function svgToPngTransparent(s) {
    const vb = s.match(/viewBox="([\d.\s-]+)"/); const v = vb ? vb[1].trim().split(/\s+/).map(Number) : [0, 0, 200, 200];
    if (!/xmlns=/.test(s)) s = s.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    s = s.replace(/<svg([^>]*?)\swidth="[^"]*"/, "<svg$1").replace(/<svg([^>]*?)\sheight="[^"]*"/, "<svg$1").replace("<svg", `<svg width="${v[2]}" height="${v[3]}"`);
    const img = await loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s));
    return img ? toPng(img, v[2], v[3], null) : null;
  }
  const fit = (p, maxW, maxH) => { const k = Math.min(maxW / p.w, maxH / p.h); return { w: p.w * k, h: p.h * k }; };

  /* ---------- text helpers ---------- */
  function bodyRuns(b, size) {
    const out = [];
    String(b || "").split("\n").forEach(l => {
      if (!l.trim()) return;
      const bullet = /^- /.test(l);
      out.push({ text: clean(bullet ? l.slice(2) : l), options: { bullet: bullet ? { indent: 18 } : false, breakLine: true, fontSize: size || 18, color: NAVY, paraSpaceAfter: 6 } });
    });
    return out;
  }
  function ansText(q) { return String(q.a) + (q.unit && !/[a-z%\u00b0\u00b2\u00b3]$/i.test(q.a) ? " " + q.unit : ""); }

  /* ---------- one slide frame (coloured band, step label, title, shape friend) ---------- */
  async function frame(pptx, sl, idx, sub) {
    const th = window.LQVis ? window.LQVis.theme(sl, idx) : { c: "#1D5FD1", bg: "#E8F0FF", friend: "square", say: "" };
    const s = pptx.addSlide();
    s.background = { color: CREAM };
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 1.05, fill: { color: hex(th.bg) }, line: { color: hex(th.bg) } });
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 1.05, w: 10, h: 0.06, fill: { color: hex(th.c) }, line: { color: hex(th.c) } });
    if (sl.step) s.addText(clean(sl.step).toUpperCase(), { x: 0.4, y: 0.1, w: 7.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: hex(th.c), charSpacing: 2 });
    s.addText(clean(sl.h || "") + (sub ? "  \u00b7  " + sub : ""), { x: 0.4, y: sl.step ? 0.38 : 0.2, w: 7.9, h: 0.6, fontFace: FONT, fontSize: 24, bold: true, color: NAVY, fit: "shrink" });
    const f = await friend(th.friend || "square");
    if (f) { const d = fit(f, 0.9, 0.95); s.addImage({ data: f.data, x: 9.5 - d.w, y: 0.06, w: d.w, h: d.h }); }
    s.addText("Maths Quest", { x: 0.4, y: 5.28, w: 4, h: 0.25, fontFace: FONT, fontSize: 9, color: MUTED });
    return { s, th };
  }

  /* questions laid out in a grid, answers go to the notes */
  async function questionSlides(pptx, sl, idx, qs, sub, introText, notes) {
    qs = (qs || []).map(q => window.LQVis && LQVis.vq ? LQVis.vq(q) : q);
    const per = qs.some(q => q.v) ? 4 : 6, pages = Math.max(1, Math.ceil(qs.length / per));
    for (let p = 0; p < pages; p++) {
      const part = qs.slice(p * per, p * per + per);
      const { s } = await frame(pptx, sl, idx, (sub ? sub : "") + (pages > 1 ? (sub ? " " : "") + "(" + (p + 1) + " of " + pages + ")" : ""));
      let top = 1.3;
      if (introText && p === 0) {
        const runs = bodyRuns(introText, 15);
        if (runs.length) { s.addText(runs, { x: 0.4, y: top, w: 9.2, h: 0.55, fontFace: FONT, valign: "top", fit: "shrink" }); top += 0.6; }
      }
      const cols = part.length > 2 ? 2 : part.length || 1, rows = Math.ceil(part.length / cols) || 1;
      const cw = (9.2 - (cols - 1) * 0.2) / cols, ch = (5.15 - top - (rows - 1) * 0.15) / rows;
      for (let k = 0; k < part.length; k++) {
        const q = part[k], n = p * per + k + 1, x = 0.4 + (k % cols) * (cw + 0.2), y = top + Math.floor(k / cols) * (ch + 0.15);
        s.addShape(pptx.ShapeType.roundRect, { x, y, w: cw, h: ch, rectRadius: 0.12, fill: { color: "FFFFFF" }, line: { color: "D6EAF5", width: 1.5 } });
        const txt = [{ text: "Question " + n + (q.code ? "  \u00b7  " + q.code : ""), options: { fontSize: 10, bold: true, color: hex(BLUE), breakLine: true } },
          { text: clean(q.q), options: { fontSize: part.length > 4 ? 13 : 15, bold: true, color: NAVY, breakLine: true } }];
        if (q.t === "choice" && q.c) txt.push({ text: q.c.map(clean).join("     "), options: { fontSize: 13, color: NAVY } });
        const vis = await visual(q.v);
        const textH = vis ? Math.min(ch * 0.45, 1.0) : ch - 0.1;
        s.addText(txt, { x: x + 0.12, y: y + 0.06, w: cw - 0.24, h: textH, fontFace: FONT, valign: "top", fit: "shrink" });
        if (vis && vis.img) { const d = fit(vis.img, cw - 0.3, ch - textH - 0.15); s.addImage({ data: vis.img.data, x: x + (cw - d.w) / 2, y: y + textH + 0.08, w: d.w, h: d.h }); }
        else if (vis && vis.table) s.addTable(vis.table.map((r, ri) => r.map(c => ({ text: c, options: { bold: ri === 0, fontSize: 11, color: NAVY } }))), { x: x + 0.15, y: y + textH + 0.08, w: cw - 0.3, border: { type: "solid", color: "9ED8F5", pt: 1 }, fontFace: FONT });
        else if (vis && vis.text) s.addText(vis.text, { x: x + 0.15, y: y + textH + 0.05, w: cw - 0.3, h: ch - textH - 0.1, fontSize: 13, color: NAVY, fontFace: FONT, valign: "top", fit: "shrink" });
      }
      const ans = part.map((q, k) => "Q" + (p * per + k + 1) + ": " + (q.t === "open" ? "Example: " : "") + ansText(q)).join("\n");
      s.addNotes(((notes ? notes + "\n\n" : "") + (ans ? "Answers\n" + ans : "")).trim());
    }
  }

  async function addSlide(pptx, sl, idx) {
    const notes = sl.notes ? "Teacher notes: " + sl.notes : "";
    if (sl.t === "diff") {
      const G = sl.groups || [];
      if (!G.length) return addSlide(pptx, Object.assign({}, sl, { t: "text" }), idx);
      for (const g of G) await questionSlides(pptx, sl, idx, g.qs, g.n + " group (" + g.f + "\u2013" + g.t + "%)", sl.b, notes);
      return;
    }
    if (sl.t === "qs" || (sl.t === "task" && sl.qs && sl.qs.length)) return questionSlides(pptx, sl, idx, sl.qs, "", sl.b, notes);
    if (sl.t === "board" && sl.m && sl.m.frames && sl.m.frames.length && !sl.m.frames.some(f => f.svg)) {
      const F = sl.m.frames, { s } = await frame(pptx, sl, idx);
      let top = 1.3;
      const head = clean(sl.m.title || sl.b);
      if (head) { s.addText(head, { x: 0.4, y: top, w: 9.2, h: 0.5, fontSize: 20, bold: true, color: NAVY, fontFace: FONT, fit: "shrink" }); top += 0.6; }
      const bh = Math.min(0.85, (4.95 - top - (F.length - 1) * 0.12) / F.length);
      F.forEach((f, k) => s.addText([{ text: "Step " + (k + 1) + "  ", options: { bold: true, color: BLUE } }, { text: clean(f.say), options: { color: NAVY } }],
        { x: 0.4, y: top + k * (bh + 0.12), w: 9.2, h: bh, fontSize: 18, fontFace: FONT, fill: { color: "FFFFFF" }, line: { color: k === F.length - 1 ? GOLD : "D6EAF5", width: 1.5 }, margin: 10, valign: "middle", fit: "shrink" }));
      s.addNotes(((notes ? notes + "\n\n" : "") + "Reveal one step at a time, then open the " + (sl.paper ? "squared paper" : "whiteboard") + " in Maths Quest and try one together.").trim());
      return;
    }
    if (sl.t === "board" && sl.m && sl.m.frames && sl.m.frames.length) {
      const F = sl.m.frames;
      for (let k = 0; k < F.length; k++) {
        const { s } = await frame(pptx, sl, idx, "Step " + (k + 1) + " of " + F.length);
        let top = 1.3;
        if (k === 0 && (sl.m.title || sl.b)) { s.addText(clean(sl.m.title || sl.b), { x: 0.4, y: top, w: 9.2, h: 0.45, fontSize: 16, bold: true, color: NAVY, fontFace: FONT, fit: "shrink" }); top += 0.5; }
        const p = await svgToPng(F[k].svg);
        if (p) { const d = fit(p, 9.0, 4.9 - top - 0.75); s.addImage({ data: p.data, x: (10 - d.w) / 2, y: top, w: d.w, h: d.h }); top += d.h + 0.1; }
        s.addText([{ text: "Step " + (k + 1) + "  ", options: { bold: true, color: hex(BLUE) } }, { text: clean(F[k].say), options: { color: NAVY } }],
          { x: 0.4, y: Math.min(top, 4.45), w: 9.2, h: 0.7, fontSize: 16, fontFace: FONT, fill: { color: "FFFFFF" }, line: { color: GOLD, width: 1.5 }, margin: 8, fit: "shrink" });
        s.addNotes(notes);
      }
      return;
    }
    const { s } = await frame(pptx, sl, idx);
    let top = 1.3; const isLI = /learning intention/i.test(sl.step || "");
    if (isLI) {
      let wal = "", crit = [], rest = [];
      String(sl.b || "").split("\n").forEach(l => { const m = /^we are learning to:?\s*(.*)$/i.exec(l.trim()); if (m) wal = m[1]; else if (/^- /.test(l)) crit.push(l.slice(2)); else if (l.trim() && !/^success criteria:?$/i.test(l.trim())) rest.push(l); });
      const runs = [];
      if (wal) runs.push({ text: "We are learning to: ", options: { bold: true, color: hex(BLUE), fontSize: 20 } }, { text: clean(wal), options: { color: NAVY, fontSize: 20, breakLine: true } });
      rest.forEach(l => runs.push({ text: clean(l), options: { color: NAVY, fontSize: 16, breakLine: true } }));
      if (crit.length) { runs.push({ text: " ", options: { breakLine: true, fontSize: 8 } }, { text: "Success criteria", options: { bold: true, color: hex(BLUE), fontSize: 16, breakLine: true } }); crit.forEach(c => runs.push({ text: clean(c), options: { bullet: { indent: 18 }, color: NAVY, fontSize: 16, breakLine: true } })); }
      if (sl.kw && sl.kw.length) runs.push({ text: " ", options: { breakLine: true, fontSize: 8 } }, { text: "Key words: ", options: { bold: true, color: hex(BLUE), fontSize: 15 } }, { text: sl.kw.map(clean).join(" \u00b7 "), options: { color: NAVY, fontSize: 15 } });
      s.addText(runs, { x: 0.4, y: top, w: 9.2, h: 3.8, fontFace: FONT, valign: "top", fit: "shrink" });
    } else {
      const runs = bodyRuns(sl.b, 18);
      let h = sl.img || sl.v || sl.pyp ? 1.6 : 3.8;
      if (runs.length) { s.addText(runs, { x: 0.4, y: top, w: 9.2, h, fontFace: FONT, valign: "top", fit: "shrink" }); top += h + 0.1; }
      if (sl.pyp) {
        const p = sl.pyp, r = [];
        if (p.iq) r.push({ text: "Our inquiry question: ", options: { bold: true, color: hex(BLUE) } }, { text: clean(p.iq), options: { color: NAVY, breakLine: true } });
        if (p.concept) r.push({ text: "Concept: ", options: { bold: true, color: hex(BLUE) } }, { text: clean(p.concept), options: { color: NAVY, breakLine: true } });
        if ((p.atl || []).length) r.push({ text: "ATL skills: ", options: { bold: true, color: hex(BLUE) } }, { text: p.atl.map(a => clean(typeof a === "string" ? a : (a.s || a.skill || a.n || ""))).filter(Boolean).join(" \u00b7 "), options: { color: NAVY } });
        if (r.length) { s.addText(r, { x: 0.4, y: top, w: 9.2, h: 1.1, fontSize: 15, fontFace: FONT, fill: { color: "FFFFFF" }, line: { color: GOLD, width: 1.5 }, margin: 8, valign: "top", fit: "shrink" }); top += 1.2; }
      }
      const pic = sl.img ? await urlToPng(sl.img) : (sl.v ? (await visual(sl.v) || {}).img : null);
      if (pic) { const d = fit(pic, 9.2, 5.1 - top); s.addImage({ data: pic.data, x: (10 - d.w) / 2, y: top, w: d.w, h: d.h }); }
      if (sl.t === "board" && !sl.m) s.addText("Open the " + (sl.paper ? "squared paper" : "whiteboard") + " in Maths Quest to model this.", { x: 0.4, y: 4.75, w: 9.2, h: 0.35, fontSize: 13, color: MUTED, fontFace: FONT });
    }
    s.addNotes(notes);
  }

  async function titleSlide(pptx, L) {
    const s = pptx.addSlide(); s.background = { color: "FFFFFF" };
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 5.2, w: 10, h: 0.425, fill: { color: GOLD }, line: { color: GOLD } });
    const logo = await urlToPng("img/logo.png");
    if (logo) { const d = fit(logo, 3.0, 2.6); s.addImage({ data: logo.data, x: (10 - d.w) / 2, y: 0.35, w: d.w, h: d.h }); }
    s.addText(clean(L.title || "Lesson"), { x: 0.6, y: 3.05, w: 8.8, h: 0.9, align: "center", fontFace: FONT, fontSize: 30, bold: true, color: NAVY, fit: "shrink" });
    const G = window.LabGen, codes = L.objectives && L.objectives.length ? L.objectives : [], sub = [];
    if (typeof window.GL === "function" && L.grade != null) sub.push(window.GL(L.grade));
    else if (typeof GL === "function" && L.grade != null) sub.push(GL(L.grade));
    if (L.class_name) sub.push("Class " + L.class_name);
    codes.forEach(c => { const o = G && G.BYCODE && G.BYCODE[c]; sub.push(c + (o ? ": " + o.text : "")); });
    if (sub.length) s.addText(sub.map(clean).join("  \u00b7  "), { x: 0.6, y: 3.95, w: 8.8, h: 0.9, align: "center", fontFace: FONT, fontSize: 15, color: MUTED, fit: "shrink", valign: "top" });
  }

  async function download(lesson, btn) {
    if (!lesson || !(lesson.slides || []).length) { if (window.toast) toast("This lesson has no slides yet"); return; }
    const label = btn ? btn.textContent : ""; if (btn) { btn.disabled = true; btn.textContent = "Making PowerPoint\u2026"; }
    try {
      const P = await loadLib(); const pptx = new P();
      pptx.layout = "LAYOUT_16x9"; pptx.title = clean(lesson.title || "Maths Quest lesson"); pptx.company = "Maths Quest";
      await titleSlide(pptx, lesson);
      for (let i = 0; i < lesson.slides.length; i++) await addSlide(pptx, lesson.slides[i], i);
      const name = (clean(lesson.title || "Maths Quest lesson").replace(/[^A-Za-z0-9 _.-]/g, "").slice(0, 80) || "Maths Quest lesson") + ".pptx";
      await pptx.writeFile({ fileName: name });
      if (window.toast) toast("PowerPoint downloaded");
    } catch (e) {
      console.error(e); if (window.toast) toast("The PowerPoint could not be made. Please try again.");
    }
    if (btn) { btn.disabled = false; btn.textContent = label; }
  }
  window.LessonPPT = { download };
})();
