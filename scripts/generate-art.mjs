// Generates the brand logo + illustrated product artwork as SVG.
// Run: node scripts/generate-art.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (...p) => path.join(root, "public", ...p);
mkdirSync(pub("images", "products"), { recursive: true });

// ---------- palette ----------
const C = {
  maroon: "#7A1631", maroonDeep: "#4A0D1E", kumkum: "#B3123B", gold: "#C9A227", goldLight: "#E9CF7A",
  marigold: "#F29F05", saffron: "#E8772E", yellow: "#FFC83D", ivory: "#FFF8EC", jasmine: "#FFFDF7",
  leaf: "#2F5D3A", leafLight: "#5E8C4A", pink: "#E8789A", blush: "#F6B8C8", purple: "#8E3B8E", lilac: "#C38AD6",
  red: "#C8102E", rose: "#D7263D", tuber: "#FBF3E4",
};

// seeded random so output is stable
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const f = (n) => Math.round(n * 10) / 10;

// ---------- flower glyphs ----------
const g = {
  bud: (x, y, r, c, rot = 0) =>
    `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 0.55)}" ry="${f(r)}" fill="${c}" stroke="rgba(0,0,0,.12)" stroke-width="1" transform="rotate(${f(rot)} ${f(x)} ${f(y)})"/>`,
  jasmine: (x, y, r) => {
    let s = "";
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 + rnd() * 10) * (Math.PI / 180);
      s += `<ellipse cx="${f(x + Math.cos(a) * r * 0.55)}" cy="${f(y + Math.sin(a) * r * 0.55)}" rx="${f(r * 0.55)}" ry="${f(r * 0.32)}" fill="${C.jasmine}" stroke="#E6DCC8" stroke-width="1" transform="rotate(${f((a * 180) / Math.PI)} ${f(x + Math.cos(a) * r * 0.55)} ${f(y + Math.sin(a) * r * 0.55)})"/>`;
    }
    return s + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.18)}" fill="${C.goldLight}"/>`;
  },
  rose: (x, y, r, c, dark) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/>` +
    `<path d="M${f(x - r * 0.6)} ${f(y + r * 0.1)} a${f(r * 0.6)} ${f(r * 0.6)} 0 1 1 ${f(r * 1.1)} ${f(r * 0.2)}" fill="none" stroke="${dark}" stroke-width="${f(r * 0.16)}" stroke-linecap="round"/>` +
    `<path d="M${f(x - r * 0.25)} ${f(y)} a${f(r * 0.28)} ${f(r * 0.28)} 0 1 1 ${f(r * 0.45)} ${f(r * 0.1)}" fill="none" stroke="${dark}" stroke-width="${f(r * 0.14)}" stroke-linecap="round"/>`,
  marigold: (x, y, r, c1, c2) => {
    let s = "";
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      s += `<circle cx="${f(x + Math.cos(a) * r * 0.72)}" cy="${f(y + Math.sin(a) * r * 0.72)}" r="${f(r * 0.34)}" fill="${c1}"/>`;
    }
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      s += `<circle cx="${f(x + Math.cos(a) * r * 0.36)}" cy="${f(y + Math.sin(a) * r * 0.36)}" r="${f(r * 0.3)}" fill="${c2}"/>`;
    }
    return s + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.22)}" fill="${c1}"/>`;
  },
  petals: (x, y, r, n, c, center, w = 0.28, len = 1) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const deg = (i / n) * 360;
      s += `<ellipse cx="${f(x)}" cy="${f(y - r * 0.55 * len)}" rx="${f(r * w)}" ry="${f(r * 0.5 * len)}" fill="${c}" transform="rotate(${f(deg)} ${f(x)} ${f(y)})"/>`;
    }
    return s + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.3)}" fill="${center}"/>`;
  },
  sunflower: (x, y, r) =>
    g.petals(x, y, r, 18, C.yellow, "#5B3A1A", 0.2) +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.36)}" fill="#5B3A1A"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.22)}" fill="#3E2611"/>`,
  gerbera: (x, y, r, c) => g.petals(x, y, r, 22, c, "#4B3B12", 0.13) + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.16)}" fill="#7A6A1C"/>`,
  lily: (x, y, r, c) => {
    let s = "";
    for (let i = 0; i < 6; i++) {
      const deg = i * 60 + 30;
      s += `<path d="M${f(x)} ${f(y)} Q${f(x - r * 0.38)} ${f(y - r * 0.55)} ${f(x)} ${f(y - r * 1.05)} Q${f(x + r * 0.38)} ${f(y - r * 0.55)} ${f(x)} ${f(y)}Z" fill="${c}" stroke="#fff" stroke-opacity=".5" transform="rotate(${deg} ${f(x)} ${f(y)})"/>`;
      s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x)}" y2="${f(y - r * 0.6)}" stroke="#fff" stroke-opacity=".55" stroke-width="2" transform="rotate(${deg} ${f(x)} ${f(y)})"/>`;
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + Math.cos(a) * r * 0.42)}" y2="${f(y + Math.sin(a) * r * 0.42)}" stroke="${C.leafLight}" stroke-width="1.5"/><circle cx="${f(x + Math.cos(a) * r * 0.42)}" cy="${f(y + Math.sin(a) * r * 0.42)}" r="2.6" fill="${C.saffron}"/>`;
    }
    return s;
  },
  orchid: (x, y, r, c, lip) => {
    let s = "";
    for (const deg of [0, 72, 144, 216, 288])
      s += `<ellipse cx="${f(x)}" cy="${f(y - r * 0.5)}" rx="${f(r * 0.34)}" ry="${f(r * 0.5)}" fill="${c}" transform="rotate(${deg} ${f(x)} ${f(y)})"/>`;
    return s + `<ellipse cx="${f(x)}" cy="${f(y + r * 0.2)}" rx="${f(r * 0.26)}" ry="${f(r * 0.32)}" fill="${lip}"/><circle cx="${f(x)}" cy="${f(y - r * 0.05)}" r="${f(r * 0.12)}" fill="#fff"/>`;
  },
  lotus: (x, y, r, c = C.pink, c2 = C.blush) => {
    let s = "";
    const layer = (deg, len, col) =>
      `<path d="M${f(x)} ${f(y)} Q${f(x - r * 0.42)} ${f(y - len * 0.5)} ${f(x)} ${f(y - len)} Q${f(x + r * 0.42)} ${f(y - len * 0.5)} ${f(x)} ${f(y)}Z" fill="${col}" stroke="${C.kumkum}" stroke-opacity=".35" transform="rotate(${deg} ${f(x)} ${f(y)})"/>`;
    for (const d of [-75, 75, -50, 50]) s += layer(d, r * 0.9, c2);
    for (const d of [-25, 25]) s += layer(d, r * 1.05, c);
    s += layer(0, r * 1.15, c);
    return s + `<ellipse cx="${f(x)}" cy="${f(y + 2)}" rx="${f(r * 0.5)}" ry="${f(r * 0.12)}" fill="${C.leaf}" opacity=".6"/>`;
  },
  leaf: (x, y, r, rot, c = C.leaf) =>
    `<path d="M${f(x)} ${f(y)} Q${f(x + r * 0.5)} ${f(y - r * 0.5)} ${f(x + r)} ${f(y)} Q${f(x + r * 0.5)} ${f(y + r * 0.5)} ${f(x)} ${f(y)}Z" fill="${c}" transform="rotate(${f(rot)} ${f(x)} ${f(y)})"/>`,
};

