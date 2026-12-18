// Each formation is drawn once. Movement only transforms its container.
export function troops(key: number, enemy = false, layout = "Line") {
  const id = `unit-${key}`;
  const column = layout === "Column";
  const loose = layout === "Loose order";
  const files = column ? 6 : 16;
  const spacing = loose ? 16 : 12;
  const depth = loose ? 13 : column ? 7 : 9;
  const width = files * spacing + 12;
  const height = 43 + (96 / files - 1) * depth;
  const soldiers = Array.from({ length: 96 }, (_, i) => {
    const row = Math.floor(i / files);
    const x = 10 + (i % files) * spacing + (row % 2) * (loose ? 8 : 3);
    const y = 35 + row * depth;
    return `<use href="#${id}" x="${x}" y="${y}" />`;
  }).join("");
  return `<svg class="ranks" viewBox="0 0 ${width} ${height}" aria-hidden="true">
 <defs>
 <linearGradient id="${id}-steel" x2=".9" y2=".3">
 <stop stop-color="#241e1b"/><stop offset=".45" stop-color="#746d5d"/><stop offset=".68" stop-color="#ffedbe"/><stop offset=".9" stop-color="#7d7061"/>
 </linearGradient>
 <g id="${id}">
 <path d="M-4 0l-12 6 10 1 11-7Z" fill="#211509" opacity=".57"/>
 <path d="M-3 0v-8h6v8" fill="none" stroke="#241912" stroke-width="3"/>
 <path d="M-5-5v-9l5-3 5 3v9Z" fill="url(#${id}-steel)" stroke="#211915"/>
 <path d="M5-2L7-29" stroke="#42291a" stroke-width="1.6"/>
 <path d="M6-25l1-7 1 7" fill="#fff4ca"/>
 <path d="M-5-14h8v8l-4 3-4-3Z" fill="${enemy ? "#8e3822" : "#145457"}" stroke="#d3ab6e"/>
 <path d="M-1-12v6M-3-10h4" stroke="#fce9b9"/>
 <circle cy="-17" r="4" fill="url(#${id}-steel)" stroke="#291c17"/>
 <path d="M-3-16h6" stroke="#1c1a16" stroke-width="1.7"/>
 </g>
 </defs>${soldiers}</svg>`;
}
export const standard = `<svg class="standard" viewBox="0 0 64 78" aria-hidden="true">
<path d="M9 76V2" stroke="#39220f" stroke-width="4"/>
<path d="M10 71V2" stroke="#ffdb8c" stroke-width="2"/>
<path d="M10 7Q22 2 35 8T61 8L51 25L61 42Q48 47 35 42T10 41Z" fill="#114348" stroke="#e7bc71" stroke-width="1.6"/>
<path d="M20 34Q24 16 34 23Q27 11 39 14L47 17L36 17Q34 18 38 23Q43 31 31 32L28 39L28 32Z" fill="#fff0cf"/>
<circle cx="9" cy="4" r="3.5" fill="#ffe09c"/></svg>`;
