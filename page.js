"use strict";
const $ = id => document.getElementById(id);

// The pretend phone
let last = null;
for (const b of document.querySelectorAll(".icons button")) b.addEventListener("click", () => {
  last = b;
  const say = b.dataset.say;
  $("name").textContent = b.textContent.trim();
  $("menu").className = "screen menu " + b.className;
  $("rows").hidden = !!say;
  $("ask").textContent = say || "";
  $("home").hidden = true;
  $("menu").hidden = false;
  $("name").focus({ preventScroll: true });
  $("tip").textContent = say ? "One tap, from anywhere on your home screen." : "One tap. The long way is " + b.dataset.way + ".";
});
$("back").addEventListener("click", () => {
  $("menu").hidden = true;
  $("home").hidden = false;
  if (last) last.focus({ preventScroll: true });
});

// The version line comes from the same file the app checks for updates, so it can't go stale
fetch("update.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : Promise.reject()).then(j => {
  const u = JSON.parse(atob(j.M));
  if (!/^\d+(\.\d+)+$/.test(u.name) || !/^[0-9a-f]{64}$/.test(u.sha256) || !(u.size > 0)) return;
  $("version").textContent = `Version ${u.name}, ${Math.round(u.size / 1000)} KB.`;
  $("which").textContent = "version " + u.name;
  $("sha").textContent = u.sha256;
  $("check").hidden = false;
}).catch(() => {});
