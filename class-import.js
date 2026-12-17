/* Maths Quest: import a class list from an Excel (.xlsx) or CSV file into the Add children table.
   No outside libraries: .xlsx files are opened in the browser. Nothing is uploaded anywhere. */
(function () {
  "use strict";

  /* ---------- CSV ---------- */
  function parseCSV(text) {
    text = text.replace(/^\uFEFF/, "");
    const first = text.split(/\r?\n/)[0] || "";
    const sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ";" : (first.includes("\t") && !first.includes(",") ? "\t" : ",");
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += ch;
      } else if (ch === '"') q = true;
      else if (ch === sep) { row.push(cell); cell = ""; }
      else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
      else cell += ch;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  /* ---------- XLSX (zip + XML) ---------- */
  async function inflate(bytes) {
    const ds = new DecompressionStream("deflate-raw");
    const out = new Response(new Blob([bytes]).stream().pipeThrough(ds));
    return new Uint8Array(await out.arrayBuffer());
  }
  async function unzip(buf) {
    const dv = new DataView(buf), u8 = new Uint8Array(buf), files = {};
    let eocd = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 70000); i--) { if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
    if (eocd < 0) throw new Error("not a zip");
    const count = dv.getUint16(eocd + 10, true); let p = dv.getUint32(eocd + 16, true);
    const dec = new TextDecoder();
    for (let n = 0; n < count; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
      const nlen = dv.getUint16(p + 28, true), elen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
      const off = dv.getUint32(p + 42, true), name = dec.decode(u8.subarray(p + 46, p + 46 + nlen));
      files[name] = { method, csize, off };
      p += 46 + nlen + elen + clen;
    }
    return {
      names: Object.keys(files),
      async read(name) {
        const f = files[name]; if (!f) return null;
        const ln = dv.getUint16(f.off + 26, true), le = dv.getUint16(f.off + 28, true);
        const data = u8.subarray(f.off + 30 + ln + le, f.off + 30 + ln + le + f.csize);
        const raw = f.method === 8 ? await inflate(data) : data;
        return new TextDecoder().decode(raw);
      }
    };
  }
  const colNum = ref => { let n = 0; for (const ch of ref.replace(/\d+/g, "")) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  async function parseXLSX(buf) {
    const z = await unzip(buf), xml = s => new DOMParser().parseFromString(s, "application/xml");
    const strings = [];
    const ss = await z.read("xl/sharedStrings.xml");
    if (ss) xml(ss).querySelectorAll("si").forEach(si => strings.push([...si.getElementsByTagName("t")].map(t => t.textContent).join("")));
    // First sheet in the workbook's order
    let sheetPath = null;
    try {
      const wb = xml(await z.read("xl/workbook.xml")), rels = xml(await z.read("xl/_rels/workbook.xml.rels"));
      const first = wb.getElementsByTagName("sheet")[0];
      const rid = first && (first.getAttribute("r:id") || first.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id"));
      const rel = [...rels.getElementsByTagName("Relationship")].find(r => r.getAttribute("Id") === rid);
      if (rel) { const t = rel.getAttribute("Target").replace(/^\/?xl\//, "").replace(/^\//, ""); sheetPath = "xl/" + t; }
    } catch (e) { /* fall back below */ }
    if (!sheetPath || !z.names.includes(sheetPath)) sheetPath = z.names.filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort()[0];
    if (!sheetPath) throw new Error("no sheet");
    const sh = xml(await z.read(sheetPath)), rows = [];
    sh.querySelectorAll("sheetData > row").forEach(r => {
      const out = [];
      r.querySelectorAll("c").forEach(c => {
        const t = c.getAttribute("t"), v = c.getElementsByTagName("v")[0];
        let val = "";
        if (t === "s" && v) val = strings[+v.textContent] || "";
        else if (t === "inlineStr") val = [...c.getElementsByTagName("t")].map(x => x.textContent).join("");
        else if (v) val = v.textContent;
        out[colNum(c.getAttribute("r") || "A")] = val;
      });
      rows.push(Array.from(out, x => x == null ? "" : String(x)));
    });
    return rows;
  }

  /* ---------- Work out which column is which ---------- */
  function toChildren(rows) {
    rows = rows.map(r => r.map(c => String(c || "").replace(/\s+/g, " ").trim())).filter(r => r.some(Boolean));
    if (!rows.length) return [];
    const isId = h => /\b(id|ref|number|no\.?|admission|upn|code)\b/i.test(h) && !/name/i.test(h);
    const isFirst = h => /first|given|fore|^name ?1/i.test(h);
    const isLast = h => /last|sur|family|^name ?2/i.test(h);
    const isFull = h => /^(student|pupil|child|full)?\s*name$/i.test(h) || /full name/i.test(h);
    let hi = -1, map = null;
    for (let i = 0; i < Math.min(5, rows.length); i++) {
      const r = rows[i];
      if (r.some(isFirst) || r.some(isLast) || r.some(isFull)) {
        hi = i;
        map = { id: r.findIndex(isId), first: r.findIndex(isFirst), last: r.findIndex(isLast), full: r.findIndex(h => isFull(h) && !isFirst(h) && !isLast(h)) };
        break;
      }
    }
    const data = hi >= 0 ? rows.slice(hi + 1) : rows;
    if (!map) {
      const w = Math.max(...data.map(r => r.length));
      const numericFirst = data.filter(r => /^\d+$/.test(r[0] || "")).length > data.length / 2;
      map = w >= 3 ? { id: 0, first: 1, last: 2, full: -1 } : w === 2 ? (numericFirst ? { id: 0, first: -1, last: -1, full: 1 } : { id: -1, first: 0, last: 1, full: -1 }) : { id: -1, first: -1, last: -1, full: 0 };
    }
    return data.map(r => {
      let first = map.first >= 0 ? r[map.first] || "" : "", last = map.last >= 0 ? r[map.last] || "" : "";
      if (!first && map.full >= 0) { const parts = (r[map.full] || "").split(" "); first = parts.shift() || ""; last = last || parts.join(" "); }
      return [map.id >= 0 ? r[map.id] || "" : "", first, last];
    }).filter(v => v[1] || v[2]);
  }

  /* ---------- Fill the table ---------- */
  window.kidTableFile = async function (id, input) {
    const file = input.files && input.files[0], note = document.getElementById(id + "-fmsg");
    const say = (t, bad) => { if (note) { note.textContent = t; note.className = "kt-fmsg" + (bad ? " bad" : ""); } };
    if (!file) return;
    try {
      let rows;
      if (/\.xlsx$/i.test(file.name)) rows = await parseXLSX(await file.arrayBuffer());
      else if (/\.(csv|txt)$/i.test(file.name)) rows = parseCSV(await file.text());
      else { say("Please choose an Excel file (.xlsx) or a CSV file. Older .xls files: open them in Excel and save as .xlsx first.", true); input.value = ""; return; }
      const kids = toChildren(rows);
      if (!kids.length) { say("No names found in that file. Make sure it has columns for first name and last name.", true); input.value = ""; return; }
      const tb = document.querySelector("#" + id + " tbody");
      [...tb.querySelectorAll("tr")].forEach(tr => { if (![...tr.querySelectorAll("input")].some(i => i.value.trim())) tr.remove(); });
      kids.forEach(v => {
        window.kidTableAdd(id);
        const tr = tb.lastElementChild;
        tr.querySelector(".kt-n").value = v[0]; tr.querySelector(".kt-f").value = v[1]; tr.querySelector(".kt-l").value = v[2];
      });
      document.activeElement && document.activeElement.blur && document.activeElement.blur();
      const missing = kids.filter(v => !v[1] || !v[2]).length;
      say(kids.length + (kids.length === 1 ? " child" : " children") + " found in " + file.name + ". Check the names below, then click Add and make codes." + (missing ? " " + missing + " still need a first or last name." : ""), !!missing);
    } catch (e) {
      say("That file could not be opened. Try saving it again as .xlsx or .csv.", true);
    }
    input.value = "";
  };
})();
