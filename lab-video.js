/* Maths Quest: "Watch how" worked-example videos in the Maths Lab.
   Plays a worked example for the objective step by step, like a short video, with the soft voice reading each step.
   Worked examples come from LQVis.model(code), the same ones teachers see in lessons, so every objective has one. */
(function () {
  "use strict";
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const plain = t => String(t).replace(/__/g, " blank ").replace(/\u00d7/g, " times ").replace(/\u00f7/g, " divided by ").replace(/\u2212/g, " minus ");
  const stepMs = t => Math.max(3800, 1400 + String(t || "").split(/\s+/).length * 430);
  const fmt = ms => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  function css() {
    if (document.getElementById("lvidcss")) return;
    const st = document.createElement("style"); st.id = "lvidcss";
    st.textContent = `
.lvid-ov{position:fixed;inset:0;z-index:9999;background:rgba(27,36,69,.55);display:flex;align-items:center;justify-content:center;padding:14px}
.lvid{background:#1B2445;color:#fff;border-radius:24px;width:min(760px,100%);max-height:96vh;overflow:auto;padding:18px 18px 14px;box-shadow:0 18px 50px rgba(0,0,0,.35);font-family:Nunito,Arial,sans-serif}
.lvid-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.lvid-top .t{flex:1;min-width:0}
.lvid-top .k{color:#FFBC04;font:800 15px Nunito,Arial,sans-serif}
.lvid-top .h{font:700 20px Fredoka,Nunito,Arial,sans-serif;line-height:1.25;margin-top:2px}
.lvid-x{all:unset;cursor:pointer;width:40px;height:40px;border-radius:50%;background:#33406A;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}
.lvid-x:focus-visible,.lvid-c button:focus-visible{outline:3px solid #45C1FD;outline-offset:2px}
.lvid-stage{background:#fff;border-radius:16px;min-height:220px;display:flex;align-items:center;justify-content:center;padding:14px;color:#1B2445;position:relative;overflow:hidden}
.lvid-stage svg{width:100%!important;max-width:620px!important;height:auto;max-height:46vh}
.lvid-stage .big{font:700 26px Fredoka,Nunito,Arial,sans-serif;text-align:center;line-height:1.35;padding:20px}
.lvid-fr{animation:lvidIn .45s ease}
@keyframes lvidIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lvid-fr{animation:none}}
.lvid-say{margin-top:12px;background:#26305A;border-left:5px solid #FFBC04;border-radius:12px;padding:12px 14px;font:700 18px Nunito,Arial,sans-serif;line-height:1.4;min-height:52px}
.lvid-bar{height:6px;background:#33406A;border-radius:4px;margin:14px 0 10px;overflow:hidden}
.lvid-bar i{display:block;height:100%;background:#45C1FD;border-radius:4px;width:0}
.lvid-c{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.lvid-c button{all:unset;cursor:pointer;border-radius:12px;padding:9px 14px;background:#33406A;color:#fff;font:800 15px Nunito,Arial,sans-serif}
.lvid-c button.pri{background:#FF910C}
.lvid-c button[disabled]{opacity:.4;cursor:default}
.lvid-c .tm{margin-left:auto;color:#C9D3F0;font:700 14px Nunito,Arial,sans-serif}
.lvid-dots{display:flex;gap:6px;justify-content:center;margin-top:10px}
.lvid-dots b{width:9px;height:9px;border-radius:50%;background:#33406A}
.lvid-dots b.on{background:#FFBC04}
.lab .lbtn.lvbtn{background:#FFF3DA;border-color:#FFBC04;color:#1B2445}`;
    document.head.appendChild(st);
  }

  /* ===================== worked examples that match the question ===================== */
  const NAV = "#1B2445", BLU = "#0597E4", RED = "#D9472B", GRN = "#1E9E5A", GRY = "#9AA9AE";
  const fm = n => { const neg = n < 0; n = Math.abs(n); const [i, d] = String(n).split("."); return (neg ? "\u2212" : "") + i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (d ? "." + d : ""); };
  const sv = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;height:auto;display:block;margin:0 auto" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  const tx = (x, y, s, o) => { o = o || {}; return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-family="Nunito,Arial,sans-serif" font-weight="${o.w || 800}" font-size="${o.s || 40}" fill="${o.c || NAV}">${E(s)}</text>`; };
  const N = s => Number(String(s).replace(/,/g, ""));
  const tmpl = q => String(q).replace(/\d[\d,.]*/g, "#").replace(/\b[A-Z][a-z]+\b/g, "W");
  const yearOf = code => { const m = /^Y(\d)/.exec(code); return m ? +m[1] : 0; };

  /* a question of the same kind as the child's, with different numbers */
  function sibling(code, cur) {
    const G = window.LabGen; if (!G || !cur) return cur;
    const want = tmpl(cur.q);
    for (let i = 0; i < 120; i++) { const q = G.make(code); if (tmpl(q.q) === want && q.q !== cur.q) return q; }
    return cur;
  }

  /* short division (bus stop) */
  function shortDiv(a, d) {
    const ds = String(a).split(""), n = ds.length, cw = 62, x0 = 120, W = x0 + n * cw + 120;
    const st = { q: Array(n).fill(""), carry: Array(n).fill(""), hl: -1, rem: "" };
    const draw = () => {
      let h = tx(70, 150, d, { s: 44 });
      h += `<path d="M92 92 L92 170 M92 92 L${x0 + n * cw + 10} 92" stroke="${NAV}" stroke-width="5" fill="none"/>`;
      for (let i = 0; i < n; i++) {
        const x = x0 + i * cw + cw / 2;
        if (st.hl === i) h += `<rect x="${x - cw / 2 + 4}" y="20" width="${cw - 8}" height="150" rx="10" fill="#FFF1C2"/>`;
        h += tx(x, 150, ds[i], { s: 44 });
        if (st.carry[i]) h += tx(x - 22, 128, st.carry[i], { s: 22, c: RED });
        if (st.q[i] !== "") h += tx(x, 76, st.q[i], { s: 44, c: BLU });
      }
      if (st.rem) h += tx(x0 + n * cw + 18, 76, "r " + st.rem, { s: 34, c: GRN, a: "start" });
      return sv(W, 190, h);
    };
    const fr = [{ svg: draw(), say: `Write ${fm(a)} inside the bus stop and ${d} outside. We divide one digit at a time, starting from the left.` }];
    let carry = 0, started = false;
    for (let i = 0; i < n; i++) {
      const cur = carry * 10 + (+ds[i]), qd = Math.floor(cur / d), r = cur - qd * d; st.hl = i;
      if (qd === 0 && !started && i < n - 1) { st.q[i] = ""; carry = r; if (r) st.carry[i + 1] = String(r); fr.push({ svg: draw(), say: `How many ${d}s in ${cur}? None, so carry the ${cur} over to the next digit.` }); continue; }
      started = true; st.q[i] = String(qd); carry = r;
      let say = `How many ${d}s in ${cur}? ${qd}, because ${qd} \u00d7 ${d} = ${qd * d}.`;
      if (r && i < n - 1) { st.carry[i + 1] = String(r); say += ` ${r} left over, so carry ${r} to the next digit.`; }
      else if (r) { st.rem = String(r); say += ` There are ${r} left over: that is the remainder.`; }
      fr.push({ svg: draw(), say });
    }
    st.hl = -1; const q = Math.floor(a / d), r = a % d;
    fr.push({ svg: draw(), say: `So ${fm(a)} \u00f7 ${d} = ${fm(q)}${r ? " r " + r : ""}. Check: ${fm(q)} \u00d7 ${d}${r ? " + " + r : ""} = ${fm(a)} \u2713` });
    return { title: `${fm(a)} \u00f7 ${d} using short division`, frames: fr };
  }

  /* long division */
  function longDiv(a, d) {
    const ds = String(a).split(""), n = ds.length, cw = 50, x0 = 150, top = 60;
    const steps = []; let cur = 0, started = false, q = "";
    for (let i = 0; i < n; i++) {
      cur = cur * 10 + (+ds[i]); const qd = Math.floor(cur / d);
      if (!started && qd === 0 && i < n - 1) { q += " "; continue; }
      started = true; q += String(qd); steps.push({ i, cur, qd, prod: qd * d, rem: cur - qd * d }); cur = cur - qd * d;
    }
    const H = top + 70 + steps.length * 120, W = x0 + n * cw + 140;
    const right = (val, endCol, y, c, s) => { const t = String(val); let h = ""; for (let k = 0; k < t.length; k++) h += tx(x0 + (endCol - t.length + 1 + k) * cw + cw / 2, y, t[k], { s: s || 38, c: c || NAV }); return h; };
    const draw = (k, part) => {
      let h = tx(100, top + 58, d, { s: 40 }) + `<path d="M124 ${top + 12} L124 ${top + 74} M124 ${top + 12} L${x0 + n * cw + 10} ${top + 12}" stroke="${NAV}" stroke-width="5" fill="none"/>`;
      for (let i = 0; i < n; i++) h += tx(x0 + i * cw + cw / 2, top + 58, ds[i], { s: 40 });
      for (let j = 0; j <= k && j < steps.length; j++) {
        const s = steps[j], y = top + 58 + j * 120, last = j === k;
        h += right(s.qd, s.i, top, BLU, 40);
        if (last && part < 1) continue;
        h += right(s.prod, s.i, y + 46, RED) + tx(x0 - 18 + (s.i - String(s.prod).length + 1) * cw, y + 46, "\u2212", { s: 34, c: RED });
        h += `<line x1="${x0 + (s.i - String(s.cur).length + 1) * cw}" y1="${y + 58}" x2="${x0 + (s.i + 1) * cw}" y2="${y + 58}" stroke="${NAV}" stroke-width="3"/>`;
        if (last && part < 2) continue;
        const nextCol = s.i + 1, brought = j + 1 < steps.length;
        h += right(brought ? s.rem * 10 + (+ds[nextCol]) : s.rem, brought ? nextCol : s.i, y + 100, j + 1 < steps.length ? NAV : GRN);
        if (brought) h += `<path d="M${x0 + nextCol * cw + cw / 2} ${top + 66} L${x0 + nextCol * cw + cw / 2} ${y + 76}" stroke="${GRY}" stroke-width="2" stroke-dasharray="5 5" marker-end=""/>`;
      }
      const lastStep = steps[steps.length - 1];
      if (k >= steps.length - 1 && part >= 2 && lastStep.rem) h += tx(x0 + n * cw + 16, top, "r " + lastStep.rem, { s: 32, c: GRN, a: "start" });
      return sv(W, H, h);
    };
    const fr = [{ svg: draw(-1, 0), say: `Write ${fm(a)} inside and ${d} outside. Long division: divide, multiply, subtract, bring down.` }];
    steps.forEach((s, j) => {
      fr.push({ svg: draw(j, 0), say: `How many ${d}s in ${fm(s.cur)}? ${s.qd}. Write ${s.qd} on top.` });
      fr.push({ svg: draw(j, 1), say: `Multiply: ${s.qd} \u00d7 ${d} = ${fm(s.prod)}. Write it under ${fm(s.cur)}.` });
      const more = j + 1 < steps.length;
      fr.push({ svg: draw(j, 2), say: `Subtract: ${fm(s.cur)} \u2212 ${fm(s.prod)} = ${s.rem}.` + (more ? ` Bring down the next digit, ${ds[s.i + 1]}, to make ${fm(s.rem * 10 + (+ds[s.i + 1]))}.` : s.rem ? ` Nothing left to bring down, so ${s.rem} is the remainder.` : "") });
    });
    const qq = Math.floor(a / d), r = a % d;
    fr.push({ svg: draw(steps.length - 1, 2), say: `So ${fm(a)} \u00f7 ${d} = ${fm(qq)}${r ? " r " + r : ""}. Check: ${fm(qq)} \u00d7 ${d}${r ? " + " + r : ""} = ${fm(a)} \u2713` });
    return { title: `${fm(a)} \u00f7 ${d} using long division`, frames: fr };
  }

  /* column multiplication: short (by 1 digit) or long (by 2 digits) */
  function colMul(a, b) {
    if (b > a && String(a).length === 1) { const t = a; a = b; b = t; }
    const sb = String(b), long = sb.length >= 2, res = a * b;
    const n = Math.max(String(res).length, String(a).length) + 1, cw = 56, x0 = 90, W = x0 + n * cw + 40;
    const rows = long ? sb.split("").reverse().map((dg, k) => ({ v: a * (+dg) * Math.pow(10, k), dg: +dg, k })) : [];
    const H = long ? 320 + rows.length * 62 : 300;
    const right = (val, y, c, s, upto) => { const t = String(val); let h = ""; for (let k = 0; k < t.length; k++) { if (upto != null && k < t.length - upto) continue; h += tx(x0 + (n - t.length + k) * cw + cw / 2, y, t[k], { s: s || 40, c: c || NAV }); } return h; };
    const base = () => right(a, 70) + right(b, 130) + tx(x0 + (n - Math.max(String(a).length, sb.length) - 1) * cw + cw / 2, 130, "\u00d7", { s: 36 }) + `<line x1="${x0}" y1="148" x2="${x0 + n * cw}" y2="148" stroke="${NAV}" stroke-width="4"/>`;
    const fr = [];
    if (!long) {
      const da = String(a).split("").reverse(); let carry = 0, shown = 0, carries = {};
      const draw = (k) => { let h = base(); h += right(String(res), 200, BLU, 40, k); Object.keys(carries).forEach(c => { if (+c < k + 1 && +c > 0) h += tx(x0 + (n - c - 1) * cw + cw / 2, 236, carries[c], { s: 22, c: RED }); }); h += `<line x1="${x0}" y1="216" x2="${x0 + n * cw}" y2="216" stroke="${NAV}" stroke-width="4"/>`; return sv(W, 250, h); };
      fr.push({ svg: draw(0), say: `Write ${fm(a)} above ${b}, lined up on the right. Multiply each digit by ${b}, starting with the ones.` });
      const names = ["ones", "tens", "hundreds", "thousands", "ten thousands"];
      for (let k = 0; k < da.length; k++) {
        const p = (+da[k]) * b + carry, c0 = carry; carry = Math.floor(p / 10); if (carry && k < da.length - 1) carries[k + 1] = carry; shown = k + 1;
        fr.push({ svg: draw(shown + (k === da.length - 1 && carry ? 1 : 0)), say: `${names[k][0].toUpperCase() + names[k].slice(1)}: ${da[k]} \u00d7 ${b} = ${(+da[k]) * b}${c0 ? ` + ${c0} carried = ${p}` : ""}.${k === da.length - 1 ? ` Write ${p}.` : p >= 10 ? ` Write ${p % 10} and carry ${carry}.` : ` Write ${p}.`}` });
      }
      fr.push({ svg: draw(String(res).length), say: `So ${fm(a)} \u00d7 ${b} = ${fm(res)}.` });
      return { title: `${fm(a)} \u00d7 ${b} using short multiplication`, frames: fr };
    }
    const draw = (k, total) => { let h = base(); rows.slice(0, k).forEach((r, j) => { h += right(r.v, 200 + j * 62, j % 2 ? GRN : BLU); h += tx(x0 + n * cw + 22, 200 + j * 62, `(${fm(a)} \u00d7 ${r.dg * Math.pow(10, r.k)})`, { s: 18, c: GRY, a: "start" }); }); if (total) { const y = 200 + rows.length * 62; h += `<line x1="${x0}" y1="${y - 40}" x2="${x0 + n * cw}" y2="${y - 40}" stroke="${NAV}" stroke-width="4"/>` + right(res, y + 6, RED); } return sv(W + 170, H, h); };
    fr.push({ svg: draw(0), say: `Write ${fm(a)} above ${fm(b)}, lined up on the right. We multiply by each digit of ${fm(b)} in turn.` });
    rows.forEach((r, j) => fr.push({ svg: draw(j + 1), say: j === 0 ? `Multiply ${fm(a)} by the ones digit, ${r.dg}: ${fm(a)} \u00d7 ${r.dg} = ${fm(r.v)}.` : `Now multiply by the ${["", "tens", "hundreds"][r.k]} digit. ${r.dg} ${["", "tens", "hundreds"][r.k]} is ${r.dg * Math.pow(10, r.k)}, so write ${r.k === 1 ? "a 0" : "zeros"} first as a place holder: ${fm(a)} \u00d7 ${r.dg * Math.pow(10, r.k)} = ${fm(r.v)}.` }));
    fr.push({ svg: draw(rows.length, true), say: `Add the rows: ${rows.map(r => fm(r.v)).join(" + ")} = ${fm(res)}. So ${fm(a)} \u00d7 ${fm(b)} = ${fm(res)}.` });
    return { title: `${fm(a)} \u00d7 ${fm(b)} using long multiplication`, frames: fr };
  }

  /* text steps that keep the question's own picture */
  function textModel(q, title, says) { return { title, frames: says.map(s => ({ svg: q.v || "", say: s })) }; }
  const ansOf = q => String(q.a) + (q.unit && !/[a-z%\u00b0\u00b2\u00b3]$/i.test(q.a) ? " " + q.unit : "");

  function build(code, cur) {
    const V = window.LQVis || {}, yr = yearOf(code), ob = ((window.LabGen || {}).BYCODE || {})[code] || {}, otext = (ob.text || "").toLowerCase();
    const q = sibling(code, cur), s = String(q.q).replace(/\s+/g, " ").trim();
    let m;
    try {
      if ((m = /^([\d,]+) ([+\u2212-]) ([\d,]+) = \?$/.exec(s))) {
        const a = N(m[1]), b = N(m[3]), op = m[2] === "+" ? "+" : "\u2212";
        if (op === "\u2212" && b > a) throw 0;
        if ((yr <= 2 || /mental/.test(otext)) && a < 1000 && b < 100 && V.jumps) return V.jumps(a, b, op === "+" ? "+" : "-");
        if (V.colAS && a >= 10) return V.colAS(a, b, op === "+" ? "+" : "-");
        if (V.jumps) return V.jumps(a, b, op === "+" ? "+" : "-");
      }
      if ((m = /^([\d,]+) \u00d7 ([\d,]+) = \?$/.exec(s))) {
        const a = N(m[1]), b = N(m[2]);
        if (a <= 12 && b <= 12 && V.arrayM && yr <= 3) return V.arrayM(a, b);
        if (Math.min(a, b) <= 12 && Math.max(a, b) < 100 && yr <= 4 && V.gridM) { const big = Math.max(a, b), sm = Math.min(a, b); if (big >= 10) return V.gridM(big, sm); }
        if (a >= 10 || b >= 10) return colMul(Math.max(a, b) === a ? a : b, Math.max(a, b) === a ? b : a);
        if (V.arrayM) return V.arrayM(a, b);
      }
      if ((m = /^([\d,]+) \u00f7 ([\d,]+) = \?/.exec(s))) {
        const a = N(m[1]), d = N(m[2]);
        if (a <= 30 && d <= 6 && yr <= 3 && a % d === 0 && V.share) return V.share(a, d);
        if (d >= 13 || /long division/.test(otext)) return longDiv(a, d);
        if (a >= 10) return shortDiv(a, d);
      }
      if ((m = /^(\d+)\/(\d+) ([+\u2212]) (\d+)\/(\d+) = \?$/.exec(s)) && m[2] === m[5]) {
        const [n1, d, op, n2] = [+m[1], +m[2], m[3], +m[4]], r = op === "+" ? n1 + n2 : n1 - n2;
        return textModel(q, s.replace(" = ?", ""), [`The denominators are the same: both are ${d}ths, so the size of each part stays the same.`, `${op === "+" ? "Add" : "Subtract"} the numerators: ${n1} ${op} ${n2} = ${r}.`, `Keep the denominator: ${r}/${d}.`, `Answer: ${ansOf(q)}`]);
      }
      if ((m = /^(?:What is |Find )?(\d+)\/(\d+) of ([\d,]+)(?: [a-z]+)?\??/i.exec(s))) {
        const n1 = +m[1], d = +m[2], T = N(m[3]), one = T / d;
        return textModel(q, s, [`To find ${n1}/${d} of ${fm(T)}, first find 1/${d}: divide by ${d}.`, `${fm(T)} \u00f7 ${d} = ${fm(one)}. That is 1/${d}.`, n1 > 1 ? `Then multiply by ${n1}: ${fm(one)} \u00d7 ${n1} = ${fm(one * n1)}.` : `So 1/${d} of ${fm(T)} is ${fm(one)}.`, `Answer: ${ansOf(q)}`]);
      }
      if ((m = /^(?:What is )?(\d+)% of ([\d,]+)/i.exec(s))) {
        const p = +m[1], T = N(m[2]);
        return textModel(q, s, [`Percent means "out of 100". ${p}% of ${fm(T)} means ${p} out of every 100.`, p % 10 === 0 ? `First find 10%: ${fm(T)} \u00f7 10 = ${fm(T / 10)}.` : `First find 1%: ${fm(T)} \u00f7 100 = ${fm(T / 100)}.`, p % 10 === 0 ? `${p}% is ${p / 10} lots of 10%: ${fm(T / 10)} \u00d7 ${p / 10} = ${fm(T * p / 100)}.` : `${p}% is ${p} lots of 1%: ${fm(T / 100)} \u00d7 ${p} = ${fm(T * p / 100)}.`, `Answer: ${ansOf(q)}`]);
      }
      if ((m = /^Round ([\d,.]+) to the nearest ([\d,]+|whole number)/i.exec(s))) {
        const v = N(m[1]), to = /whole/i.test(m[2]) ? 1 : N(m[2]), lo = Math.floor(v / to) * to, hi = lo + to;
        return textModel(q, s, [`${fm(v)} is between ${fm(lo)} and ${fm(hi)}.`, `The halfway point is ${fm(lo + to / 2)}.`, v >= lo + to / 2 ? `${fm(v)} is at or past halfway, so round up to ${fm(hi)}.` : `${fm(v)} is below halfway, so round down to ${fm(lo)}.`, `Answer: ${ansOf(q)}`]);
      }
      if ((m = /^Round ([\d,.]+) to one decimal place/i.exec(s))) {
        const v = N(m[1]), lo = Math.floor(v * 10) / 10, hi = Math.round((lo + 0.1) * 10) / 10;
        return textModel(q, s, [`${v} is between ${lo.toFixed(1)} and ${hi.toFixed(1)}.`, `Look at the hundredths digit. 5 or more rounds up; less than 5 rounds down.`, `Answer: ${ansOf(q)}`]);
      }
      if (/\u00d7|\u00f7|\(/.test(s) && /^[\d\s,()+\u2212\u00d7\u00f7]+= \?$/.test(s)) {
        return textModel(q, s.replace(" = ?", ""), [`Use the order of operations: brackets first, then \u00d7 and \u00f7, then + and \u2212.`, ...(q.h ? ["Think: " + q.h] : []), `Answer: ${ansOf(q)}`]);
      }
      if ((m = /^What is the value of the digit (\d) in ([\d,]+)\?/.exec(s)) && V.pv) { const r = V.pv(N(m[2])); r.frames.push({ svg: r.frames[r.frames.length - 1].svg, say: `So the digit ${m[1]} is worth ${ansOf(q)}.` }); return r; }
    } catch (e) { /* use the general steps below */ }
    const fr = [{ svg: q.v || "", say: q.q }];
    if (q.t === "choice" && q.c) fr.push({ svg: q.v || "", say: "The choices are: " + q.c.join(", ") + "." });
    const nums = (String(q.q).match(/\d[\d,.]*/g) || []).filter(x => /\d/.test(x));
    if (q.t !== "choice" && nums.length >= 2 && /[a-z]{4,}/i.test(q.q.replace(/\d/g, ""))) fr.push({ svg: q.v || "", say: "Find the important numbers: " + nums.join(", ") + ". Then decide: do you add, subtract, multiply or divide?" });
    if (q.h) fr.push({ svg: q.v || "", say: "Think: " + q.h });
    else if (ob.text) fr.push({ svg: q.v || "", say: "Remember what we are learning: " + ob.text.replace(/\.$/, "") + "." });
    fr.push({ svg: q.v || "", say: "Answer: " + ansOf(q) + (q.t === "choice" ? "" : ".") });
    return { title: "A question like yours", frames: fr };
  }

  function open(code, o) {
    o = o || {};
    css();
    let m = null;
    try { m = build(code, o.q); } catch (e) { m = null; }
    if (!m || !(m.frames || []).length) return;
    const F = m.frames, D = F.map(f => stepMs(f.say)), total = D.reduce((a, b) => a + b, 0);
    let i = 0, playing = true, voice = o.say ? o.voice !== false : false, t0 = 0, done = 0, raf = 0, timer = 0;
    const back = document.activeElement;
    const ov = document.createElement("div"); ov.className = "lvid-ov";
    ov.innerHTML = `<div class="lvid" role="dialog" aria-modal="true" aria-label="Worked example video">
      <div class="lvid-top"><div class="t"><div class="k" id="lvk"></div><div class="h">${E(m.title || "Watch how")}</div></div><button class="lvid-x" id="lvx" aria-label="Close the video">\u2715</button></div>
      <div class="lvid-stage" id="lvs"></div><div class="lvid-say" id="lvsay" aria-live="polite"></div>
      <div class="lvid-bar"><i id="lvbar"></i></div>
      <div class="lvid-c"><button id="lvr" aria-label="Start again">\u21ba Again</button><button id="lvp" aria-label="Previous step">\u2190</button><button class="pri" id="lvpl"></button><button id="lvn" aria-label="Next step">\u2192</button>${o.say ? `<button id="lvv"></button>` : ""}<span class="tm" id="lvt"></span></div>
      <div class="lvid-dots">${F.map(() => "<b></b>").join("")}</div></div>`;
    document.body.appendChild(ov);
    const $ = s => ov.querySelector(s);
    const before = k => D.slice(0, k).reduce((a, b) => a + b, 0);

    function show() {
      const f = F[i];
      $("#lvk").textContent = "Step " + (i + 1) + " of " + F.length;
      $("#lvs").innerHTML = `<div class="lvid-fr">${f.svg ? f.svg : `<div class="big">${E(f.say)}</div>`}</div>`;
      $("#lvsay").textContent = f.say || "";
      ov.querySelectorAll(".lvid-dots b").forEach((d, k) => d.classList.toggle("on", k <= i));
      $("#lvp").disabled = i === 0; $("#lvn").disabled = i === F.length - 1;
      if (voice && playing && o.say) o.say(plain(f.say || ""));
    }
    function paint() {
      const el = playing ? done + (performance.now() - t0) : done;
      const now = Math.min(total, before(i) + Math.min(el, D[i]));
      $("#lvbar").style.width = (100 * now / total) + "%";
      $("#lvt").textContent = fmt(now) + " / " + fmt(total);
      $("#lvpl").textContent = playing ? "\u275a\u275a Pause" : (i === F.length - 1 && done >= D[i] ? "\u25b6 Watch again" : "\u25b6 Play");
      if (o.say) $("#lvv").textContent = voice ? "\ud83d\udd0a Voice on" : "\ud83d\udd07 Voice off";
      if (playing) raf = requestAnimationFrame(paint);
    }
    function schedule() {
      clearTimeout(timer);
      if (!playing) return;
      timer = setTimeout(() => {
        if (i < F.length - 1) { i++; done = 0; t0 = performance.now(); show(); schedule(); }
        else { done = D[i]; playing = false; cancelAnimationFrame(raf); paint(); }
      }, Math.max(0, D[i] - done));
    }
    function go(k) { i = Math.max(0, Math.min(F.length - 1, k)); done = 0; t0 = performance.now(); show(); schedule(); cancelAnimationFrame(raf); paint(); }
    function stopVoice() { try { speechSynthesis.cancel(); } catch (e) {} }
    function close() { clearTimeout(timer); cancelAnimationFrame(raf); stopVoice(); document.removeEventListener("keydown", key); ov.remove(); if (back && back.focus) back.focus(); }
    function key(e) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key === " " && e.target === document.body) { e.preventDefault(); $("#lvpl").click(); }
    }
    $("#lvx").onclick = close;
    ov.onclick = e => { if (e.target === ov) close(); };
    $("#lvp").onclick = () => go(i - 1);
    $("#lvn").onclick = () => go(i + 1);
    $("#lvr").onclick = () => { playing = true; go(0); };
    $("#lvpl").onclick = () => {
      if (playing) { done += performance.now() - t0; playing = false; clearTimeout(timer); stopVoice(); cancelAnimationFrame(raf); paint(); return; }
      if (i === F.length - 1 && done >= D[i]) { playing = true; go(0); return; }
      playing = true; t0 = performance.now(); if (voice && o.say && done < 400) o.say(plain(F[i].say || "")); schedule(); paint();
    };
    if (o.say) $("#lvv").onclick = () => { voice = !voice; if (!voice) stopVoice(); else if (playing) o.say(plain(F[i].say || "")); paint(); };
    document.addEventListener("keydown", key);
    t0 = performance.now(); show(); schedule(); paint();
    $("#lvpl").focus();
  }
  try { css(); } catch (e) {}
  window.LabVideo = { open, css, build };
})();
