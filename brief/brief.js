"use strict";
const sheets = [...document.querySelectorAll(".sheet")];
const notes = JSON.parse(document.querySelector("#speaker-notes").textContent);
const byId = id => document.getElementById(id);
const panel = byId("panel");
const index = byId("index");
let current = 0;

function slideFromHash() {
  const value = /^#(\d+)$/.exec(location.hash);
  return value ? Math.max(0, Math.min(sheets.length - 1, Number(value[1]) - 1)) : 0;
}
function render() {
  current = slideFromHash();
  if (panel.open) panel.close();
  sheets.forEach((slide, i) => { slide.hidden = i !== current; });
  const speaker = sheets[current].dataset.speaker;
  byId("count").textContent = String(current + 1).padStart(2, "0") + " / " + sheets.length;
  byId("presenter").textContent = "Presented by " + speaker;
  byId("prev").disabled = current === 0;
  byId("next").disabled = current === sheets.length - 1;
  document.title = sheets[current].querySelector("h1").textContent + " · Building STAR";
}
function go(i) {
  if (i < 0 || i >= sheets.length || i === current) return;
  location.hash = String(i + 1);
  render();
}
function openPanel(kind) {
  const body = byId("body-copy");
  body.replaceChildren();
  index.hidden = kind !== "contents";
  if (kind === "contents") {
    byId("panel-title").textContent = "Slides";
    [...index.querySelectorAll("a")].forEach((a,i) => {
      if (i === current) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
  } else if (kind === "notes") {
    byId("panel-title").textContent = "Speaker notes · " + sheets[current].dataset.speaker;
    const p = document.createElement("p");
    p.textContent = notes[current];
    body.append(p);
  } else {
    byId("panel-title").textContent = sheets[current].querySelector("h1").textContent;
    body.append(...[...sheets[current].querySelector(".transcript").children].map(node => node.cloneNode(true)));
  }
  panel.showModal();
  panel.scrollTop = 0;
}
async function fullscreen() {
  if (document.fullscreenElement) await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
}
byId("prev").onclick = () => go(current - 1);
byId("next").onclick = () => go(current + 1);
byId("close").onclick = () => panel.close();
index.onclick = e => { if (e.target.closest("a")) panel.close(); };
panel.addEventListener("click", e => {
  const bounds = panel.getBoundingClientRect();
  if (e.target === panel && (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom)) panel.close();
});
for (const kind of ["notes","contents","reader"]) byId(kind).onclick = () => openPanel(kind);
byId("full").hidden = !document.fullscreenEnabled;
byId("full").onclick = fullscreen;
document.addEventListener("fullscreenchange", () => byId("full").setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen"));
document.addEventListener("keydown", e => {
  if (panel.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === " " && e.target.closest("button,a")) return;
  switch (e.key.toLowerCase()) {
    case "arrowright":case "pagedown":case " ":go(current + 1);break;
    case "arrowleft":case "pageup":go(current - 1);break;
    case "home":go(0);break;
    case "end":go(sheets.length - 1);break;
    case "n":openPanel("notes");break;
    case "i":openPanel("contents");break;
    case "f":if (document.fullscreenEnabled) fullscreen();break;
    default:return;
  }
  e.preventDefault();
});
let start;
const stage = byId("stage");
stage.addEventListener("touchstart", e => { start = e.touches.length === 1 ? [e.touches[0].clientX,e.touches[0].clientY] : null; }, {passive:true});
stage.addEventListener("touchcancel", () => { start = null; });
stage.addEventListener("touchend", e => {
  if (!start || visualViewport?.scale > 1) return;
  const dx = e.changedTouches[0].clientX - start[0], dy = e.changedTouches[0].clientY - start[1];
  start = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
}, {passive:true});
window.addEventListener("hashchange", () => { if (slideFromHash() !== current) render(); });
render();
