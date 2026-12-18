import "./campaign.css";

const offers = [
  { name: "Recruit", price: 420, recruits: 100, gain: "+100 troops" },
  { name: "Resupply", price: 300, recruits: 0, gain: "+2 charges" },
] as const;

type View = "Greyhaven" | "Stoneford" | "Dunrock" | "Army";

export function mountCampaign(scene: HTMLElement) {
  scene.classList.add("campaign");
  let view: View = "Greyhaven";
  let gold = 640;
  let recruits = 120;
  let troops = 300;
  let charges = 1;
  let phase: "idle" | "preview" | "ordered" | "arrived" | "stayed" = "idle";
  const income = () => (recruits === 120 ? 80 : 60);
  const done = () => phase === "arrived" || phase === "stayed";

  function offerButton(offer: (typeof offers)[number]) {
    const balance = gold - offer.price;
    const blocked =
      recruits < offer.recruits ? "Too few recruits" : balance < 0 ? `Short ${-balance} gold` : "";
    return `<button data-choice="${offer.name}" ${blocked ? "disabled" : ""}>
      <strong>${offer.name} · ${offer.price} gold</strong>
      ${offer.gain} ${offer.recruits ? " · −20 income" : ""}
      <small>${blocked || `${balance} gold left`}</small>
    </button>`;
  }
  function panel() {
    if (done())
      return `<h1>Turn 5 · ${phase === "arrived" ? "Stoneford reached" : "Held at Greyhaven"}</h1>
      <p>Sample turn complete. Income collected.</p>
      <button data-choice="Restart">Restart preview</button>`;
    if (phase === "preview")
      return `<h1>Greyhaven → Stoneford</h1>
      <p>1 road segment · Arrive turn 5 · 0 gold</p>
      <button class="primary" data-choice="Confirm">Confirm march</button>
      <button data-choice="Cancel">Cancel</button>`;
    if (view === "Dunrock")
      return `<h1>Dunrock</h1><p>Enemy stronghold. Secure Stoneford first.</p>
        <button data-choice="Army">Select army</button>`;
    if (view === "Greyhaven")
      return `<h1>Greyhaven</h1>
      <div class="offers">${offers.map(offerButton).join("")}</div>
      <button data-choice="Army">Select army →</button>`;
    return `<h1>${view === "Army" ? "First Army" : "Stoneford"}</h1>
      <p>${view === "Army" ? "Stationed at Greyhaven" : "Contested river crossing"} · 1 turn by road</p>
      ${phase === "ordered" ? '<button data-choice="Cancel">Cancel march</button>' : '<button class="primary" data-choice="March">Preview march to Stoneford</button>'}
      <button data-choice="Greyhaven">Greyhaven</button>`;
  }

  function render() {
    const marching = phase === "preview" || phase === "ordered" || phase === "arrived";
    const marker = (name: View, detail: string, x: number, y: number) => `
    <button class="marker" style="left:${x}%;top:${y}%" data-choice="${name}"
      aria-pressed="${!done() && view === name}" ${done() ? "disabled" : ""}>
      ${name === "Army" ? "First Army" : name}<small>${detail}</small>
    </button>`;
    scene.innerHTML = `
      <header>
        <span>Turn <b>${done() ? 5 : 4}</b></span>
        <span>Treasury <b>${gold}</b></span>
        <span>Net income <b>+${income()}</b></span>
        <span>Recruits <b>${recruits}</b></span>
      </header>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d="M193 725 Q231 677 316 658 T455 584 Q465 554 517 552 T572 517 Q578 477 662 440 L724 405 Q760 382 772 329 T850 282 L892 213" />
        ${marching ? '<path class="route" d="M316 658 Q435 621 455 584 Q465 554 517 552 T572 517 Q578 477 662 440 L705 414"/><circle cx="705" cy="414" r="9" />' : ""}
      </svg>
      ${marker("Greyhaven", "Imperial city", 13, 43)}
      ${marker("Stoneford", "Contested", 69, 31)}
      ${marker("Dunrock", "Enemy city", 88, 27)}
      ${marker("Army", `${troops} troops · ${charges} ${charges === 1 ? "charge" : "charges"}`, phase === "arrived" ? 70 : 33, phase === "arrived" ? 51 : 58)}
      <section aria-live="polite">${panel()}</section>
      <aside>
        ${
          !done()
            ? `<span>${phase === "ordered" ? "March ordered · Stoneford · Turn 5" : phase === "preview" ? "Confirm or cancel your march" : "Holding at Greyhaven"}</span>
        <button class="primary" data-choice="End" ${phase === "preview" ? "disabled" : ""}>End Turn</button>`
            : ""
        }
      </aside>`;
  }

  function choose(choice: string) {
    if (choice === "Restart") {
      location.reload();
      return;
    }
    if (done()) return;
    const offer = offers.find((o) => o.name === choice);
    if (offer && gold >= offer.price && recruits >= offer.recruits) {
      gold -= offer.price;
      recruits -= offer.recruits;
      troops += offer.recruits;
      if (offer.name === "Resupply") charges += 2;
    }
    if (
      choice === "Army" ||
      choice === "Stoneford" ||
      choice === "Dunrock" ||
      choice === "Greyhaven"
    ) {
      if (phase === "preview") phase = "idle";
      view = choice;
    }
    if (choice === "March") phase = "preview";
    if (choice === "Cancel") phase = "idle";
    if (choice === "Confirm") phase = "ordered";
    if (choice === "End" && phase !== "preview") {
      gold += income();
      phase = phase === "ordered" ? "arrived" : "stayed";
    }
    render();
  }
  scene.addEventListener("click", (event) => {
    const action =
      event.target instanceof Element && event.target.closest("button")?.dataset.choice;
    if (action) choose(action);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && phase === "preview") choose("Cancel");
  });
  render();
}
