// v8.6 結局全畫面截圖分享卡產生器（內建 100% 離線可掃描 QR Code＋官方網址）
export const SHARE_URL = "https://patra12399.github.io/kindness-overload/";

// OpenCV 驗證通過之 ISO/IEC 18004 Version 4-M QR 矩陣（33x33）
const QR_MATRIX = ["111111100010101100010001101111111", "100000101110110111011101101000001", "101110100100100100001000101011101", "101110100111010001000011001011101", "101110101011110000000011001011101", "100000100111000001100101101000001", "111111101010101010101010101111111", "000000000000111011001110100000000", "101010100101010111011111100010010", "000011011001100000001110111100011", "111100101110010001000000110100111", "100010000100000010001100001010010", "011101101011000100000110111001011", "000001000000110100010100101000101", "001010101011000000100110110110011", "000111011110010101010101101010010", "011001111100011011001111011000000", "111011010101011011101010101100011", "001110101110101000101100111000111", "101111001111010101101111111110011", "011101101010100110111010111001010", "001111011111110111111100111100011", "101101101101111110011110101101111", "010001011000000011101110010100001", "100011111010010111011110111111010", "000000001001000010000010100011011", "111111100111110011000101101010111", "100000100101100010010000100010000", "101110101010001100010000111111000", "101110100011001101010000000011011", "101110101000111001100010100011001", "100000100001101101010110100010010", "111111101110101011100111111011011"];

function wrapLines(ctx, text, maxWidth, maxLines = 4) {
  const chars = Array.from(String(text || ""));
  const lines = [];
  let line = "";
  for (const ch of chars) {
    if (ch === "\n") {
      lines.push(line);
      line = "";
      continue;
    }
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
      if (lines.length >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) {
    if (lines.length >= maxLines) {
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
    } else {
      lines.push(line);
    }
  }
  return lines.slice(0, maxLines);
}

function drawQrCode(ctx, x, y, size) {
  const N = QR_MATRIX.length;
  const quiet = 3;
  const total = N + quiet * 2;
  const cell = size / total;
  ctx.save();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, 12);
  ctx.fill();
  ctx.strokeStyle = "#2F4154";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = "#1E293B";
  for (let r = 0; r < N; r++) {
    const row = QR_MATRIX[r];
    for (let c = 0; c < N; c++) {
      if (row[c] === "1") {
        ctx.fillRect(
          x + (c + quiet) * cell,
          y + (r + quiet) * cell,
          Math.ceil(cell),
          Math.ceil(cell)
        );
      }
    }
  }
  ctx.restore();
}