// ---------- backgrounds ----------
const bg = (id, c1, c2) => `
  <defs>
    <radialGradient id="bg${id}" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
    <pattern id="k${id}" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.6" fill="${C.maroon}" opacity=".12"/><path d="M20 8 L32 20 L20 32 L8 20Z" fill="none" stroke="${C.maroon}" stroke-opacity=".05"/></pattern>
  </defs>
  <rect width="600" height="600" fill="url(#bg${id})"/>
  <rect width="600" height="600" fill="url(#k${id})"/>
  <ellipse cx="300" cy="560" rx="230" ry="22" fill="${C.maroonDeep}" opacity=".08"/>`;

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">${body}</svg>`;

// ---------- compositions ----------
function catenary(x1, x2, top, depth, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = x1 + (x2 - x1) * t;
    const y = top + depth * (1 - Math.pow(2 * t - 1, 2));
    pts.push([x, y]);
  }
  return pts;
}

function tassel(x, y, c = C.gold) {
  let s = `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/><circle cx="${x}" cy="${y}" r="9" fill="${C.kumkum}"/>`;
  for (let i = -6; i <= 6; i++) s += `<line x1="${x}" y1="${y + 12}" x2="${x + i * 3.2}" y2="${y + 78}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
  return s + `<rect x="${x - 14}" y="${y + 18}" width="28" height="8" rx="3" fill="${C.goldLight}"/>`;
}

function garland({ id, strands, bgc = [C.ivory, "#F5E6CC"], tasselColor = C.gold, depth = 330, pendant = true, frame = false }) {
  let s = bg(id, ...bgc);
  if (frame) {
    s += `<rect x="150" y="120" width="300" height="360" rx="10" fill="${C.goldLight}" stroke="${C.gold}" stroke-width="14"/><rect x="178" y="148" width="244" height="304" fill="#F3E3C3"/>`;
    s += `<path d="M300 210 C255 260 255 330 300 380 C345 330 345 260 300 210Z" fill="${C.saffron}" opacity=".55"/><circle cx="300" cy="300" r="24" fill="${C.kumkum}" opacity=".5"/>`;
  }
  strands.forEach((st, si) => {
    const pts = catenary(st.x1 ?? 95, st.x2 ?? 505, st.top ?? 70, st.depth ?? depth, st.n ?? 30);
    s += `<path d="M${pts.map((p) => p.map(f).join(" ")).join(" L")}" fill="none" stroke="${C.leaf}" stroke-width="3" opacity=".5"/>`;
    pts.forEach(([x, y], i) => {
      const kind = st.pattern[i % st.pattern.length];
      const r = st.r ?? 20;
      if (kind === "leaf") s += g.leaf(x - r * 0.6, y, r * 1.6, 90 + (i % 2 ? 30 : -30), C.leafLight);
      else if (kind === "jasmine") s += g.jasmine(x, y, r);
      else if (kind === "bud") for (let k = 0; k < 4; k++) s += g.bud(x + (rnd() - 0.5) * r, y + (rnd() - 0.5) * r, r * 0.45, C.jasmine, rnd() * 180);
      else if (kind === "marigold") s += g.marigold(x, y, r, C.marigold, C.yellow);
      else if (kind === "saffron") s += g.marigold(x, y, r, C.saffron, C.marigold);
      else if (kind === "tulsi") {
        s += g.leaf(x - 12, y, 22, -30 + rnd() * 60) + g.leaf(x - 12, y, 20, 150 + rnd() * 60, C.leafLight);
        for (let k = 0; k < 3; k++) s += `<circle cx="${f(x + (rnd() - 0.5) * 12)}" cy="${f(y + (rnd() - 0.5) * 12)}" r="3.4" fill="#6B3E7A"/>`;
      } else if (kind === "lotus") s += g.lotus(x, y + r * 0.6, r * 1.4);
      else s += g.rose(x, y, r, kind, kind === C.blush ? C.pink : kind === C.pink ? "#B24A6C" : "#7E0A20");
    });
    if (pendant && si === strands.length - 1) {
      const [mx, my] = pts[Math.floor(pts.length / 2)];
      s += tassel(mx, my + 24, tasselColor);
    }
  });
  return svg(s);
}

function bouquet({ id, blooms, wrap = C.kumkum, wrap2 = "#F3D9DE", bgc = [C.ivory, "#F7E3DF"], ribbon = C.gold }) {
  let s = bg(id, ...bgc);
  // stems & leaves behind
  for (let i = 0; i < 7; i++) s += g.leaf(300, 300, 120, -150 + i * 20 + rnd() * 10, i % 2 ? C.leaf : C.leafLight);
  // blooms
  blooms.forEach(([type, x, y, r, c, c2]) => {
    if (type === "rose") s += g.rose(x, y, r, c, c2);
    if (type === "sunflower") s += g.sunflower(x, y, r);
    if (type === "lily") s += g.lily(x, y, r, c);
    if (type === "orchid") s += g.orchid(x, y, r, c, c2);
    if (type === "gerbera") s += g.gerbera(x, y, r, c);
    if (type === "jasmine") s += g.jasmine(x, y, r);
  });
  // paper wrap cone
  s += `<path d="M150 300 L300 545 L450 300 Q300 360 150 300Z" fill="${wrap}"/>`;
  s += `<path d="M190 300 L300 545 L410 300 Q300 345 190 300Z" fill="${wrap2}" opacity=".55"/>`;
  s += `<path d="M150 300 Q300 360 450 300" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`;
  // ribbon bow
  s += `<path d="M300 440 q-60 -30 -70 10 q30 25 70 -10Z M300 440 q60 -30 70 10 q-30 25 -70 -10Z" fill="${ribbon}"/><circle cx="300" cy="440" r="11" fill="${C.goldLight}"/>`;
  s += `<path d="M296 448 l-26 70 M304 448 l26 70" stroke="${ribbon}" stroke-width="7" stroke-linecap="round"/>`;
  return svg(s);
}

const ring = (cx, cy, rad, n, rMin, rMax) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.3;
    const d = rad * Math.sqrt(rnd());
    return [cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.75, rMin + rnd() * (rMax - rMin)];
  });

const art = {};
art["g-wedding-rose"] = garland({
  id: 1,
  strands: [
    { pattern: [C.rose, "jasmine", C.rose, "bud"], r: 22, depth: 320 },
    { pattern: ["bud", C.red, "jasmine", C.red], r: 20, depth: 300, top: 80, x1: 120, x2: 480 },
  ],
});
art["g-wedding-pink"] = garland({
  id: 2,
  bgc: [C.ivory, "#F8E1E7"],
  strands: [
    { pattern: [C.blush, "jasmine", C.pink, "jasmine"], r: 22, depth: 320 },
    { pattern: ["bud", C.blush, "bud", C.pink], r: 19, depth: 295, top: 80, x1: 120, x2: 480 },
  ],
});
art["g-rose-red"] = garland({ id: 3, strands: [{ pattern: [C.red, C.rose, "leaf", C.red, C.rose], r: 24, depth: 330 }], tasselColor: C.gold });
art["g-jasmine"] = garland({ id: 4, bgc: ["#FFFDF6", "#E9F0DE"], strands: [{ pattern: ["jasmine", "bud", "jasmine", "bud", "leaf"], r: 21, depth: 330 }], pendant: false });
art["g-marigold"] = garland({ id: 5, bgc: ["#FFF6E0", "#FBD9A8"], strands: [{ pattern: ["marigold", "saffron", "marigold", "leaf"], r: 25, depth: 330 }], pendant: false });
art["g-tulsi"] = garland({ id: 6, bgc: ["#F7FBEF", "#DDEBCB"], strands: [{ pattern: ["tulsi"], r: 20, depth: 320, n: 34 }], pendant: false });
art["g-lotus"] = garland({
  id: 7,
  bgc: [C.ivory, "#F7E0E8"],
  strands: [{ pattern: ["lotus", "bud", C.blush, "bud", "jasmine"], r: 22, depth: 320, n: 24 }],
});
art["g-photo"] = garland({
  id: 8, frame: true, pendant: false,
  strands: [{ pattern: [C.rose, "jasmine", "jasmine"], r: 15, depth: 300, top: 115, x1: 155, x2: 445, n: 28 }],
});

art["b-red-roses"] = bouquet({
  id: 9, blooms: ring(300, 230, 120, 20, 30, 38).map(([x, y, r]) => ["rose", x, y, r, rnd() > 0.5 ? C.red : C.rose, "#7E0A20"]),
  wrap: "#1F1F1F", wrap2: "#5A5A5A",
});
art["b-sunflower"] = bouquet({
  id: 10, bgc: ["#FFFBEA", "#F6E7B8"], wrap: "#8C6A43", wrap2: "#E7D3A8",
  blooms: [...ring(300, 240, 110, 10, 12, 16).map(([x, y, r]) => ["jasmine", x, y, r]), ["sunflower", 230, 220, 62], ["sunflower", 370, 215, 62], ["sunflower", 300, 150, 66], ["sunflower", 300, 270, 56], ["sunflower", 205, 300, 46], ["sunflower", 395, 300, 46]],
});
art["b-pink-lily"] = bouquet({
  id: 11, bgc: [C.ivory, "#F8DDE6"], wrap: "#F2C4D3", wrap2: "#fff",
  blooms: [...ring(300, 250, 120, 8, 26, 30).map(([x, y, r]) => ["rose", x, y, r, C.blush, C.pink]), ["lily", 235, 210, 82, C.pink], ["lily", 370, 200, 82, C.pink], ["lily", 300, 140, 76, "#F08DAE"], ["lily", 310, 280, 66, "#F08DAE"]],
});
art["b-orchid"] = bouquet({
  id: 12, bgc: ["#FBF6FD", "#E9D8F1"], wrap: "#3B1F4A", wrap2: "#8C6BA0",
  blooms: ring(300, 220, 140, 22, 26, 34).map(([x, y, r]) => ["orchid", x, y, r, rnd() > 0.4 ? C.purple : C.lilac, "#5B1E5B"]),
});
const gerb = [C.saffron, C.pink, C.yellow, "#E33D5B", "#F57F3B", C.lilac];
art["b-mixed"] = bouquet({
  id: 13, bgc: ["#FFF8EC", "#FCE6D2"], wrap: "#F2E2C6", wrap2: "#fff", ribbon: C.kumkum,
  blooms: ring(300, 225, 135, 16, 34, 44).map(([x, y, r], i) => ["gerbera", x, y, r, gerb[i % gerb.length]]),
});

// pooja basket
{
  let s = bg(14, "#FFF6E0", "#F6D9A8");
  const heap = [];
  for (let i = 0; i < 55; i++) {
    const a = rnd() * Math.PI;
    const d = rnd();
    heap.push([300 + Math.cos(a) * 190 * d, 360 - Math.sin(a) * 130 * d, i]);
  }
  heap.sort((a, b) => a[1] - b[1]);
  s += `<ellipse cx="300" cy="380" rx="240" ry="70" fill="#A57A16"/><ellipse cx="300" cy="370" rx="240" ry="70" fill="${C.gold}"/><ellipse cx="300" cy="370" rx="205" ry="55" fill="${C.goldLight}"/>`;
  for (const [x, y, i] of heap) {
    const k = i % 5;
    if (k === 0) s += g.marigold(x, y, 22, C.marigold, C.yellow);
    else if (k === 1) s += g.rose(x, y, 20, C.rose, "#7E0A20");
    else if (k === 2) s += g.jasmine(x, y, 16);
    else if (k === 3) s += g.petals(x, y, 22, 5, C.pink, C.yellow, 0.3);
    else s += g.leaf(x - 10, y, 26, rnd() * 360, C.leafLight);
  }
  s += `<path d="M120 290 q-10 -40 20 -60" stroke="${C.gold}" stroke-width="0" fill="none"/>`;
  art["p-pooja-basket"] = svg(s);
}
// lotus
{
  let s = bg(15, "#F4FBF8", "#CFE7DE");
  s += `<ellipse cx="300" cy="470" rx="250" ry="60" fill="#8CC2B0" opacity=".45"/>`;
  s += `<ellipse cx="160" cy="470" rx="90" ry="26" fill="${C.leaf}"/><ellipse cx="450" cy="480" rx="80" ry="22" fill="${C.leafLight}"/>`;
  for (const [x, y, r] of [[180, 400, 90], [420, 410, 84], [300, 360, 120], [240, 470, 60], [370, 480, 60]]) s += g.lotus(x, y, r);
  art["p-lotus"] = svg(s);
}
// jasmine hair string
function hairString(id, pattern, bgc) {
  let s = bg(id, ...bgc);
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    pts.push([60 + t * 480, 300 + Math.sin(t * Math.PI * 2.2) * 120 * (1 - t * 0.3)]);
  }
  s += `<path d="M${pts.map((p) => p.map(f).join(" ")).join(" L")}" fill="none" stroke="${C.leaf}" stroke-width="3"/>`;
  pts.forEach(([x, y], i) => {
    const kind = pattern[i % pattern.length];
    if (kind === "kan") s += g.petals(x, y, 26, 5, C.saffron, C.marigold, 0.3);
    else {
      s += g.bud(x - 9, y - 9, 14, C.jasmine, -45) + g.bud(x + 9, y + 9, 14, C.jasmine, -45);
      if (i % 3 === 0) s += g.jasmine(x, y, 16);
    }
  });
  return svg(s);
}
art["h-jasmine-string"] = hairString(16, ["j"], ["#FFFDF6", "#EAE2F4"]);
art["h-kanakambaram"] = hairString(17, ["kan", "j"], ["#FFF8EC", "#FBDCC0"]);
// bridal jada (vertical braid)
{
  let s = bg(18, C.ivory, "#F3D7D3");
  s += `<path d="M300 40 C250 160 350 280 300 560" fill="none" stroke="#2A1215" stroke-width="80" stroke-linecap="round"/>`;
  for (let i = 0; i < 18; i++) {
    const y = 60 + i * 28;
    const x = 300 + Math.sin(i * 0.5) * 30;
    s += g.bud(x - 26, y, 14, C.jasmine, 60) + g.bud(x + 26, y, 14, C.jasmine, -60) + g.bud(x, y + 4, 12, C.jasmine, 0);
    if (i % 3 === 1) s += g.rose(x, y, 18, C.rose, "#7E0A20");
  }
  s += `<circle cx="300" cy="90" r="40" fill="${C.gold}"/><circle cx="300" cy="90" r="26" fill="${C.kumkum}"/><circle cx="300" cy="90" r="12" fill="${C.goldLight}"/>`;
  s += tassel(300, 500);
  art["h-bridal-jada"] = svg(s);
}

// ---- Singapore specials ----
// Vanda Miss Joaquim – Singapore’s national flower
art["b-vanda"] = bouquet({
  id: 19, bgc: ["#FBF4FA", "#EBD3E8"], wrap: "#F4EAF2", wrap2: "#fff", ribbon: "#8E3B8E",
  blooms: ring(300, 220, 140, 18, 30, 38).map(([x, y, r]) => ["orchid", x, y, r, rnd() > 0.5 ? "#D58BC5" : "#C473B4", "#7A2E6E"]),
});
// ROM solemnisation posy – white & blush roses
art["b-rom"] = bouquet({
  id: 20, bgc: ["#FFFDF8", "#EFE7DA"], wrap: "#E9E2D3", wrap2: "#fff", ribbon: "#9DB39A",
  blooms: [
    ...ring(300, 230, 125, 18, 28, 36).map(([x, y, r]) => ["rose", x, y, r, rnd() > 0.45 ? "#FFF8F0" : C.blush, rnd() > 0.45 ? "#E3D5C3" : C.pink]),
    ...ring(300, 230, 140, 10, 12, 15).map(([x, y, r]) => ["jasmine", x, y, r]),
  ],
});
// Thaipusam kavadi garland – saffron marigold, rose & jasmine
art["g-thaipusam"] = garland({
  id: 21, bgc: ["#FFF4E2", "#F8CFA0"], tasselColor: C.gold,
  strands: [
    { pattern: ["saffron", C.rose, "marigold", "jasmine"], r: 23, depth: 320 },
    { pattern: ["bud", "marigold", "bud", "saffron"], r: 18, depth: 290, top: 82, x1: 125, x2: 475 },
  ],
});
// Deepavali doorway thoranam – marigold strands & mango leaves on a door frame
{
  let s = bg(22, "#FFF6E0", "#F9D9A6");
  s += `<rect x="70" y="60" width="460" height="500" rx="8" fill="#8C4A2F"/><rect x="100" y="90" width="400" height="470" fill="#5C2E1C"/>`;
  s += `<rect x="130" y="120" width="160" height="440" rx="4" fill="#7A3F27"/><rect x="310" y="120" width="160" height="440" rx="4" fill="#7A3F27"/>`;
  s += `<circle cx="280" cy="350" r="8" fill="${C.gold}"/><circle cx="320" cy="350" r="8" fill="${C.gold}"/>`;
  s += `<path d="M70 80 H530" stroke="${C.leaf}" stroke-width="4"/>`;
  for (let i = 0; i < 15; i++) {
    const x = 85 + i * 30.7;
    if (i % 2) s += g.leaf(x, 82, 70, 90, i % 4 === 1 ? C.leaf : C.leafLight);
    else {
      const len = i === 7 ? 9 : i % 4 === 0 ? 6 : 5;
      for (let k = 0; k < len; k++) s += g.marigold(x, 100 + k * 26, 13, k % 2 ? C.yellow : C.marigold, k % 2 ? C.marigold : C.saffron);
    }
  }
  // kolam at the threshold
  s += `<ellipse cx="300" cy="560" rx="200" ry="22" fill="#fff" opacity=".9"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${140 + i * 40}" cy="560" r="5" fill="${i % 2 ? C.kumkum : C.marigold}"/>`;
  art["t-thoranam"] = svg(s);
}

