import "./commands.css";
import { catalogue, diagram, type Entry, layouts, type Unit } from "./catalogue";
import { standard } from "./ranks";

const dragon = `<svg viewBox="0 0 190 100" aria-hidden="true" fill="#44231d" stroke="#e0aa61" stroke-width="1.5">
<path d="M93 58Q71 16 25 12L4 57Q24 39 36 64Q52 43 60 72L91 64M97 58Q119 16 165 12L186 57Q166 39 154 64Q138 43 130 72L99 64"/>
<path d="M93 56L25 12L36 64M25 12L60 72M97 56L165 12L154 64M165 12L130 72" fill="none"/>
<path d="M96 5L102 16L110 12L101 27Q113 57 99 70Q93 97 123 89Q90 105 91 70Q77 57 89 27L80 12L88 16Z"/></svg>`;
const states = {
  active: "✓ Active",
  available: "Available",
  blocked: "× Blocked",
  concept: "Concept only",
};
const perPage = 4;
const initialMenu = { Regulars: "Formations", Sappers: "Actions", Mage: "Magic", Dragon: "Orders" };

export function mountCommands(scene: HTMLElement) {
  scene.className = "catalogue";
  const units: Unit[] = [
    { name: "3rd Regulars", role: "Regulars", layout: layouts[0] },
    { name: "Field Engineers", role: "Sappers", layout: layouts[0] },
    { name: "River Guard", role: "Mage", layout: layouts[0] },
    { name: "Ashwing", role: "Dragon", layout: layouts[0] },
  ];
  scene.innerHTML = `<header><small>STONEFORD &nbsp; / &nbsp; DESIGN PREVIEW</small><h1>Command catalogue</h1></header>
 <div class="muster"></div><p class="invitation">Select a unit to inspect its commands</p>
 <section aria-label="Command panel" hidden>
 <aside><small>SELECTED UNIT</small><h2></h2><div class="assignment"></div>
 <div class="work" hidden><label>Dig in <span></span><progress max="100"></progress></label><button type="button">Cancel work</button></div></aside>
 <div class="choices">
 <div class="categories"></div><div class="tiles"></div>
 <footer><div role="status"></div><div class="pages">
 <button type="button" aria-label="Previous page">‹</button> <span></span>
 <button type="button" aria-label="Next page">›</button></div></footer>
 </div>
 <button type="button" aria-label="Deselect unit" class="dismiss">×</button>
 </section>`;
  function get<T extends HTMLElement = HTMLElement>(selector: string) {
    const node = scene.querySelector<T>(selector);
    if (!node) throw new Error(selector);
    return node;
  }
  const muster = get(".muster"),
    panel = get("section"),
    info = get('[role="status"]'),
    tiles = get(".tiles"),
    tabs = get(".categories"),
    work = get(".work");
  const back = get<HTMLButtonElement>(".pages button:first-child"),
    next = get<HTMLButtonElement>(".pages button:last-child");
  let selected: Unit | undefined,
    category = "Formations",
    page = 0;
  let inspecting = false;
  const buttons = units.map((unit) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `${unit.name} · ${unit.role}`);
    button.innerHTML = `<span class="figure"></span><strong>${unit.name}<small>${unit.role}</small></strong>`;
    button.onclick = () => {
      selected = unit;
      category = initialMenu[unit.role];
      page = 0;
      render();
    };
    muster.append(button);
    return button;
  });
  function paint(unit: Unit, preview?: Entry) {
    const figure = buttons[units.indexOf(unit)].querySelector(".figure");
    if (!figure) return;
    figure.classList.toggle("preview", !!preview);
    figure.innerHTML =
      unit.role === "Dragon" ? dragon : standard + diagram(preview?.layout ?? unit.layout);
  }
  function progress() {
    if (selected?.started === undefined) {
      work.hidden = true;
      return;
    }
    const value = Math.min(100, Math.floor((performance.now() - selected.started) / 300));
    work.hidden = false;
    get<HTMLProgressElement>("progress").value = value;
    get(".work span").textContent = value === 100 ? "· Fortified" : `· ${value}%`;
  }
  window.setInterval(progress, 300);
  function resetInspection() {
    inspecting = false;
    if (selected) paint(selected);
    info.textContent =
      category === "Formations"
        ? "Hover or focus a diagram to inspect the ranks."
        : "Hover or focus a command for details.";
  }
  function inspect(unit: Unit, entry: Entry) {
    inspecting = true;
    const layout = entry.layout;
    const size = layout
      ? ` · ${layout.size} · ${layout.time ? `${layout.time} s` : "Timing undecided"}`
      : "";
    info.textContent = `${entry.name}${size} · ${entry.detail}`;
    paint(unit, entry.state === "available" && layout ? entry : undefined);
  }
  function showPage(unit: Unit, entries: Entry[]) {
    const pages = Math.ceil(entries.length / perPage);
    back.disabled = page === 0;
    next.disabled = page === pages - 1;
    get(".pages span").textContent = `${page + 1} / ${pages}`;
    tiles.replaceChildren();
    resetInspection();
    const visible = entries.slice(page * perPage, (page + 1) * perPage);
    for (const entry of visible) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = entry.state;
      button.setAttribute("aria-label", entry.name);
      button.setAttribute("aria-describedby", "command-detail");
      button.setAttribute("aria-disabled", String(entry.state !== "available"));
      button.setAttribute("aria-pressed", String(entry.state === "active"));
      button.innerHTML = `${entry.layout ? diagram(entry.layout) : `<b>${entry.name}</b>`}<small>${states[entry.state]}</small>`;
      button.onfocus = button.onmouseenter = () => inspect(unit, entry);
      button.onblur = () => resetInspection();
      button.onmouseleave = () => {
        const focused =
          document.activeElement &&
          visible[Array.from(tiles.children).indexOf(document.activeElement)];
        if (focused) inspect(unit, focused);
        else resetInspection();
      };
      button.onclick = () => {
        if (entry.state !== "available") {
          inspect(unit, entry);
          return;
        }
        if (entry.layout) unit.layout = entry.layout;
        else if (entry.name === "Dig in") unit.started = performance.now();
        render();
        tiles.querySelector<HTMLButtonElement>(".active")?.focus();
      };
      tiles.append(button);
    }
  }
  function render() {
    buttons.forEach((button, i) => {
      const unit = units[i];
      button.setAttribute("aria-pressed", String(unit === selected));
      paint(unit);
    });
    panel.hidden = !selected;
    get(".invitation").hidden = !!selected;
    const unit = selected;
    if (!unit) return;
    const menus = catalogue(unit);
    get("h2").textContent = unit.name;
    get(".assignment").textContent =
      unit.role === "Dragon"
        ? "Circling · Airborne"
        : `Hold · ${unit.layout.name} · Defensive${unit.role === "Mage" ? " · Ward sustained" : unit.role === "Sappers" ? " · 2 charges" : ""}`;
    tabs.replaceChildren();
    for (const label of menus.keys()) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.textContent = label;
      tab.setAttribute("aria-pressed", String(category === label));
      tab.onclick = () => {
        category = label;
        page = 0;
        render();
        tiles.querySelector("button")?.focus();
      };
      tabs.append(tab);
    }
    showPage(unit, menus.get(category) ?? []);
    progress();
  }
  function turn(delta: number) {
    page += delta;
    render();
    tiles.querySelector("button")?.focus();
  }
  back.onclick = () => turn(-1);
  next.onclick = () => turn(1);
  info.id = "command-detail";
  get(".work button").onclick = () => {
    if (selected) selected.started = undefined;
    render();
    tiles.querySelector("button")?.focus();
  };
  function close() {
    if (selected) buttons[units.indexOf(selected)].focus();
    selected = undefined;
    inspecting = false;
    render();
  }
  get(".dismiss").onclick = close;
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !selected) return;
    if (inspecting) {
      tabs.querySelector<HTMLButtonElement>("[aria-pressed=true]")?.focus();
      resetInspection();
    } else close();
  });
  render();
}
