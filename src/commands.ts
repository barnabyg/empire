import "./commands.css";
import { catalogue, diagram, type Entry, type Layout, type Unit } from "./catalogue";
export const dragon = `<svg viewBox="0 0 190 100" aria-hidden="true" fill="#44231d" stroke="#e0aa61" stroke-width="1.5">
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

type Handlers = {
  preview: (layout?: Layout) => void;
  choose: (entry: Entry) => void;
};
export function mountCommands(root: HTMLElement, handlers: Handlers) {
  root.innerHTML = `<div class="categories"></div>
 <div hidden id="flyout" class="plate">
 <div class="tiles"></div>
 <footer><div id="command-detail" role="status"></div>
 <div class="pages"><button type="button" aria-label="Previous page">‹</button>
 <span></span><button type="button" aria-label="Next page">›</button></div></footer></div>`;
  function get<T extends HTMLElement = HTMLElement>(selector: string) {
    const node = root.querySelector<T>(selector);
    if (!node) throw new Error(selector);
    return node;
  }

  const tabs = get(".categories"),
    flyout = get("#flyout"),
    info = get("#command-detail"),
    tiles = get(".tiles");
  const back = get<HTMLButtonElement>(".pages button:first-child"),
    next = get<HTMLButtonElement>(".pages button:last-child");
  let category: string | undefined;
  let page = 0;
  let selected: Unit | undefined;
  let inspecting = false;
  function resetInspection() {
    inspecting = false;
    handlers.preview();
    info.textContent =
      category === "Formations"
        ? "Inspect a layout · Enter to confirm"
        : "Hover or focus for details";
  }
  function inspect(entry: Entry) {
    inspecting = true;
    const layout = entry.layout;
    const size = layout
      ? ` · ${layout.size} · ${layout.time ? `${layout.time} s` : "Timing undecided"}`
      : "";
    info.textContent = `${entry.name}${size} · ${entry.detail}`;
    handlers.preview(entry.state === "available" ? layout : undefined);
  }
  function showPage(entries: Entry[]) {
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
      button.setAttribute(
        "aria-disabled",
        String(entry.state === "blocked" || entry.state === "concept"),
      );
      button.setAttribute("aria-pressed", String(entry.state === "active"));
      button.innerHTML = `${entry.layout ? diagram(entry.layout) : `<b>${entry.name}</b>`}<small>${states[entry.state]}</small>`;
      button.onfocus = button.onmouseenter = () => inspect(entry);
      button.onblur = () => resetInspection();
      button.onmouseleave = () => {
        const focused =
          document.activeElement &&
          visible[Array.from(tiles.children).indexOf(document.activeElement)];
        if (focused) inspect(focused);
        else resetInspection();
      };
      button.onclick = () => {
        if (entry.state === "concept" || entry.state === "blocked") {
          inspect(entry);
          return;
        }
        if (entry.state === "active" && entry.name !== "Move") {
          close();
          return;
        }
        close();
        handlers.choose(entry);
      };
      tiles.append(button);
    }
  }
  function close() {
    if (!category) return;
    const tab = tabs.querySelector<HTMLButtonElement>("[aria-expanded=true]");
    tab?.setAttribute("aria-expanded", "false");
    flyout.hidden = true;
    category = undefined;
    resetInspection();
    tab?.focus({ preventScroll: true });
  }
  function refresh() {
    if (selected && category) showPage(catalogue(selected).get(category) ?? []);
  }
  function bind(unit?: Unit) {
    close();
    selected = unit;
    tabs.replaceChildren();
    if (!unit) return;
    for (const label of catalogue(unit).keys()) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.textContent = label;
      tab.setAttribute("aria-label", label);
      tab.setAttribute("aria-controls", "flyout");
      tab.setAttribute("aria-expanded", "false");
      tab.onclick = (event) => {
        if (category === label) {
          close();
          return;
        }
        close();
        category = label;
        page = 0;
        tab.focus({ preventScroll: true });
        tab.setAttribute("aria-expanded", "true");
        flyout.hidden = false;
        refresh();
        if (event.detail === 0) tiles.querySelector("button")?.focus();
      };
      tabs.append(tab);
    }
  }
  function turn(delta: number) {
    page += delta;
    refresh();
    tiles.querySelector("button")?.focus();
  }
  back.onclick = () => turn(-1);
  next.onclick = () => turn(1);
  function dismissMenu() {
    if (!category) return false;
    if (inspecting && category === "Formations") {
      tabs.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
      resetInspection();
    } else close();
    return true;
  }
  return { bind, close, refresh, dismissMenu };
}
