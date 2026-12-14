// Stone Toad. Theme menu, clock and keyboard shortcuts. The site works without it.

const root = document.documentElement;
const themeMenu = document.getElementById("theme");
const clock = document.getElementById("clock");
const pages = [...document.querySelectorAll(".bar nav a")];

function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode */ }
}
function load(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

// ---- theme ----

function paintBrowserBar() {
  document.querySelector('meta[name="theme-color"]').content =
    getComputedStyle(root).getPropertyValue("--dark-background").trim();
}
function setTheme(name) {
  root.dataset.theme = name;
  themeMenu.value = name;
  save("theme", name);
  paintBrowserBar();
}
themeMenu.value = root.dataset.theme;
themeMenu.addEventListener("change", () => setTheme(themeMenu.value));
paintBrowserBar();

// "Try it on this site" buttons on the made page
document.querySelectorAll("[data-try-theme]").forEach((button) =>
  button.addEventListener("click", () => setTheme(button.dataset.tryTheme)));

// ---- clock ----

function tick() {
  const now = new Date();
  const day = now.toLocaleDateString("en-US", { weekday: "short" });
  clock.textContent = day + " " + now.toTimeString().slice(0, 5);
}
tick();
setInterval(tick, 5000);

// ---- keyboard menu ----

const menu = document.createElement("dialog");
menu.setAttribute("aria-labelledby", "keys-title");
menu.innerHTML = `
  <h2 id="keys-title">Keyboard shortcuts</h2>
  <dl>
    ${pages.map((a, i) => `<dt>${i + 1}</dt><dd>${a.lastChild.textContent.trim()}</dd>`).join("")}
    <dt>t</dt><dd>next theme</dd>
    <dt>?</dt><dd>this menu</dd>
    <dt>esc</dt><dd>close</dd>
  </dl>
  <label><input type="checkbox"> Shortcuts on</label>
  <button type="button">Close</button>`;
document.body.append(menu);

const enabled = menu.querySelector("input");
enabled.checked = load("shortcuts") !== "off";
enabled.addEventListener("change", () => save("shortcuts", enabled.checked ? "on" : "off"));
menu.querySelector("button").addEventListener("click", () => menu.close());
menu.addEventListener("click", (e) => { if (e.target === menu) menu.close(); });
document.getElementById("keys").addEventListener("click", () => menu.showModal());

document.addEventListener("keydown", (e) => {
  if (!enabled.checked || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.matches("select, textarea, input:not([type=checkbox])")) return;

  if (e.key === "?") {
    menu.open ? menu.close() : menu.showModal();
  } else if (e.key === "t") {
    const next = (themeMenu.selectedIndex + 1) % themeMenu.options.length;
    setTheme(themeMenu.options[next].value);
  } else if (pages[e.key - 1]) {
    pages[e.key - 1].click();
  }
});

// ---- devlog: open the entry a link points at ----

function openLinkedEntry() {
  const entry = location.hash && document.getElementById(location.hash.slice(1));
  if (entry && entry.matches("details")) {
    entry.open = true;
    entry.scrollIntoView();
  }
}
openLinkedEntry();
addEventListener("hashchange", openLinkedEntry);
