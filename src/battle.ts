import "./battle.css";
import { standard, troops } from "./ranks";

type Point = { x: number; y: number };
type Pose = Point & { angle: number };
type Company = Pose & { name: string; button: HTMLButtonElement; order?: Pose };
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
 <div><small>SELECTED COMPANY</small><h2></h2><div id="status"></div></div>
 <div class="orders">
 <button id="move" type="button">Move</button>
 <button id="hold" type="button">Hold</button>
 <button id="rotate" type="button">Rotate ↻</button>
 <button id="confirm" type="button">Confirm move</button>
 <button id="cancel" type="button">Cancel</button>
 </div>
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
  const companies: Company[] = ["1st Regulars", "2nd Regulars", "Reserve"].map((name, i) => {
    const button = document.createElement("button");
    button.className = "company";
    button.type = "button";
    button.innerHTML = `${troops(i + 1)}${standard}<span>${name}</span>`;
    button.onclick = () => select(companies[i]);
    scene.append(button);
    return { name, button, x: [31, 66, 48][i], y: [53, 54, 66][i], angle: 0 };
  });
  let selected: Company | undefined;
  let targeting = false;
  let preview: Pose | undefined;
  let drag: Point | undefined;
  let paused = true;
  let seconds = 300;
  let last = performance.now();
  const message = () =>
    !selected
      ? "Select a company by its banner or ranks"
      : preview
        ? `Preview · Facing ${heading(preview.angle)} · Confirm or press Esc to cancel`
        : targeting
          ? "Click open ground on the near bank. Drag to set facing."
          : selected.order
            ? paused
              ? "Order queued · Resume to march"
              : "Moving · Pause with Space"
            : "Choose Move or right-drag on the field";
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
      ghost.style.transform = `translate(-50%,-50%) rotate(${preview.angle}deg)`;
    }
  }
  function update() {
    toggle.textContent = paused ? "▶  Resume" : "Ⅱ  Pause";
    clock.textContent = `${paused ? "Paused" : "Running"} · ${Math.floor(Math.ceil(seconds) / 60)}:${String(Math.ceil(seconds) % 60).padStart(2, "0")}`;
    controls.hidden = !selected;
    if (selected) {
      get("h2").textContent = selected.name;
      get("#status").textContent = selected.order
        ? `${paused ? "Queued" : "Marching"} · Face ${heading(selected.order.angle)}`
        : `Holding · Facing ${heading(selected.angle)}`;
    }
    for (const id of ["move", "hold"]) get(`#${id}`).hidden = targeting;
    for (const id of ["rotate", "confirm"]) get(`#${id}`).hidden = !preview;
    get("#cancel").hidden = !targeting;
    hint.textContent = seconds ? message() : "Time expired · Restart the preview";
    draw();
  }
  function select(unit?: Company) {
    selected = unit;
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
  get("#move").onclick = () => {
    targeting = true;
    update();
  };
  get("#hold").onclick = () => {
    if (selected) selected.order = undefined;
    select(selected);
  };
  get("#rotate").onclick = () => {
    if (preview) preview.angle = (preview.angle + 45) % 360;
    update();
  };
  get("#confirm").onclick = confirm;
  get("#cancel").onclick = cancel;
  get("#close").onclick = () => select();
  get(".reset").onclick = () => location.reload();
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cancel();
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
    const x = (e.clientX / innerWidth) * 100,
      y = (e.clientY / innerHeight) * 100;
    if (x < 9 || x > 91 || y < 43 || y > 67) {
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
