export const layouts = [
  { name: "Line", size: "48 × 8 m", time: 6, ranks: ["############", "############"] },
  { name: "Column", size: "12 × 32 m", time: 12, ranks: Array(8).fill("###") as string[] },
  {
    name: "Loose order",
    size: "60 × 20 m",
    time: 8,
    ranks: ["# # # # # # ", " # # # # # #", "# # # # # # ", " # # # # # #"],
  },
  {
    name: "Deep line",
    size: "24 × 16 m",
    time: 10,
    ranks: ["######", "######", "######", "######"],
  },
  {
    name: "Square",
    size: "24 × 24 m",
    ranks: ["#######", "#     #", "#     #", "#     #", "#     #", "#     #", "#######"],
  },
  {
    name: "Wedge",
    size: "36 × 20 m",
    ranks: ["    #    ", "   ###   ", "  #####  ", " ####### ", "#########"],
  },
  { name: "Shield wall", size: "32 × 12 m", ranks: ["========", "########", "########"] },
  {
    name: "Skirmish screen",
    size: "56 × 12 m",
    ranks: ["#  #  #  #  #", " #  #  #  #  ", "  #  #  #  # "],
  },
  {
    name: "Circular defence",
    size: "28 × 28 m",
    ranks: ["  ###  ", " #   # ", "#     #", "#     #", "#     #", " #   # ", "  ###  "],
  },
  {
    name: "Echelon",
    size: "40 × 16 m",
    ranks: ["####      ", "  ####    ", "    ####  ", "      ####"],
  },
  {
    name: "Refused flank",
    size: "44 × 16 m",
    ranks: ["########   ", "#########  ", "        ## ", "         ##"],
  },
];

export type Layout = (typeof layouts)[number];
export type Unit = {
  name: string;
  role: "Regulars" | "Sappers" | "Mage" | "Dragon";
  layout: Layout;
  started?: number;
  order?: { x: number; y: number; angle: number };
};
export type Entry = {
  name: string;
  layout?: Layout;
  state: "active" | "available" | "blocked" | "concept";
  detail: string;
};
const concepts = (...names: string[]): Entry[] =>
  names.map((name) => ({
    name,
    state: "concept",
    detail: "Layout sample only. No order will be issued.",
  }));
const blocked = (name: string, detail: string): Entry => ({ name, state: "blocked", detail });
const active = (name: string, detail: string): Entry => ({ name, state: "active", detail });

export function catalogue(unit: Unit) {
  const menus = new Map<string, Entry[]>();
  const dragon = unit.role === "Dragon";
  const move =
    unit.started !== undefined
      ? blocked("Move", "Cancel work to move.")
      : unit.order
        ? active("Move", "Select a new destination.")
        : { name: "Move", state: "available" as const, detail: "Choose a destination and facing." };
  const hold = unit.order
    ? { name: "Hold", state: "available" as const, detail: "Stop at the current position." }
    : active("Hold", "Holding this position.");
  menus.set(
    "Orders",
    dragon
      ? [
          active("Circle", "Circling above the crossing."),
          ...concepts("Dive", "Land", "Fly to safety"),
        ]
      : [
          move,
          hold,
          blocked("Attack", "Combat is unavailable in this preview."),
          ...concepts(
            "Withdraw",
            "Advance cautiously",
            "Charge",
            "Pursue",
            "Intercept",
            "Guard another unit",
            "Escort column",
            "Rally at point",
            "Patrol",
            "Fighting withdrawal",
          ),
        ],
  );
  if (!dragon) {
    menus.set(
      "Formations",
      layouts.map((layout): Entry => {
        const { name, time } = layout;
        if (!time) return { ...concepts(name)[0], layout };
        if (layout === unit.layout) return { ...active(name, "Current layout"), layout };
        if (unit.started !== undefined)
          return { ...blocked(name, "Cancel Dig in to reform."), layout };
        if (name === "Deep line") return { ...blocked(name, "Requires heavy infantry."), layout };
        return { name, layout, state: "available", detail: "Select to reform." };
      }),
    );
    menus.set("Stances", [
      active("Defensive", "Maintain position under pressure."),
      ...concepts(
        "Aggressive",
        "Brace",
        "Evade",
        "Hold fire",
        "Fire at will",
        "Return fire",
        "Conserve ammunition",
      ),
    ]);
  }
  const actions: Entry[] = dragon
    ? concepts("Breath attack", "Wing buffet", "Climb", "Recover")
    : [
        unit.started !== undefined
          ? active("Dig in", "Select Cancel work to leave this position.")
          : unit.order
            ? blocked("Dig in", "Hold position before digging.")
            : { name: "Dig in", state: "available", detail: "Fortify the position in 30 seconds." },
        ...concepts(
          "Rest",
          "Reform",
          "Conceal position",
          "Prepare ambush",
          "Deploy stakes",
          "Dig trench",
          "Build barricade",
          "Construct earthworks",
          "Establish fallback position",
        ),
      ];
  if (unit.role === "Sappers")
    actions.unshift(
      blocked("Ground blast", "Training field · live charges prohibited."),
      ...concepts(
        "Demolish bridge",
        "Construct pontoon crossing",
        "Lay trap",
        "Clear obstacle",
        "Scout",
        "Establish aid station",
        "Rally allies",
        "Resupply ammunition",
      ),
    );
  menus.set("Actions", actions);
  if (unit.role === "Mage")
    menus.set("Magic", [
      active("Ward", "Sustained over this company."),
      blocked("Counter", "No hostile cast detected."),
      ...concepts(
        "Reveal hidden troops",
        "Conceal advance",
        "Raise mist",
        "Wind barrier",
        "Firestorm",
        "Earth rampart",
        "Dispel ward",
        "Heal wounded",
        "Silence caster",
        "Open portal",
      ),
    ]);
  return menus;
}

// Fixed facing and spacing keep widths and depths comparable between choices.
export function diagram(layout: Layout) {
  const dots = layout.ranks
    .map((row, y) =>
      [...row]
        .map((symbol, x) => {
          const cx = 72 + (x - (row.length - 1) / 2) * 10;
          const cy = 54 + (y - (layout.ranks.length - 1) / 2) * 9;
          if (symbol === " ") return "";
          if (symbol === "=")
            return `<rect x="${cx - 4.5}" y="${cy - 4}" width="9" height="8" rx="1"/>`;
          return `<circle cx="${cx}" cy="${cy}" r="3.5"/>`;
        })
        .join(""),
    )
    .join("");
  return `<svg aria-hidden="true" viewBox="0 0 144 96" fill="currentColor"><path d="M63 12L72 4L81 12" stroke="#f6cf82" stroke-width="3" fill="none"/>${dots}</svg>`;
}