function drawCanvasRadar(ctx, cx, cy, R, stats) {
  ctx.save();
  const axes = [
    { label: `⚡ 精力 ${stats.energy}`, val: stats.energy, ang: -Math.PI / 2 },
    { label: `🤝 信任 ${stats.trust}`, val: stats.trust, ang: 0 },
    { label: `🌱 成長 ${stats.growth}`, val: stats.growth, ang: Math.PI / 2 },
    { label: `🛡️ 界線 ${stats.boundary}`, val: stats.boundary, ang: Math.PI }
  ];

  // Rings
  for (const frac of [0.33, 0.66, 1.0]) {
    ctx.beginPath();
    axes.forEach((a, i) => {
      const px = cx + Math.cos(a.ang) * R * frac;
      const py = cy + Math.sin(a.ang) * R * frac;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.strokeStyle = "rgba(47,65,84,0.18)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Crosshair
  axes.forEach(a => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a.ang) * R, cy + Math.sin(a.ang) * R);
    ctx.strokeStyle = "rgba(47,65,84,0.22)";
    ctx.stroke();
  });

  // Data polygon
  ctx.beginPath();
  axes.forEach((a, i) => {
    const frac = Math.max(0.08, Math.min(1, a.val / 100));
    const px = cx + Math.cos(a.ang) * R * frac;
    const py = cy + Math.sin(a.ang) * R * frac;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(92, 138, 109, 0.28)";
  ctx.fill();
  ctx.strokeStyle = "#3D6B52";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Points & labels
  ctx.font = "bold 20px 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif";
  ctx.fillStyle = "#2F4154";
  axes.forEach(a => {
    const frac = Math.max(0.08, Math.min(1, a.val / 100));
    const px = cx + Math.cos(a.ang) * R * frac;
    const py = cy + Math.sin(a.ang) * R * frac;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#2F4154";
    ctx.fill();

    const lx = cx + Math.cos(a.ang) * (R + 34);
    const ly = cy + Math.sin(a.ang) * (R + 28);
    ctx.textAlign = Math.abs(Math.cos(a.ang)) < 0.1 ? "center" : (Math.cos(a.ang) > 0 ? "left" : "right");
    ctx.textBaseline = "middle";
    ctx.fillText(a.label, lx, ly);
  });
  ctx.restore();
}

export function generateResultShareCardDataUrl(state, endingCanvasEl) {
  const W = 900;
  const H = 1480;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const fontFam = "'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif";

  // 1. Warm paper background + doodle outer card
  ctx.fillStyle = "#F5EFE4";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#2F4154";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(34, 34, W - 68, H - 68, 30);
  ctx.fill();
  ctx.stroke();

  const end = state.ending;
  const isDlc1 = state.gameMode === "dlc1" && state.dlc1Sync;

  // 2. Top Brand Header
  ctx.fillStyle = "#2F4154";
  ctx.font = `900 28px ${fontFam}`;
  ctx.textAlign = "center";
  ctx.fillText("《善意過量：你是不是團隊裡的濫好人？》", W / 2, 92);

  let y = 122;
  if (isDlc1) {
    const s = state.dlc1Sync;
    ctx.fillStyle = s.tier === "D" ? "#9D174D" : (s.tier === "S" ? "#B45309" : "#2F4154");
    ctx.beginPath();
    ctx.roundRect(110, y - 8, W - 220, 48, 24);
    ctx.fill();
    ctx.fillStyle = "#FFFDF7";
    ctx.font = `900 22px ${fontFam}`;
    ctx.fillText(`🎭 角色扮演「${state.selectedRole.title}」｜同步率 ${s.pct}%（${s.tier} 級）`, W / 2, y + 23);
    y += 60;
  } else {
    ctx.fillStyle = "#64748B";
    ctx.font = `800 21px ${fontFam}`;
    ctx.fillText("🎮 7 天校園生存心理測驗・我的專屬結局", W / 2, y + 14);
    y += 42;
  }

  // 3. Ending Stick-Figure Animation Snapshot
  const stageW = 760;
  const stageH = 354;
  const stageX = (W - stageW) / 2;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(stageX, y, stageW, stageH, 20);
  ctx.clip();
  if (endingCanvasEl && endingCanvasEl.width > 0) {
    ctx.drawImage(endingCanvasEl, stageX, y, stageW, stageH);
  } else {
    ctx.fillStyle = "#F7F1E5";
    ctx.fillRect(stageX, y, stageW, stageH);
  }
  ctx.restore();
  ctx.strokeStyle = "#2F4154";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(stageX, y, stageW, stageH, 20);
  ctx.stroke();
  y += stageH + 26;

  // 4. Ending Badge + Title + Subtitle
  ctx.fillStyle = "#2F4154";
  ctx.beginPath();
  ctx.roundRect(W / 2 - 150, y, 300, 40, 20);
  ctx.fill();
  ctx.fillStyle = "#FAF6EE";
  ctx.font = `800 20px ${fontFam}`;
  ctx.fillText(`${end.emoji} ${end.badge}`, W / 2, y + 27);
  y += 56;

  ctx.fillStyle = "#1E293B";
  ctx.font = `900 46px ${fontFam}`;
  ctx.fillText(end.title, W / 2, y + 36);
  y += 58;

  ctx.fillStyle = "#475569";
  ctx.font = `700 23px ${fontFam}`;
  const subLines = wrapLines(ctx, end.subtitle, 760, 2);
  subLines.forEach((ln, idx) => ctx.fillText(ln, W / 2, y + 22 + idx * 32));
  y += subLines.length * 32 + 22;

  // 5. 專屬評價 Callout Box
  if (end.humorQuote) {
    const isPraise = end.quoteTone === "praise";
    const boxX = 70;
    const boxW = W - 140;
    ctx.font = `800 24px ${fontFam}`;
    const qLines = wrapLines(ctx, `「${end.humorQuote}」`, boxW - 56, 3);
    const boxH = 54 + qLines.length * 36 + 18;

    ctx.fillStyle = isPraise ? "#ECFDF5" : "#FFF1F2";
    ctx.strokeStyle = isPraise ? "#059669" : "#C2410C";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(boxX, y, boxW, boxH, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isPraise ? "#059669" : "#C2410C";
    ctx.beginPath();
    ctx.roundRect(boxX + 22, y + 14, 152, 32, 16);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `900 18px ${fontFam}`;
    ctx.textAlign = "center";
    ctx.fillText(isPraise ? "🌟 專屬評價" : "🔥 專屬評價", boxX + 98, y + 36);

    ctx.fillStyle = "#1E293B";
    ctx.font = `800 24px ${fontFam}`;
    ctx.textAlign = "left";
    qLines.forEach((ln, idx) => ctx.fillText(ln, boxX + 26, y + 76 + idx * 36));
    y += boxH + 18;
  }

  // 6. Native 4-Axis Radar Chart
  const radarY = Math.min(y + 126, 1110);
  drawCanvasRadar(ctx, W / 2, radarY, 96, {
    energy: state.energy,
    trust: state.trust,
    growth: state.growth,
    boundary: state.boundary
  });

  // 7. Bottom Share Footer with Scannable QR Code + URL
  const footY = H - 238;
  ctx.fillStyle = "#F8FAFC";
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(64, footY, W - 128, 174, 20);
  ctx.fill();
  ctx.stroke();

  drawQrCode(ctx, 88, footY + 15, 144);

  ctx.textAlign = "left";
  ctx.fillStyle = "#1E293B";
  ctx.font = `900 26px ${fontFam}`;
  ctx.fillText("📱 掃描 QR Code 測測看你是哪種隊友！", 258, footY + 58);

  ctx.fillStyle = "#475569";
  ctx.font = `700 20px ${fontFam}`;
  ctx.fillText("7 天大學校園互動劇場・12 種結局＋隱藏彩蛋", 258, footY + 96);

  ctx.fillStyle = "#0369A1";
  ctx.font = `800 19px monospace`;
  ctx.fillText(SHARE_URL, 258, footY + 136);

  return canvas.toDataURL("image/png");
}
