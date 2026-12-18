import { type Layout, layouts, type Unit } from "./catalogue";
import { dragon, mountCommands } from "./commands";
import "./battle.css";
import { standard, troops } from "./ranks";

type Point = { x: number; y: number };
type Pose = Point & { angle: number };
type Company = Pose & Unit & { button: HTMLButtonElement; key: number };
const bearings = [
  "North",
  "North-east",
  "East",
  "South-east",
  "South",
  "South-west",
  "West",
  "North-west",
];
const position = (node: HTMLElement, p: Point) => {
  node.style.left = `${p.x}%`;
  node.style.top = `${p.y}%`;
};
const heading = (angle: number) => bearings[(((angle / 45) % 8) + 8) % 8];

export function mountBattle(scene: HTMLElement) {
  scene.className = "battle";
  scene.innerHTML = `
 <div class="ground"></div>
 <div class="enemy">${troops(0, true)}<span>◆ &nbsp; Enemy infantry</span></div>
 <div class="objective plate"><small>STONEFORD &nbsp; / &nbsp; DEFENCE</small><h1>Hold the Crossing</h1>Save at least 3 of 5 wagons</div>
 <div class="clock plate"><button type="button" id="toggle"></button><time></time></div>
 <div class="exit plate">↙ &nbsp; Wagon exit</div>
 <svg class="paths" aria-hidden="true"></svg>
 <div class="ghost" hidden><span class="bearing"></span></div>
 <section class="commands plate" aria-label="Selected company" hidden>
 <div class="summary"><h2></h2><div id="status"></div></div>
 <div id="work" hidden><label>Dig in <span></span><progress max="30"></progress></label><button type="button">Cancel work</button></div>
 <div id="menus"></div>
 <button id="rotate" type="button">Rotate ↻</button>
 <button id="confirm" type="button">Confirm move</button>
 <button id="cancel" type="button">Cancel</button>
 <button type="button" aria-label="Deselect company" id="close">×</button></section>
 <div class="guide plate" role="status"></div>
 <button class="reset plate" type="button">↺ &nbsp; Restart</button>`;
  function get<T extends HTMLElement = HTMLElement>(selector: string) {
    const element = scene.querySelector<T>(selector);
    if (!element) throw new Error(selector);
    return element;
  }
  const clock = get("time"),
    toggle = get("#toggle"),
    controls = get(".commands"),
    hint = get(".guide"),
    ghost = get(".ghost"),
    ground = get(".ground");
  const paths = scene.querySelector("svg.paths") as SVGSVGElement;
  const companies: Company[] = [];
  function add(name: string, role: Unit["role"], x: number, y: number) {
    const button = document.createElement("button");
    button.className = "company";
    button.type = "button";
    button.setAttribute("aria-label", name);
    const unit: Company = {
      button,
      name,
      role,
      x,
      y,
      angle: 0,
      layout: layouts[0],
      key: companies.length + 1,
    };
    const attachment = role === "Mage" || role === "Sappers" ? ` · ${role}` : "";
    button.innerHTML = `${role === "Dragon" ? dragon : troops(unit.key) + standard}<span>${name}${attachment}</span>`;
    button.classList.toggle("dragon", role === "Dragon");
    button.onclick = () => select(unit === selected ? undefined : unit);
    companies.push(unit);
    scene.append(button);
  }
  add("1st Regulars", "Sappers", 25, 50);
  add("2nd Regulars", "Mage", 66, 50);
  add("Reserve", "Regulars", 46, 56);
  add("Ashwing", "Dragon", 85, 18);
  let selected: Company | undefined;
  let targeting = false;
  let preview: Pose | undefined;
  let drag: Point | undefined;
  let paused = true;
  let seconds = 300;
  let last = performance.now();
  function paint(layout?: Layout) {
    if (!selected || selected.role === "Dragon") return;
    const unit = selected;
    const shape = layout ?? unit.layout;
    unit.button.classList.toggle("inspecting", !!layout);
    if (unit.button.dataset.layout === shape.name) return;
    unit.button.dataset.layout = shape.name;
    const ranks = unit.button.querySelector(".ranks");
    if (ranks) ranks.outerHTML = troops(unit.key, false, shape.name);
  }
  const commands = mountCommands(get("#menus"), {
    preview: paint,
    choose(entry) {
      if (!selected) return;
      if (entry.layout) {
        selected.layout = entry.layout;
        paint();
      } else if (entry.name === "Dig in") selected.started = seconds;
      else if (entry.name === "Move") targeting = true;
      else if (entry.name === "Hold") selected.order = undefined;
      update();
    },
  });
  const work = get("#work");
  function progress() {
    const start = selected?.started;
    work.hidden = start === undefined;
    if (start === undefined) return;
    const elapsed = Math.min(30, start - seconds);
    get<HTMLProgressElement>("progress").value = elapsed;
    get("#work span").textContent =
      elapsed === 30
        ? "Fortified"
        : paused && elapsed === 0
          ? "queued"
          : `${Math.floor(elapsed / 0.3)}%`;
  }
  get("#work button").onclick = () => {
    if (selected) selected.started = undefined;
    commands.close();
    update();
  };
  function draw() {
    let lines = "";
    for (const unit of companies) {
      position(unit.button, unit);
      unit.button.style.setProperty("--angle", `${unit.angle}deg`);
      unit.button.setAttribute("aria-pressed", String(selected === unit));
      const dest = (selected === unit && preview) || unit.order;
      if (!dest) continue;
      const colour = dest === preview ? "#ffe095" : "#a2ffec";
      lines += `<line x1="${unit.x}%" y1="${unit.y}%" x2="${dest.x}%" y2="${dest.y}%" stroke="${colour}" stroke-dasharray="9 6" stroke-width="4"/><circle cx="${dest.x}%" cy="${dest.y}%" r="6" fill="${colour}"/>`;
    }
    paths.innerHTML = lines;
    ghost.hidden = !preview;
    if (preview) {
      position(ghost, preview);
      ghost.dataset.layout = selected?.layout.name;
      ghost.style.transform = `translate(-50%,-50%) rotate(${preview.angle}deg)`;
    }
  }
  function update() {
    toggle.textContent = paused ? "▶  Resume" : "Ⅱ  Pause";
    clock.textContent = `${paused ? "Paused" : "Running"} · ${Math.floor(Math.ceil(seconds) / 60)}:${String(Math.ceil(seconds) % 60).padStart(2, "0")}`;
    controls.hidden = !selected;
    if (selected) {
      get("h2").textContent = selected.name;
      const state = selected.order
        ? `${paused ? "Queued" : "Marching"} · Face ${heading(selected.order.angle)}`
        : `Holding · Facing ${heading(selected.angle)}`;
      const extra =
        selected.role === "Sappers" ? " · 2 charges" : selected.role === "Mage" ? " · Ward" : "";
      get("#status").textContent =
        selected.role === "Dragon"
          ? "Circling · Airborne"
          : `${state} · ${selected.layout.name}${extra}`;
    }
    progress();
    get("#menus").hidden = targeting;
    for (const id of ["rotate", "confirm"]) get(`#${id}`).hidden = !preview;
    get("#cancel").hidden = !targeting;
    hint.hidden = !targeting && seconds > 0;
    hint.textContent = !seconds
      ? "Time expired · Restart the preview"
      : preview
        ? `Preview · Facing ${heading(preview.angle)} · Confirm or press Esc to cancel`
        : "Click open ground on the near bank. Drag to set facing.";
    draw();
  }
  function select(unit?: Company) {
    commands.bind(unit);
    selected = unit;
    if (unit) paint();
    targeting = false;
    preview = undefined;
    drag = undefined;
    update();
  }
  function pause() {
    if (!seconds) return;
    paused = !paused;
    last = performance.now();
    update();
  }
  function confirm() {
    if (!selected || !preview || !seconds) return;
    selected.order = preview;
    select(selected);
  }
  function cancel() {
    select(targeting ? selected : undefined);
  }
  toggle.onclick = pause;
  get("#rotate").onclick = () => {
    if (preview) preview.angle = (preview.angle + 45) % 360;
    update();
  };
  get("#confirm").onclick = confirm;
  get("#cancel").onclick = cancel;
  get("#close").onclick = () => select();
  get(".reset").onclick = () => location.reload();
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !commands.dismissMenu()) cancel();
    if (e.code === "Space" && !e.repeat) {
      e.preventDefault();
      pause();
    }
  });
  ground.oncontextmenu = (e) => e.preventDefault();
  ground.onpointerdown = (e) => {
    if (!selected || !seconds) return;
    if (!targeting && e.button === 0) {
      select();
      return;
    }
    commands.close();
    if (selected.role === "Dragon" || selected.started !== undefined) {
      hint.hidden = false;
      hint.textContent =
        selected.role === "Dragon"
          ? "Flight is unavailable in this preview"
          : "Cancel work before moving";
      return;
    }
    const x = (e.clientX / innerWidth) * 100,
      y = (e.clientY / innerHeight) * 100;
    if (x < 9 || x > 91 || y < 43 || y > 67) {
      hint.hidden = false;
      hint.textContent = "Outside the field · Choose grass on the near bank";
      return;
    }
    drag = { x: e.clientX, y: e.clientY };
    ground.setPointerCapture(e.pointerId);
    targeting = true;
    preview = { x, y, angle: selected.angle };
    update();
  };
  ground.onpointermove = (e) => {
    if (!drag || !preview) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 8) {
      preview.angle = (Math.round((Math.atan2(dx, -dy) * 4) / Math.PI) * 45 + 360) % 360;
      update();
    }
  };
  ground.onpointerup = (e) => {
    if (!drag) return;
    drag = undefined;
    if (e.button === 2) confirm();
  };
  ground.onpointercancel = () => select(selected);
  function tick(now: number) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!paused) {
      const old = Math.ceil(seconds);
      seconds = Math.max(0, seconds - dt);
      let refresh = old !== Math.ceil(seconds);
      if (!seconds) {
        paused = true;
        select();
        toggle.setAttribute("disabled", "");
        for (const unit of companies) unit.button.disabled = true;
      }
      let moved = false;
      for (const unit of companies) {
        if (!unit.order) continue;
        const dx = unit.order.x - unit.x,
          dy = unit.order.y - unit.y;
        const distance = Math.hypot(dx, dy);
        const fraction = distance ? Math.min(1, (dt * 9) / distance) : 1;
        unit.x += dx * fraction;
        unit.y += dy * fraction;
        moved = true;
        if (fraction === 1) {
          unit.angle = unit.order.angle;
          unit.order = undefined;
          if (unit === selected) commands.refresh();
          refresh = true;
        }
      }
      if (refresh) update();
      else if (moved) draw();
    }
    requestAnimationFrame(tick);
  }
  update();
  requestAnimationFrame(tick);
}
