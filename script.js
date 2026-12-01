const hyundaiRegions = [
  ["North America", 325098, 3.2],
  ["Central & South America", 78738, -4.7],
  ["India", 150039, 9.5],
  ["Europe", 122345, -18.3],
  ["Asia Pacific", 39074, -13.5],
  ["Middle East & Africa", 56495, -30.1],
  ["Korea", 133515, -26.7],
  ["China", 14674, -50.2],
  ["Others", 11233, -17.8]
];

const toyotaRegions = [
  ["Japan", 1516, 104.3],
  ["North America", 2318, 113.5],
  ["Europe", 881, 101.8],
  ["Asia", 1325, 96.1],
  ["Other Regions", 1262, 100.2]
];

const CAD_PER_KRW = 0.001076;
const CAD_PER_JPY = 0.00894;

function renderBars(containerId, rows, options = {}) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const max = options.max || Math.max(...rows.map(r => Math.abs(r[1])));
  el.innerHTML = rows.map(([label, value]) => {
    const pct = Math.abs(value) / max * 100;
    const display = options.format ? options.format(value) : value.toLocaleString();
    return `<div class="bar-row">
      <span>${label}</span>
      <div class="bar-track"><span class="bar-fill" style="--w:${pct}%;--bar:${options.color || "var(--ink)"}"></span></div>
      <span class="bar-value">${display}</span>
    </div>`;
  }).join("");
}

function renderSignedBars(containerId, rows, options = {}) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const max = options.max || Math.max(...rows.map(r => Math.abs(r[1])));
  el.innerHTML = rows.map(([label, value]) => {
    const pct = Math.abs(value) / max * 50;
    const display = options.format ? options.format(value) : value.toLocaleString();
    return `<div class="bar-row signed-row">
      <span>${label}</span>
      <div class="signed-track"><span class="bar-fill ${value >= 0 ? "positive" : "negative"}" style="--w:${pct}%"></span></div>
      <span class="bar-value ${value < 0 ? "negative" : "positive"}">${display}</span>
    </div>`;
  }).join("");
}

renderBars("hyundai-region-chart", hyundaiRegions.map(r => [r[0], r[1]]), {
  format: v => `${(v / 1000).toFixed(1)}K`,
  color: "var(--hyundai)"
});
renderBars("toyota-region-chart", toyotaRegions.map(r => [r[0], r[1]]), {
  format: v => `${v.toLocaleString()}K`,
  color: "var(--toyota)"
});
renderSignedBars("hyundai-yoy-chart", hyundaiRegions.map(r => [r[0], r[2]]), {
  max: 50,
  format: v => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`
});
renderSignedBars("toyota-yoy-chart", toyotaRegions.map(r => [r[0], r[2] - 100]), {
  max: 15,
  format: (v) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`
});

const regionalTable = document.getElementById("regional-table");
if (regionalTable) {
  const toyotaMap = new Map(toyotaRegions.map(r => [r[0], r]));
  const order = ["North America", "Europe", "Asia", "Japan", "Central & South America", "India", "Korea", "China"];
  regionalTable.innerHTML = order.map(region => {
    const h = hyundaiRegions.find(r => r[0] === region);
    const t = toyotaMap.get(region);
    return `<tr>
      <td>${region}</td>
      <td>${h ? h[1].toLocaleString() : "—"}</td>
      <td>${h ? `${h[2] > 0 ? "+" : ""}${h[2]}%` : "—"}</td>
      <td>${t ? `${t[1]}K` : "—"}</td>
      <td>${t ? `${((t[2] - 100) > 0 ? "+" : "") + (t[2] - 100).toFixed(1)}%` : "—"}</td>
    </tr>`;
  }).join("");
}

function renderLegend(containerId, items) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = items.map(item => `<div class="legend-item"><i style="background:${item.color}"></i><span>${item.label}</span><b>${item.value}</b></div>`).join("");
}
renderLegend("hyundai-segment-legend", [
  {label:"SUV", value:"62.0%", color:"var(--hyundai)"},
  {label:"Passenger", value:"33.2%", color:"#b1bfd0"},
  {label:"Commercial", value:"4.8%", color:"var(--amber)"}
]);
renderLegend("hyundai-power-legend", [
  {label:"HEV", value:"18.2%", color:"var(--green)"},
  {label:"EV", value:"7.5%", color:"var(--blue)"},
  {label:"PHEV", value:"0.8%", color:"var(--amber)"},
  {label:"FCEV", value:"0.2%", color:"#806c58"},
  {label:"ICE", value:"73.3%", color:"#dedbd3"}
]);
renderLegend("toyota-power-legend", [
  {label:"HEV", value:"3.439M", color:"var(--toyota)"},
  {label:"PHEV", value:"138K", color:"#dca09a"},
  {label:"BEV", value:"164K", color:"var(--blue)"},
  {label:"FCEV", value:"1K", color:"#777"}
]);

renderBars("toyota-xev-growth", [
  ["HEV", 104.9], ["PHEV", 119.9], ["BEV", 149.8], ["FCEV", 87]
], {max:150, format:v => `${v.toFixed(1)}%`, color:"var(--toyota)"});

const genesisRows = [
  ["Q3 2025",37,16,53],
  ["Q4 2025",39,19,58],
  ["Q1 2026",34,16,50],
  ["Q2 2026",34,15,49],
  ["Q3 2026",27,13,40]
];
const genesisTable = document.getElementById("genesis-table");
if (genesisTable) {
  genesisTable.innerHTML = genesisRows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
}

renderSignedBars("toyota-region-income", [
  ["Japan",1802.3],["North America",-5.6],["Europe",317.7],["Asia",645.4],["Other",243]
], {
  max:1802.3,
  format:v => `${v < 0 ? "−" : ""}CAD $${(Math.abs(v) * CAD_PER_JPY).toFixed(2)}B`,
  color:"var(--toyota)"
});

renderBars("kia-revenue-chart", [
  ["America (KUS)",22435827],
  ["Europe",14545458],
  ["Korea",15906311],
  ["Other Regions",5019771],
  ["America (Other)",4631569]
], {
  format:v => `CAD $${(v / 1000000 * CAD_PER_KRW * 1000).toFixed(2)}B`,
  color:"var(--kia)"
});

renderBars("forecast-region-chart", [
  ["North America",2960],["Japan",2080],["Asia",1820],["Other",1670],["Europe",1230]
], {format:v => `${v.toLocaleString()}K`, color:"var(--toyota)"});

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#main-nav");
navToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  navToggle?.setAttribute("aria-expanded", "false");
}));