for (const [name, content] of Object.entries(art)) writeFileSync(pub("images", "products", `${name}.svg`), content);

// ---------- LOGO ----------
// Emblem: a hand-strung malai ring with a hanging tassel, holding a lotus.
function emblem({ size = 120, onDark = false } = {}) {
  const cx = 60, cy = 54, R = 40;
  let s = "";
  s += `<circle cx="${cx}" cy="${cy}" r="${R + 11}" fill="${onDark ? "rgba(255,255,255,.06)" : C.ivory}"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.leaf}" stroke-width="2"/>`;
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const deg = (a * 180) / Math.PI + 90;
    if (i % 2 === 0)
      s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5.2" ry="7.4" fill="${C.marigold}" transform="rotate(${f(deg)} ${f(x)} ${f(y)})"/><circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="${C.saffron}"/>`;
    else
      s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.4" ry="6.4" fill="${C.jasmine}" stroke="${C.maroon}" stroke-width=".8" transform="rotate(${f(deg)} ${f(x)} ${f(y)})"/>`;
  }
  // tassel / pendant at the bottom of the malai
  s += `<circle cx="${cx}" cy="${cy + R + 4}" r="5" fill="${C.gold}"/>`;
  for (let i = -3; i <= 3; i++) s += `<line x1="${cx}" y1="${cy + R + 7}" x2="${cx + i * 2.2}" y2="${cy + R + 22}" stroke="${C.gold}" stroke-width="1.4" stroke-linecap="round"/>`;
  // lotus in the centre
  const P = (deg, len, col) =>
    `<path d="M${cx} ${cy + 14} Q${cx - 9} ${cy + 14 - len * 0.55} ${cx} ${cy + 14 - len} Q${cx + 9} ${cy + 14 - len * 0.55} ${cx} ${cy + 14}Z" fill="${col}" transform="rotate(${deg} ${cx} ${cy + 14})"/>`;
  s += P(-68, 22, C.blush) + P(68, 22, C.blush) + P(-36, 27, C.pink) + P(36, 27, C.pink) + P(0, 32, C.kumkum);
  s += `<path d="M${cx - 18} ${cy + 16} Q${cx} ${cy + 24} ${cx + 18} ${cy + 16}" fill="none" stroke="${C.gold}" stroke-width="2.2" stroke-linecap="round"/>`;
  s += `<circle cx="${cx}" cy="${cy - 24}" r="2.2" fill="${C.gold}"/>`;
  return s;
}

