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

  function open(code, o) {
    o = o || {};
    if (!window.LQVis || !LQVis.model) return;
    css();
    let m = null;
    try { m = LQVis.model(code); } catch (e) { m = null; }
    if ((!m || !(m.frames || []).length) && LQVis.generic) { try { m = LQVis.generic(code); } catch (e) { m = null; } }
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
  window.LabVideo = { open, css };
})();
