/* Maths Quest (teachers): brighter look.
   A coloured band under the logo bar and a colour for each section (Quest World, Maths Lab, Lessons, Quizzes, Tracker).
   The logo, words and content are not changed. Remove the <script src="theme-teacher.js"> line to switch it off. */
(function () {
  "use strict";
  const SEC = {
    home: { name: "Welcome back", c: "#0478BA", band: "#0478BA", fg: "#fff" },
    quest: { name: "Quest World", c: "#2DBE6C", band: "#1E9E5A", fg: "#fff" },
    lab: { name: "Maths Lab", c: "#0597E4", band: "#1B2445", fg: "#fff" },
    lessons: { name: "Lessons", c: "#FFBC04", band: "#FFBC04", fg: "#1B2445" },
    quizzes: { name: "Quizzes", c: "#FF910C", band: "#E07800", fg: "#fff" },
    tracker: { name: "Tracker", c: "#8A55D6", band: "#6B3FB5", fg: "#fff" }
  };
  const st = document.createElement("style");
  st.textContent = `
body.tt{background:#F6F9FC!important}
body.tt>header{box-shadow:none!important}
.tt-band{border-bottom:5px solid #FFBC04;margin:0 0 16px;position:relative;overflow:hidden}
.tt-band .in{max-width:1100px;margin:0 auto;padding:14px 18px 16px;position:relative;z-index:1}
.tt-band h2{margin:0;font:600 clamp(22px,2.6vw,28px)/1.2 Fredoka,Nunito,sans-serif;color:inherit}
.tt-band p{margin:3px 0 0;font:700 14px Nunito,sans-serif;opacity:.9}
.tt-band p:empty{display:none}
.tt-band .sy{position:absolute;font:700 28px Fredoka,Nunito,sans-serif;opacity:.16;pointer-events:none;color:inherit}
@media (max-width:600px){.tt-band .in{padding:10px 14px 12px}.tt-band .sy{display:none}}
body.tt #app>.card,body.tt #app .card:not(.modal .card){background:#fff;border:0;border-top:6px solid var(--sec,#0478BA);box-shadow:0 2px 0 #E3EEF7,0 6px 18px rgba(20,60,110,.06)}
body.tt .sidesw{border-color:#E3EEF7}
body.tt .sidesw button.on{background:var(--sec,#0478BA);color:var(--secfg,#fff)}
body.tt .sidesw button[data-side="quest"]:not(.on){color:#1E7B4E}
body.tt .sidesw button[data-side="lab"]:not(.on){color:#0478BA}
body.tt .sidesw button[data-side="lessons"]:not(.on){color:#9A6A00}
body.tt .sidesw button[data-side="quizzes"]:not(.on){color:#C25E00}
body.tt .sidesw button[data-side="tracker"]:not(.on){color:#6B3FB5}
body.tt .lab-side{box-shadow:0 5px 0 #E3EEF7}
body.tt button.b1{box-shadow:0 3px 0 rgba(0,0,0,.18)}`;
  document.head.appendChild(st);
  document.body.classList.add("tt");
  const SY = ["+", "\u00d7", "\u00bd", "\u00f7", "%"];
  function band() {
    let b = document.getElementById("ttband");
    if (!b) {
      const head = document.querySelector("body>header"); if (!head) return null;
      b = document.createElement("div"); b.id = "ttband"; b.className = "tt-band"; b.setAttribute("role", "presentation");
      b.innerHTML = `<div class="in"><h2 id="ttt"></h2><p id="tts"></p></div>` + SY.map((s, i) => `<span class="sy" aria-hidden="true" style="right:${18 + i * 64}px;top:${i % 2 ? 28 : 8}px">${s}</span>`).join("");
      head.insertAdjacentElement("afterend", b);
    }
    return b;
  }
  const getUser = () => { try { return USER; } catch (e) { return undefined; } };
  const getSchool = () => { try { return SCHOOL; } catch (e) { return undefined; } };
  let last = "";
  function update() {
    const b = band(); if (!b) return;
    if (!getUser()) { b.style.display = "none"; return; }
    b.style.display = "";
    const k = SEC[window.SIDE] ? window.SIDE : "home", s = SEC[k], sch = getSchool();
    const sub = sch && sch.name ? sch.name : "";
    const key = k + "|" + sub; if (key === last) return; last = key;
    b.style.background = s.band; b.style.color = s.fg;
    document.getElementById("ttt").textContent = s.name;
    document.getElementById("tts").textContent = sub;
    document.body.style.setProperty("--sec", s.c);
    document.body.style.setProperty("--secfg", s.fg === "#fff" && s.c === "#FFBC04" ? "#1B2445" : (s.c === "#FFBC04" ? "#1B2445" : "#fff"));
  }
  const app = document.getElementById("app");
  if (app) new MutationObserver(update).observe(app, { childList: true });
  setInterval(update, 1000);
  update();
})();