const fontDisplay = `'Cormorant Garamond','Playfair Display',Georgia,serif`;
const fontSans = `'Outfit','Poppins','Segoe UI',Arial,sans-serif`;

writeFileSync(pub("logo-mark.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">${emblem()}</svg>`);

const lockup = (dark) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 120" width="460" height="120">
  <g>${emblem({ onDark: dark })}</g>
  <text x="128" y="44" font-family="${fontSans}" font-size="13" letter-spacing="5.2" fill="${dark ? C.goldLight : C.gold}" font-weight="600">SRI MANIKANDAN</text>
  <text x="126" y="88" font-family="${fontDisplay}" font-size="46" font-weight="700" fill="${dark ? C.ivory : C.maroon}">Petals <tspan font-style="italic" fill="${dark ? C.marigold : C.kumkum}">World</tspan></text>
  <path d="M128 102 h70" stroke="${C.marigold}" stroke-width="2.5" stroke-linecap="round"/><circle cx="206" cy="102" r="2.5" fill="${C.kumkum}"/><path d="M214 102 h70" stroke="${C.marigold}" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;
writeFileSync(pub("logo.svg"), lockup(false));
writeFileSync(pub("logo-dark.svg"), lockup(true));

// favicon / app icon (square, maroon tile)
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="512" height="512"><rect width="120" height="120" rx="26" fill="${C.maroon}"/><g transform="translate(0 3)">${emblem({ onDark: true })}</g></svg>`;
writeFileSync(path.join(root, "src", "app", "icon.svg"), icon);

console.log(`Generated ${Object.keys(art).length} product illustrations + logo files.`);
