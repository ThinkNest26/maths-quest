/* Maths Quest: Summit Challenge.
   Five reasoning puzzles a week for each grade, getting harder from level 1 to level 5.
   Everyone in a grade gets the same puzzles in the same week, and new ones every Monday.
   Solving a level calls mq_complete (kind "champ") so it is saved like other challenges. */
(function () {
  "use strict";
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const cm = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const num = v => { const s = String(v).replace(/[, ]/g, "").replace(/[^\d.\-]/g, ""); return s === "" ? NaN : Number(s); };

  /* ---------- the same puzzles for a whole grade in a week ---------- */
  function weekId(d) {
    d = d || new Date();
    const dubai = new Date(d.getTime() + (d.getTimezoneOffset() + 240) * 60000);
    const day = (dubai.getUTCDay() + 6) % 7; // Monday = 0
    const mon = new Date(Date.UTC(dubai.getFullYear(), dubai.getMonth(), dubai.getDate() - day));
    return mon.toISOString().slice(0, 10);
  }
  function rng(seed) {
    let h = 1779033703 ^ seed.length;
    for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    let a = h >>> 0;
    return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  /* ---------- puzzle makers ---------- */
  function makers(R, g) {
    const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
    const pk = a => a[Math.floor(R() * a.length)];
    const G = Math.max(0, g); // KG gets Grade 0 sizes
    const NAMES = ["Amira", "Omar", "Leo", "Sara", "Yusuf", "Mia", "Zayd", "Hana", "Adam", "Layla", "Noah", "Maryam"];
    const nm = () => pk(NAMES);
    return {
      think() {
        const who = nm(), x = G <= 1 ? ri(3, 9 + G * 4) : ri(4, 6 + G * 5);
        if (G <= 1) { const a = ri(3, 9), b = ri(1, Math.min(a, 6)); const r = x + a - b;
          return { q: `${who} thinks of a number. ${who} adds ${a}, then takes away ${b}. The answer is ${r}. What number did ${who} think of?`, a: x,
            hint: "Work backwards. Undo the last step first.", steps: [`Start at the end: ${r}.`, `Undo "take away ${b}": ${r} + ${b} = ${r + b}.`, `Undo "add ${a}": ${r + b} − ${a} = ${x}.`, `${who}'s number was ${x}.`] }; }
        const k = ri(2, G >= 4 ? 9 : 5), m = ri(2, 6 + G * 3), up = R() < 0.5, r = up ? x * k + m : x * k - m;
        return { q: `${who} thinks of a number, multiplies it by ${k}, then ${up ? "adds" : "subtracts"} ${m}. The answer is ${cm(r)}. What was the number?`, a: x,
          hint: "Work backwards: do the opposite of each step, starting with the last one.",
          steps: [`Start at the end: ${cm(r)}.`, `Undo "${up ? "add" : "subtract"} ${m}": ${cm(r)} ${up ? "−" : "+"} ${m} = ${cm(x * k)}.`, `Undo "multiply by ${k}": ${cm(x * k)} ÷ ${k} = ${x}.`, `The number was ${x}.`] };
      },
      missing() {
        if (G >= 4) { const d = ri(1, 9), u = ri(1, 9), k = ri(3, 9), n = d * 10 + u, p = n * k;
          return { q: `What digit goes in the box? □${u} × ${k} = ${cm(p)}`, a: d, hint: `Divide ${cm(p)} by ${k} to find the two-digit number.`, steps: [`${cm(p)} ÷ ${k} = ${n}.`, `So the number is ${n}, and the missing digit is ${d}.`] }; }
        const t = ri(1, 4 + G), x = ri(0, 9), b = ri(11, 20 + G * 15), r = t * 10 + x + b;
        return { q: `What digit goes in the box? ${t}□ + ${b} = ${r}`, a: x, hint: `Work out ${r} − ${b} first.`, steps: [`${r} − ${b} = ${t * 10 + x}.`, `So ${t}□ is ${t * 10 + x}, and the missing digit is ${x}.`] };
      },
      sumdiff() {
        const s = G <= 1 ? ri(8, 20) : ri(20, 40 + G * 40), d = ri(1, Math.max(2, Math.floor(s / 3))) * 2 - (s % 2 ? 1 : 0);
        const big = (s + d) / 2, small = s - big;
        if (!Number.isInteger(big) || small < 0) return this.think();
        return { q: `Two numbers add up to ${cm(s)}. One number is ${cm(d)} more than the other. What is the bigger number?`, a: big,
          hint: `Take away the difference first, then share what is left equally.`,
          steps: [`${cm(s)} − ${cm(d)} = ${cm(s - d)}.`, `Share equally: ${cm(s - d)} ÷ 2 = ${cm(small)}. That is the smaller number.`, `Bigger number: ${cm(small)} + ${cm(d)} = ${cm(big)}.`, `Check: ${cm(small)} + ${cm(big)} = ${cm(s)} ✓`] };
      },
      sequence() {
        const t = G <= 1 ? pk(["step", "step"]) : G <= 3 ? pk(["step", "double1", "growing"]) : pk(["double1", "growing", "square", "fib"]);
        let seq, a, rule;
        if (t === "step") { const s = ri(2, 5 + G * 2), st = ri(1, 20); seq = [0, 1, 2, 3, 4].map(k => st + k * s); a = st + 5 * s; rule = `It goes up by ${s} each time.`; }
        else if (t === "double1") { let v = ri(1, 5); seq = [v]; for (let k = 0; k < 4; k++) seq.push(v = v * 2 + 1); a = v * 2 + 1; rule = "Each number is double the one before, add 1."; }
        else if (t === "growing") { let v = ri(1, 10), s = ri(1, 3); seq = [v]; for (let k = 0; k < 4; k++) { v += s; s++; seq.push(v); } a = v + s; rule = "The jumps grow by 1 each time."; }
        else if (t === "square") { const o = ri(1, 4); seq = [0, 1, 2, 3, 4].map(k => (k + o) * (k + o)); a = (5 + o) * (5 + o); rule = "These are square numbers."; }
        else { let x = ri(1, 3), y = ri(2, 5); seq = [x, y]; for (let k = 0; k < 3; k++) { const z = x + y; seq.push(z); x = y; y = z; } a = x + y; rule = "Each number is the two numbers before it added together."; }
        return { q: `What comes next? ${seq.map(cm).join(", ")}, ___`, a, hint: "Look at how each number changes from the one before it.", steps: ["Find the rule. " + rule, `So the next number is ${cm(a)}.`] };
      },
      balance() {
        const tri = ri(2, 6 + G * 3), cir = ri(1, 5 + G * 2), A = 2 * tri + cir, B = tri + cir;
        return { q: `▲ + ▲ + ● = ${A} and ▲ + ● = ${B}. What is ▲?`, a: tri, hint: "Compare the two lines. What is different between them?",
          steps: [`The first line has one more ▲ than the second line.`, `So ▲ = ${A} − ${B} = ${tri}.`, `Check: ● = ${B} − ${tri} = ${cir}, and ${tri} + ${tri} + ${cir} = ${A} ✓`] };
      },
      pyramid() {
        if (G <= 1) { const a = ri(2, 9), b = ri(2, 9); return { q: `In a number wall, each brick is the sum of the two bricks under it. The top brick is ${a + b}. One bottom brick is ${a}. What is the other bottom brick?`, a: b, hint: `What add ${a} makes ${a + b}?`, steps: [`${a + b} − ${a} = ${b}.`, `The missing brick is ${b}.`] }; }
        const a = ri(2, 6 + G * 3), x = ri(2, 6 + G * 3), c = ri(2, 6 + G * 3), T = a + 2 * x + c;
        return { q: `In a number wall, each brick is the sum of the two bricks under it. The bottom row is ${a}, □, ${c}. The top brick is ${T}. What number goes in □?`, a: x,
          hint: "The middle bottom brick is used twice on its way to the top.", steps: [`The top brick = ${a} + □ + □ + ${c}.`, `${T} − ${a} − ${c} = ${T - a - c}, so □ + □ = ${T - a - c}.`, `□ = ${T - a - c} ÷ 2 = ${x}.`] };
      },
      coins() {
        const C = G <= 1 ? [1, 2, 5, 10, 20] : [1, 2, 5, 10, 20, 50, 100, 200];
        const L = s => s >= 100 ? "£" + s / 100 : s + "p";
        let set; do { set = []; while (set.length < 3) { const c = pk(C); if (!set.includes(c)) set.push(c); } } while (false);
        const tot = set.reduce((a, b) => a + b, 0);
        return { q: `${nm()} has 3 coins. Together they make ${tot >= 100 ? "£" + (tot / 100).toFixed(2) : tot + "p"}. No two coins are the same. Which coins are they?`, a: set.map(L).join(", "),
          input: "e.g. 20p, 5p, 1p", hint: "Start with the biggest coin that fits, then see what is left.",
          check: v => { const got = String(v).toLowerCase().split(/[,;+&]|and|\s+/).map(x => x.trim()).filter(Boolean).map(x => /£/.test(x) ? Math.round(parseFloat(x.replace("£", "")) * 100) : parseFloat(x)).filter(n => !isNaN(n));
            return got.length === 3 && new Set(got).size === 3 && got.every(n => C.includes(n)) && got.reduce((a, b) => a + b, 0) === tot; },
          steps: [`One answer is ${set.map(L).join(" + ")} = ${tot >= 100 ? "£" + (tot / 100).toFixed(2) : tot + "p"}.`, "Other answers are right too, as long as the 3 coins are different and add up to the total."] };
      },
      legs() {
        if (G < 3) return this.coins();
        const cows = ri(2, 6 + G * 2), hens = ri(2, 6 + G * 2), H = cows + hens, Lg = cows * 4 + hens * 2;
        return { q: `On a farm there are hens and cows. There are ${H} heads and ${Lg} legs. How many cows are there?`, a: cows,
          hint: "Pretend every animal is a hen first. How many legs would that be?",
          steps: [`If all ${H} animals were hens: ${H} × 2 = ${H * 2} legs.`, `There are ${Lg} − ${H * 2} = ${Lg - H * 2} extra legs.`, `Each cow has 2 extra legs, so cows = ${Lg - H * 2} ÷ 2 = ${cows}.`] };
      },
      digits() {
        if (G >= 5 && R() < 0.5) { const h = ri(1, 9); let t, o; do { t = ri(0, 9); o = ri(0, 9); } while (t === o); const n = h * 100 + t * 10 + o, d = Math.abs(t - o);
          return { q: `I am a 3-digit number. My hundreds digit is ${h}. My digits add up to ${h + t + o}. My tens digit is ${d} ${t > o ? "more" : "less"} than my ones digit. Who am I?`, a: n,
            hint: "Take away the hundreds digit first. Then find two digits that fit the last clue.", steps: [`${h + t + o} − ${h} = ${t + o}, so tens + ones = ${t + o}.`, `Two digits that add to ${t + o} and are ${d} apart: ${Math.max(t, o)} and ${Math.min(t, o)}.`, `The tens digit is the ${t > o ? "bigger" : "smaller"} one, so the number is ${n}.`] }; }
        let t, o; do { t = ri(1, 9); o = ri(0, 9); } while (t === o);
        const s = t + o, d = Math.abs(t - o), n = t * 10 + o;
        return { q: `I am a 2-digit number. My digits add up to ${s}. My tens digit is ${d} ${t > o ? "more" : "less"} than my ones digit. Who am I?`, a: n,
          hint: `Try pairs of digits that add up to ${s}. Which pair is ${d} apart?`, steps: [`Pairs that add to ${s} and are ${d} apart: ${Math.max(t, o)} and ${Math.min(t, o)}.`, `The tens digit is the ${t > o ? "bigger" : "smaller"} one, so the number is ${n}.`] };
      },
      ages() {
        if (G < 4) return this.digits();
        const b = ri(3, 10), k = ri(2, 4), a = b * k, n = ri(2, 6), S = a + b + 2 * n, p = nm(); let q = nm(); while (q === p) q = nm();
        return { q: `${p} is ${k} times as old as ${q}. In ${n} years, their ages will add up to ${S}. How old is ${q} now?`, a: b,
          hint: `Take off the ${n} years for each of them first, so you have their ages now.`,
          steps: [`In ${n} years both are ${n} older: ${S} − ${n} − ${n} = ${S - 2 * n} is their total now.`, `${p} is ${k} parts and ${q} is 1 part, so ${k + 1} parts = ${S - 2 * n}.`, `1 part = ${S - 2 * n} ÷ ${k + 1} = ${b}. ${q} is ${b}.`] };
      }
    };
  }
  const LEVELS = [["think", "missing"], ["sumdiff", "sequence"], ["balance", "pyramid"], ["coins", "legs"], ["digits", "ages"]];
  const LNAME = ["Base camp", "Forest path", "Rocky ridge", "Snow field", "The summit"];
  function puzzles(grade, wk) {
    const R = rng("summit|" + grade + "|" + wk), M = makers(R, grade);
    return LEVELS.map(ts => { const t = ts[Math.floor(R() * ts.length)]; return M[t].call(M); });
  }

  /* ---------- screen ---------- */
  let S = null;
  function css() {
    if (document.getElementById("summitcss")) return;
    const st = document.createElement("style"); st.id = "summitcss";
    st.textContent = `.smt{max-width:820px;margin:0 auto}
.smt-hero{background:#1B2445;color:#fff;border-radius:24px;padding:18px 20px;display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.smt-hero h2{margin:0;font-family:Fredoka,Nunito,sans-serif;font-size:28px;color:#fff}.smt-hero p{margin:4px 0 0;color:#C9D3F0;font-weight:700}
.smt-mtn{display:flex;align-items:flex-end;gap:8px;margin:16px 0 6px;justify-content:center;flex-wrap:wrap}
.smt-lv{all:unset;cursor:pointer;box-sizing:border-box;width:126px;border-radius:18px;padding:10px 8px;text-align:center;background:#fff;border:3px solid #D6EAF5;font-family:Fredoka,Nunito,sans-serif;color:#1B2445}
.smt-lv b{display:block;font-size:24px}.smt-lv span{display:block;font:700 13px Nunito,sans-serif;color:#5B7177}
.smt-lv.done{border-color:#2DBE6C;background:#E9F8EF}.smt-lv.on{border-color:#FFBC04;background:#FFF3DA}.smt-lv.lock{opacity:.55;cursor:default}
.smt-lv:focus-visible{outline:3px solid #45C1FD;outline-offset:2px}
.smt-card{background:#fff;border:3px solid #FFBC04;border-radius:22px;padding:18px 20px;margin-top:12px}
.smt-q{font:600 clamp(20px,2.6vw,26px)/1.4 Fredoka,Nunito,sans-serif;color:#1B2445;margin:6px 0 14px}
.smt-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.smt-in{font:800 22px Nunito,sans-serif;padding:10px 14px;border:3px solid #D6EAF5;border-radius:14px;min-width:200px;flex:1;max-width:320px}
.smt-hint{background:#E8F6FF;border-left:5px solid #0597E4;border-radius:12px;padding:10px 14px;margin-top:12px;font-weight:700;color:#1B2445}
.smt-sol{background:#FEF6E1;border-left:5px solid #FFBC04;border-radius:12px;padding:10px 14px;margin-top:12px;color:#1B2445}
.smt-sol ol{margin:6px 0 0 18px;padding:0}.smt-sol li{margin:4px 0;font-weight:700}
.smt-fb{margin-top:10px;font:800 17px Nunito,sans-serif}.smt-fb.ok{color:#1E7B4E}.smt-fb.no{color:#B23A1E}
.smt-badge{display:inline-flex;align-items:center;gap:8px;background:#FFBC04;color:#1B2445;border-radius:999px;padding:6px 14px;font:700 15px Fredoka,Nunito,sans-serif}`;
    document.head.appendChild(st);
  }
  const key = (g, wk, l) => `G${g}-SUMMIT-${wk}-${l}`;
  const lsKey = (code, g, wk) => `mq-summit-${code}-${g}-${wk}`;
  function solved(ME, wk, l) { return !!(ME.done && ME.done[key(ME.grade, wk, l)]); }
  function helped(ME, wk) { try { return JSON.parse(localStorage.getItem(lsKey(ME.code, ME.grade, wk)) || "{}"); } catch (e) { return {}; } }
  function setHelped(ME, wk, l) { const h = helped(ME, wk); h[l] = 1; try { localStorage.setItem(lsKey(ME.code, ME.grade, wk), JSON.stringify(h)); } catch (e) {} }
  const passed = (ME, wk, l) => solved(ME, wk, l) || !!helped(ME, wk)[l];
  function weeksConquered(ME) {
    const w = {}; Object.keys(ME.done || {}).forEach(k => { const m = /^G-?\d+-SUMMIT-(\d{4}-\d\d-\d\d)-(\d)$/.exec(k); if (m) (w[m[1]] = w[m[1]] || new Set()).add(m[2]); });
    return Object.values(w).filter(s => s.size >= 5).length;
  }

  function view(env) {
    css();
    const { ME, $, rpc, cheer, header, happySound, clapSound, back } = env;
    const wk = weekId(), P = puzzles(ME.grade, wk);
    if (!S || S.wk !== wk || S.code !== ME.code) S = { wk, code: ME.code, l: 1, tries: 0, hint: false, sol: false, fb: null };
    const firstOpen = [1, 2, 3, 4, 5].find(l => !passed(ME, wk, l)) || 5;
    if (S.l > firstOpen) S.l = firstOpen;
    const all = [1, 2, 3, 4, 5].every(l => solved(ME, wk, l)), weeks = weeksConquered(ME);
    const p = P[S.l - 1], isDone = solved(ME, wk, S.l), isHelped = !isDone && helped(ME, wk)[S.l];
    const app = $("#app");
    app.innerHTML = `<div class="qhead"><button class="back" id="bk">← ${E(back.label)}</button><span class="f">⛰️ Summit Challenge</span></div>
    <div class="smt"><div class="smt-hero"><div style="flex:1;min-width:220px"><h2>Climb to the summit</h2><p>5 thinking puzzles this week. They get harder as you climb. New puzzles every Monday.</p></div>
      ${all ? `<span class="smt-badge">🏅 Summit Thinker this week</span>` : ""}${weeks ? `<span class="smt-badge" style="background:#45C1FD">Summits climbed: ${weeks}</span>` : ""}</div>
    <div class="smt-mtn" role="list">${[1, 2, 3, 4, 5].map(l => { const d = solved(ME, wk, l), h = helped(ME, wk)[l], lock = l > firstOpen; return `<button class="smt-lv${d ? " done" : ""}${l === S.l ? " on" : ""}${lock ? " lock" : ""}" data-lv="${l}" style="margin-bottom:${(l - 1) * 10}px" role="listitem" ${lock ? 'aria-disabled="true"' : ""} aria-label="Level ${l}, ${LNAME[l - 1]}${d ? ", solved" : h ? ", learnt with the solution" : lock ? ", locked" : ""}"><b>${d ? "✅" : h ? "📘" : lock ? "🔒" : l}</b>${LNAME[l - 1]}<span>Level ${l}</span></button>`; }).join("")}</div>
    <div class="smt-card"><div class="smt-row" style="justify-content:space-between"><b style="color:#0478BA;font-family:Fredoka">Level ${S.l} · ${LNAME[S.l - 1]}</b>${isDone ? '<span class="smt-badge" style="background:#2DBE6C;color:#fff">Solved</span>' : ""}</div>
      <div class="smt-q">${E(p.q)}</div>
      ${isDone || isHelped || S.sol ? "" : `<form class="smt-row" id="smf" autocomplete="off"><input class="smt-in" id="sma" aria-label="Your answer" placeholder="${E(p.input || "Your answer")}" inputmode="${p.check ? "text" : "decimal"}"><button class="b1" type="submit">Check</button><button class="b2" type="button" id="smh">${S.hint ? "Hide hint" : "Hint"}</button></form>`}
      <div class="smt-fb${S.fb ? " " + S.fb.c : ""}" id="smfb" role="status">${S.fb ? E(S.fb.t) : ""}</div>
      ${S.hint && !(isDone || S.sol) ? `<div class="smt-hint">💡 ${E(p.hint)}</div>` : ""}
      ${!isDone && !S.sol && !isHelped && S.tries >= 3 ? `<button class="b2" id="smsol" style="margin-top:12px">Show me the solution</button>` : ""}
      ${isDone || S.sol || isHelped ? `<div class="smt-sol"><b>How to solve it</b><ol>${p.steps.map(s => `<li>${E(s)}</li>`).join("")}</ol>${p.check ? "" : `<div style="margin-top:6px">Answer: <b>${E(cm(p.a))}</b></div>`}</div>` : ""}
      ${(isDone || S.sol || isHelped) && S.l < 5 ? `<div class="smt-row" style="margin-top:14px"><button class="b1" id="smnext">Climb to level ${S.l + 1} →</button></div>` : ""}
      ${(isDone || S.sol || isHelped) && S.l === 5 ? `<p style="margin-top:12px;font-weight:800;color:#1B2445">${all ? "You reached the summit! Come back on Monday for new puzzles." : "Solve every level yourself to earn the Summit Thinker badge."}</p>` : ""}</div></div>`;
    $("#bk").onclick = back.go;
    app.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { const l = +b.dataset.lv; if (l > firstOpen) { cheer("Solve the level below first ⛰️"); return; } S = { wk, code: ME.code, l, tries: 0, hint: false, sol: false, fb: null }; view(env); });
    const f = app.querySelector("#smf");
    if (f) {
      const inp = app.querySelector("#sma"); if (matchMedia("(pointer:fine)").matches) setTimeout(() => inp.focus(), 50);
      inp.oninput = () => { if (S.fb && S.fb.c === "no") { S.fb = null; app.querySelector("#smfb").textContent = ""; app.querySelector("#smfb").className = "smt-fb"; } };
      f.onsubmit = async e => {
        e.preventDefault(); const v = inp.value.trim();
        if (!v) { S.fb = { c: "no", t: "Type your answer first." }; view(env); return; }
        const ok = p.check ? p.check(v) : num(v) === Number(p.a);
        if (!ok) { S.tries++; S.fb = { c: "no", t: S.tries >= 3 ? "Not yet. You can try again, or look at the solution." : "Not yet. Have another think" + (S.hint ? "." : ", or use the hint.") }; view(env); return; }
        S.fb = { c: "ok", t: "Brilliant thinking! You solved level " + S.l + "." };
        try { happySound && happySound(true); clapSound && clapSound(true); } catch (x) {}
        const k = key(ME.grade, wk, S.l);
        try { const { data } = await rpc("mq_complete", { p_code: ME.code, p_key: k, p_kind: "champ" }); if (data) { ME.stars = data.stars; ME.done = data.done; header && header(); if (data.prize) cheer(`+${data.prize} ⭐ Summit level ${S.l}!`); } else { ME.done = ME.done || {}; ME.done[k] = 1; } }
        catch (x) { ME.done = ME.done || {}; ME.done[k] = 1; }
        if ([1, 2, 3, 4, 5].every(l => solved(ME, wk, l))) cheer("🏅 You are a Summit Thinker this week!");
        view(env);
      };
      app.querySelector("#smh").onclick = () => { S.hint = !S.hint; view(env); };
    }
    const sb = app.querySelector("#smsol"); if (sb) sb.onclick = () => { S.sol = true; setHelped(ME, wk, S.l); S.fb = null; view(env); };
    const nx = app.querySelector("#smnext"); if (nx) nx.onclick = () => { S = { wk, code: ME.code, l: S.l + 1, tries: 0, hint: false, sol: false, fb: null }; view(env); window.scrollTo(0, 0); };
  }
  function status(ME) {
    const wk = weekId(); const n = [1, 2, 3, 4, 5].filter(l => solved(ME, wk, l)).length;
    return n >= 5 ? "Summit reached this week! New puzzles on Monday" : n ? `${n} of 5 levels climbed this week` : "5 thinking puzzles a week · for super thinkers";
  }
  window.Summit = { view, status, puzzles, weekId };
})();
