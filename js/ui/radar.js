export function buildRadarSvg(e, t, g, b) {
  const cx = 130, cy = 120, r = 80;
  const axes = [
    { label: `精力 ${e}`, val: e, dx: 0, dy: -1, lx: cx, ly: cy - r - 14, anchor: "middle" },
    { label: `信任 ${t}`, val: t, dx: 1, dy: 0, lx: cx + r + 10, ly: cy + 4, anchor: "start" },
    { label: `成長 ${g}`, val: g, dx: 0, dy: 1, lx: cx, ly: cy + r + 20, anchor: "middle" },
    { label: `界線 ${b}`, val: b, dx: -1, dy: 0, lx: cx - r - 10, ly: cy + 4, anchor: "end" }
  ];
  const rings = [0.33, 0.66, 1.0].map(scale => {
    const pts = axes.map(a => `${cx + a.dx * r * scale},${cy + a.dy * r * scale}`).join(" ");
    return `<polygon points="${pts}" fill="none" stroke="#D9D1C3" stroke-width="1" />`;
  }).join("");
  const spokes = axes.map(a =>
    `<line x1="${cx}" y1="${cy}" x2="${cx + a.dx * r}" y2="${cy + a.dy * r}" stroke="#D9D1C3" stroke-width="1" />`
  ).join("");
  const dataPts = axes.map(a => {
    const ratio = Math.max(0.08, a.val / 100);
    return `${cx + a.dx * r * ratio},${cy + a.dy * r * ratio}`;
  }).join(" ");
  const dots = axes.map(a => {
    const ratio = Math.max(0.08, a.val / 100);
    return `<circle cx="${cx + a.dx * r * ratio}" cy="${cy + a.dy * r * ratio}" r="4.5" fill="#2F4154" />`;
  }).join("");
  const labels = axes.map(a =>
    `<text x="${a.lx}" y="${a.ly}" text-anchor="${a.anchor}" font-size="11.5" font-weight="700" fill="#2F4154">${a.label}</text>`
  ).join("");

  return `
    <svg width="260" height="240" viewBox="0 0 260 240" role="img" aria-label="四維能力雷達圖">
      ${rings}${spokes}
      <polygon points="${dataPts}" fill="rgba(188, 217, 200, 0.58)" stroke="#3E6B58" stroke-width="2.5" />
      ${dots}${labels}
    </svg>
  `;
}
