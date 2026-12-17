/* Maths Quest (children): brighter look.
   Colours, backgrounds, button edges and a coloured band under the logo bar.
   The logo, words and content are not changed. Remove the <script src="theme-kids.js"> line to switch it off. */
(function () {
  "use strict";
  const st = document.createElement("style");
  st.textContent = `
body.tk{background:#E8F6FF;background-image:radial-gradient(#CDE9F7 1.6px,transparent 1.6px);background-size:20px 20px}
body.tk.tk-lab{background:#F3F8FC;background-image:linear-gradient(#E1EEF7 1px,transparent 1px),linear-gradient(90deg,#E1EEF7 1px,transparent 1px);background-size:22px 22px}
body.tk header.top{box-shadow:none!important}
.tk-band{position:relative;overflow:hidden;color:#fff;border-bottom:5px solid #FFBC04;margin:0 0 16px}
.tk-band .in{max-width:1000px;margin:0 auto;padding:14px 18px 16px;position:relative;z-index:1}
.tk-band h2{margin:0;font:600 clamp(22px,3vw,30px)/1.2 Fredoka,Nunito,sans-serif;color:#fff}
.tk-band p{margin:3px 0 0;font:700 15px Nunito,sans-serif;opacity:.92}
.tk-band p:empty{display:none}
.tk-band .sy{position:absolute;font:700 30px Fredoka,Nunito,sans-serif;color:#fff;opacity:.2;pointer-events:none}
.tk-band[data-c="blue"]{background:#0597E4}.tk-band[data-c="navy"]{background:#1B2445}.tk-band[data-c="orange"]{background:#E07800}.tk-band[data-c="green"]{background:#1E9E5A}
@media (max-width:600px){.tk-band .in{padding:10px 14px 12px}.tk-band .sy{display:none}}
body.tk .card{background:#fff;border:2px solid #D6EAF5;box-shadow:0 5px 0 #CFE3F5}
body.tk .fun{border:3px solid #fff;box-shadow:0 6px 0 var(--edge,#0478BA),0 8px 18px rgba(20,90,140,.10);transition:transform .12s}
body.tk .fun:hover{transform:translateY(-2px)}
body.tk .fun:active{transform:translateY(3px);box-shadow:0 3px 0 var(--edge,#0478BA)}
body.tk .fun .fe{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:16px;background:var(--tint,#E8F6FF);margin-bottom:4px}
body.tk .fun:nth-of-type(5n+1){--edge:#0478BA;--tint:#E8F6FF}
body.tk .fun:nth-of-type(5n+2){--edge:#E07800;--tint:#FFF0DE}
body.tk .fun:nth-of-type(5n+3){--edge:#1B2445;--tint:#E6E9F3}
body.tk .fun:nth-of-type(5n+4){--edge:#E6A800;--tint:#FFF3DA}
body.tk .fun:nth-of-type(5n+5){--edge:#1E9E5A;--tint:#E3F6EA}
body.tk button.b1,body.tk .b1{box-shadow:0 4px 0 #C96B00}
body.tk button.b2,body.tk .b2{box-shadow:0 4px 0 #CFE3F5}
body.tk button.b1:active,body.tk button.b2:active{transform:translateY(2px);box-shadow:none}
body.tk .lab .lab-q{border:2px solid #9ED8F5;box-shadow:0 5px 0 #CFE3F5}
body.tk .lab .lbtn{box-shadow:0 3px 0 #D6EAF5}
body.tk .lab .lbtn.pri{box-shadow:0 4px 0 #04699F}
body.tk .lab .lbtn.lvbtn{background:#FFBC04;border-color:#FFBC04;color:#1B2445;box-shadow:0 4px 0 #E6A800}
body.tk .qhead .f{font-family:Fredoka,Nunito,sans-serif}
body.tk header.top .out{color:#1B2445!important;background:#fff!important;border:2px solid #1B2445!important;border-radius:999px;font-weight:800;padding:6px 14px;box-shadow:0 3px 0 #C9D3F0!important}
body.tk header.top .out:hover{background:#E8F6FF!important}
@media (prefers-reduced-motion:reduce){body.tk .fun{transition:none}}`;
  document.head.appendChild(st);
  document.body.classList.add("tk");

  const SY = ["+", "\u00d7", "\u00bd", "\u2605", "\u00f7", "7", "%", "="];
  function band() {
    let b = document.getElementById("tkband");
    if (!b) {
      const head = document.querySelector("header.top"); if (!head) return null;
      b = document.createElement("div"); b.id = "tkband"; b.className = "tk-band"; b.setAttribute("role", "presentation");
      b.innerHTML = `<div class="in"><h2 id="tkt"></h2><p id="tks"></p></div>` + SY.slice(0, 5).map((s, i) => `<span class="sy" aria-hidden="true" style="right:${18 + i * 64}px;top:${i % 2 ? 30 : 8}px">${s}</span>`).join("");
      head.insertAdjacentElement("afterend", b);
    }
    return b;
  }
  /* read the page's own values */
  const getME = () => { try { return ME; } catch (e) { return undefined; } };
  const getV = () => { try { return V; } catch (e) { return undefined; } };
  let last = "";
  function update() {
    const ME = getME(), V = getV() || {}, b = band(); if (!b) return;
    if (!ME) { b.style.display = "none"; document.body.classList.remove("tk-lab"); return; }
    b.style.display = "";
    const isLab = V.s !== "home" && !!(window.LabStudent && LabStudent.isLab && LabStudent.isLab(V.s));
    document.body.classList.toggle("tk-lab", isLab);
    const qf = document.querySelector("#app .qhead .f");
    let t, s = "", c = "blue";
    if (isLab) { t = "Maths Lab"; c = "navy"; }
    else if (!V.s || V.s === "home" || V.s === "map") { t = `Hi ${ME.first_name || ""}!`; s = ME.stars != null ? `\u2b50 ${ME.stars} stars` : ""; }
    else if (V.s === "summit") { t = qf ? qf.textContent.trim() : "Quest World"; c = "navy"; }
    else if (V.s === "speed" || V.s === "tt" || V.s === "cup") { t = qf ? qf.textContent.trim() : "Quest World"; c = "orange"; }
    else { t = qf ? qf.textContent.trim() : "Quest World"; }
    const key = t + "|" + s + "|" + c; if (key === last) return; last = key;
    b.dataset.c = c; document.getElementById("tkt").textContent = t; document.getElementById("tks").textContent = s;
  }
  const app = document.getElementById("app");
  if (app) new MutationObserver(update).observe(app, { childList: true });
  setInterval(update, 1500);
  update();
})();
