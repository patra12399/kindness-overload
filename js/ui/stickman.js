// v8.0 HTML5 Canvas 60FPS 多元火柴人劇場引擎
// 10 種校園背景 × 24 種情境動態道具 × 20 種問答後爆笑演出，確保 120 題皆有獨特視覺與笑果！
let activeCleanup = null;
let activeGalleryCleanup = null;

export function stopActiveStickman() {
  if (activeCleanup) {
    try { activeCleanup(); } catch (e) {}
    activeCleanup = null;
  }
}

export function stopGalleryStickman() {
  if (activeGalleryCleanup) {
    try { activeGalleryCleanup(); } catch (e) {}
    activeGalleryCleanup = null;
  }
}

const NPC_STYLES = {
  azhe:     { color: "#3B6B8C", acc: "headset",  label: "阿哲" },
  xiaoyu:   { color: "#4D8B68", acc: "sprout",   label: "小宇" },
  chenghan: { color: "#5856A8", acc: "glasses",  label: "承翰" },
  yijun:    { color: "#C46243", acc: "ponytail", label: "怡君" },
  xiaohan:  { color: "#B85C7A", acc: "ribbon",   label: "筱涵" },
  jiahao:   { color: "#9E6B30", acc: "cap",      label: "家豪" }
};

function hashStr(str) {
  let h = 2166136261;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const BACKGROUNDS = [
  "dorm", "classroom", "cafe", "library", "rainy_street",
  "club_room", "night_market", "convenience", "scooter_lot", "stage"
];

const PROP_PACKS = [
  { id: "bills",    icons: ["💸", "🪙", "🧾"], motion: "rain" },
  { id: "bento",    icons: ["🍱", "🥢", "🌧️"], motion: "bounce" },
  { id: "laptop",   icons: ["💻", "🐞", "⚡"], motion: "shake" },
  { id: "slides",   icons: ["📊", "📑", "⏰"], motion: "orbit" },
  { id: "phone99",  icons: ["📱", "💬", "💢"], motion: "shake" },
  { id: "boba",     icons: ["🧋", "✨", "🧊"], motion: "float" },
  { id: "scooter",  icons: ["🛵", "⛑️", "💨"], motion: "zoom" },
  { id: "poster",   icons: ["🎨", "📢", "✂️"], motion: "bounce" },
  { id: "nightcry", icons: ["🌙", "💧", "📱"], motion: "rain" },
  { id: "siren",    icons: ["🚨", "🔥", "❗"], motion: "flash" },
  { id: "coffee",   icons: ["☕", "📚", "😵"], motion: "float" },
  { id: "exam",     icons: ["📝", "💯", "⏳"], motion: "bounce" },
  { id: "gift",     icons: ["🛍️", "💳", "❓"], motion: "float" },
  { id: "mic",      icons: ["🎤", "🎵", "🔦"], motion: "orbit" },
  { id: "umbrella", icons: ["☂️", "🌧️", "💦"], motion: "rain" },
  { id: "game",     icons: ["🎮", "🏆", "💢"], motion: "shake" },
  { id: "food",     icons: ["🍗", "🥤", "🔥"], motion: "float" },
  { id: "suit",     icons: ["🧥", "👔", "✨"], motion: "bounce" },
  { id: "camera",   icons: ["📸", "🎬", "⭐"], motion: "orbit" },
  { id: "package",  icons: ["📦", "🚚", "💦"], motion: "bounce" },
  { id: "key",      icons: ["🔑", "🚪", "😱"], motion: "shake" },
  { id: "heart",    icons: ["💌", "💭", "🫣"], motion: "float" },
  { id: "clock",    icons: ["⏰", "🏃", "💨"], motion: "zoom" },
  { id: "group",    icons: ["👥", "📢", "😅"], motion: "bounce" }
];

// Deterministic per-scene visual fingerprint (guarantees all 120 scenes get distinct combo!)
export function resolveSceneVisuals(config) {
  const h = hashStr(config.sceneId || config.title || "default");
  const text = `${config.title || ""} ${config.sceneTag || ""} ${config.category || ""}`;

  let bg = BACKGROUNDS[h % BACKGROUNDS.length];
  if (/宿舍|室友|半夜|房間|宵夜/.test(text)) bg = (h % 2 === 0) ? "dorm" : "night_market";
  else if (/教室|早八|課|考|點名|教授/.test(text)) bg = "classroom";
  else if (/圖書館|筆記|程式|簡報|報告/.test(text)) bg = (h % 2 === 0) ? "library" : "cafe";
  else if (/下雨|淋雨|傘|外送|便當/.test(text)) bg = "rainy_street";
  else if (/社團|迎新|成發|活動|海報|場地/.test(text)) bg = (h % 2 === 0) ? "club_room" : "stage";
  else if (/機車|載|安全帽|騎車/.test(text)) bg = "scooter_lot";
  else if (/超商|買|團購|代墊|錢/.test(text)) bg = (h % 2 === 0) ? "convenience" : "cafe";
  else if (/夜市|鹹酥雞|宵夜|慶功/.test(text)) bg = "night_market";

  let propIdx = (h >>> 4) % PROP_PACKS.length;
  if (/錢|代墊|團購|借錢|帳單/.test(text)) propIdx = 0;
  else if (/便當|外送|晚餐/.test(text)) propIdx = 1;
  else if (/程式|電腦|筆電|軟體/.test(text)) propIdx = 2;
  else if (/簡報|報告|PPT|上台/.test(text)) propIdx = 3;
  else if (/訊息|群組|已讀|通話|來電/.test(text)) propIdx = 4;
  else if (/珍奶|飲料|咖啡/.test(text)) propIdx = 5;
  else if (/機車|安全帽|載/.test(text)) propIdx = 6;
  else if (/海報|社團|宣傳/.test(text)) propIdx = 7;
  else if (/哭|焦慮|分手|難過|深夜/.test(text)) propIdx = 8;
  else if (config.isExtreme) propIdx = 9;
  else if (/西裝|外套|衣服/.test(text)) propIdx = 17;
  else if (/排位|遊戲|打電動/.test(text)) propIdx = 15;
  else if (/限動|曖昧|心儀/.test(text)) propIdx = 21;

  const npcIdlePoses = ["plead", "panic", "wave", "pace", "point", "shiver"];
  const playerIdlePoses = ["idle", "think", "sweat_stand", "look_watch", "sip"];

  return {
    bg,
    prop: PROP_PACKS[propIdx],
    tintHue: (h % 5),
    npcIdle: config.isExtreme ? "panic" : npcIdlePoses[(h >>> 8) % npcIdlePoses.length],
    playerIdle: playerIdlePoses[(h >>> 11) % playerIdlePoses.length],
    gagSeed: (h >>> 14) % 97,
    weather: (bg === "rainy_street") ? "rain" : (bg === "stage" ? "confetti" : (bg === "night_market" ? "lanterns" : "none"))
  };
}

function drawSketchLine(ctx, x1, y1, x2, y2, width = 3.2, color = "#2F4154") {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + (x2 - x1) * 0.018, x2, y2);
  ctx.stroke();
  ctx.restore();
}

// ==================== 10 DISTINCT HAND-DRAWN CAMPUS BACKGROUNDS ====================
function drawCampusBackground(ctx, bg, t, W, H) {
  const palettes = {
    dorm:         { sky: "#F7F1E5", floor: "#E7DCC8" },
    classroom:    { sky: "#F4F7F2", floor: "#E5E0D5" },
    cafe:         { sky: "#FBF3E8", floor: "#EADBC8" },
    library:      { sky: "#F3F1EA", floor: "#E2DACB" },
    rainy_street: { sky: "#E9F0F5", floor: "#CFDCE4" },
    club_room:    { sky: "#FDF6EC", floor: "#EAE0CE" },
    night_market: { sky: "#2C3A4B", floor: "#3F4F63" },
    convenience:  { sky: "#F1F8F6", floor: "#DCEAE5" },
    scooter_lot:  { sky: "#EEF2F4", floor: "#D5DDE2" },
    stage:        { sky: "#2A3244", floor: "#3B4358" }
  };
  const pal = palettes[bg] || palettes.dorm;
  ctx.fillStyle = pal.sky;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = pal.floor;
  ctx.fillRect(0, H - 22, W, 22);

  ctx.save();
  ctx.strokeStyle = (bg === "night_market" || bg === "stage") ? "rgba(255,255,255,0.22)" : "rgba(47,65,84,0.22)";
  ctx.lineWidth = 1.8;

  if (bg === "dorm") {
    // Bunk bed + window with moon
    ctx.strokeRect(18, 22, 68, 108);
    ctx.beginPath(); ctx.moveTo(18, 72); ctx.lineTo(86, 72); ctx.stroke();
    ctx.fillStyle = "#DCE7F0"; ctx.fillRect(W - 86, 18, 62, 46);
    ctx.strokeRect(W - 86, 18, 62, 46);
    ctx.font = "16px sans-serif"; ctx.fillText("🌙", W - 64, 46);
  } else if (bg === "classroom") {
    // Green chalkboard
    ctx.fillStyle = "#355E4B";
    ctx.fillRect(W / 2 - 96, 14, 192, 62);
    ctx.strokeStyle = "#8C6239"; ctx.lineWidth = 3;
    ctx.strokeRect(W / 2 - 96, 14, 192, 62);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("早八必點 • 期中倒數 3 天", W / 2, 48);
  } else if (bg === "cafe") {
    // Hanging warm lamps + menu board
    for (const lx of [90, 210, 330]) {
      ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 20); ctx.stroke();
      ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.arc(lx, 24, 7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#6B4E3D"; ctx.fillRect(W / 2 - 54, 34, 108, 34);
    ctx.fillStyle = "#FAF6EE"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("☕ 校園咖啡 / 珍奶", W / 2, 55);
  } else if (bg === "library") {
    // Bookshelves
    for (const bx of [20, W - 92]) {
      ctx.strokeRect(bx, 16, 72, 112);
      for (let by = 40; by <= 104; by += 24) {
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 72, by); ctx.stroke();
      }
    }
    ctx.fillStyle = "#E2E8F0"; ctx.fillRect(W / 2 - 42, 16, 84, 24);
    ctx.fillStyle = "#2F4154"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("🤫 保持安靜", W / 2, 32);
  } else if (bg === "rainy_street") {
    // Slanted moving rain drops
    ctx.strokeStyle = "rgba(56, 130, 180, 0.45)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 24; i++) {
      const rx = ((i * 37 + t * 50) % (W + 40)) - 20;
      const ry = ((i * 29 + t * 180) % (H - 20));
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 14); ctx.stroke();
    }
  } else if (bg === "club_room") {
    // Pinboard with sticky notes
    ctx.fillStyle = "#E8D5B7"; ctx.fillRect(W / 2 - 86, 14, 172, 58);
    ctx.strokeRect(W / 2 - 86, 14, 172, 58);
    ctx.fillStyle = "#FDE68A"; ctx.fillRect(W / 2 - 74, 24, 30, 22);
    ctx.fillStyle = "#BBF7D0"; ctx.fillRect(W / 2 - 34, 28, 34, 24);
    ctx.fillStyle = "#FECDD3"; ctx.fillRect(W / 2 + 12, 22, 32, 22);
    ctx.fillStyle = "#2F4154"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("社辦排班", W / 2 + 60, 44);
  } else if (bg === "night_market") {
    // Festive hanging lanterns
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(W / 2, 34, W, 18); ctx.stroke();
    const lColors = ["#EF4444", "#F59E0B", "#EC4899", "#F59E0B", "#EF4444"];
    for (let i = 0; i < 5; i++) {
      const lx = 55 + i * 78;
      const ly = 24 + Math.sin(i * 0.8) * 5;
      ctx.fillStyle = lColors[i];
      ctx.beginPath(); ctx.arc(lx, ly + Math.sin(t * 4 + i) * 1.5, 9, 0, Math.PI * 2); ctx.fill();
    }
  } else if (bg === "convenience") {
    // Classic 3-stripe convenience store banner
    ctx.fillStyle = "#F97316"; ctx.fillRect(0, 0, W, 7);
    ctx.fillStyle = "#16A34A"; ctx.fillRect(0, 7, W, 7);
    ctx.fillStyle = "#EF4444"; ctx.fillRect(0, 14, W, 5);
    ctx.fillStyle = "#2F4154"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("24H 校園超商 • 第二件六折", W / 2, 36);
  } else if (bg === "scooter_lot") {
    // Canopy roof & parking lines
    ctx.fillStyle = "#94A3B8"; ctx.fillRect(10, 12, W - 20, 10);
    for (const px of [30, W - 30]) {
      ctx.fillRect(px, 22, 6, H - 44);
    }
    ctx.font = "20px sans-serif";
    ctx.fillText("🛵", 50, H - 26);
    ctx.fillText("🛵", W - 70, H - 26);
  } else if (bg === "stage") {
    // Dual animated spotlights
    const sway = Math.sin(t * 2.5) * 35;
    ctx.fillStyle = "rgba(253, 224, 71, 0.14)";
    ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(140 + sway, H - 22); ctx.lineTo(220 + sway, H - 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(125, 211, 252, 0.14)";
    ctx.beginPath(); ctx.moveTo(W - 60, 0); ctx.lineTo(W - 220 - sway, H - 22); ctx.lineTo(W - 140 - sway, H - 22); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // Ground line
  const isDark = bg === "night_market" || bg === "stage";
  drawSketchLine(ctx, 14, H - 22, W - 14, H - 22, 2.2, isDark ? "rgba(255,255,255,0.45)" : "rgba(47,65,84,0.38)");
  return isDark;
}

function drawStickFigure(ctx, x, y, opts = {}) {
  const {
    color = "#2F4154",
    acc = "player",
    pose = "idle",
    t = 0,
    facing = 1,
    squash = 1,
    mood = "normal",
    sunglasses = false,
    rotation = 0
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  if (rotation) ctx.rotate(rotation);
  ctx.scale(1 / Math.sqrt(squash), squash);

  const bob = Math.sin(t * 5.5) * (pose === "panic" || pose === "dance" || pose === "spin" ? 5 : 2);
  const lean = pose === "rush" ? 13 * facing
             : pose === "retreat" ? -12 * facing
             : pose === "teach" || pose === "point" ? 6 * facing
             : pose === "dance" ? Math.sin(t * 14) * 8
             : 0;

  ctx.fillStyle = "rgba(0,0,0,0.14)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 21, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  const hipY = -30 + bob;
  const neckY = -66 + bob;
  const headX = lean;
  const headY = -82 + bob;

  const stride = (pose === "rush" || pose === "dance" || pose === "pace") ? Math.sin(t * 15) * 12 : 0;
  drawSketchLine(ctx, lean * 0.3, hipY, -10 - stride, 0, 3.6, color);
  drawSketchLine(ctx, lean * 0.3, hipY, 10 + stride, 0, 3.6, color);
  drawSketchLine(ctx, lean * 0.3, hipY, headX * 0.85, neckY, 4.0, color);

  const shX = headX * 0.85;
  const shY = neckY + 6;
  if (pose === "cross") {
    drawSketchLine(ctx, shX, shY, shX + 16 * facing, shY + 12, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX - 10 * facing, shY + 18, 3.4, color);
    ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(shX + 14 * facing, shY + 4); ctx.lineTo(shX + 26 * facing, shY + 18);
    ctx.moveTo(shX + 26 * facing, shY + 4); ctx.lineTo(shX + 14 * facing, shY + 18);
    ctx.stroke();
  } else if (pose === "rush" || pose === "panic" || pose === "shiver") {
    const wave = Math.sin(t * 20) * 11;
    drawSketchLine(ctx, shX, shY, shX + 22 * facing, shY - 8 + wave, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX - 18 * facing, shY - 6 - wave, 3.4, color);
  } else if (pose === "teach" || pose === "highfive" || pose === "wave") {
    const raise = pose === "highfive" ? -24 : (pose === "wave" ? -18 + Math.sin(t * 14) * 8 : -18);
    drawSketchLine(ctx, shX, shY, shX + 22 * facing, shY + raise, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX - 14 * facing, shY + 14, 3.4, color);
  } else if (pose === "dance") {
    drawSketchLine(ctx, shX, shY, shX + 22, shY - 6 + Math.sin(t * 15) * 16, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX - 22, shY - 6 + Math.cos(t * 15) * 16, 3.4, color);
  } else if (pose === "thumbsup" || pose === "point") {
    drawSketchLine(ctx, shX, shY, shX + 20 * facing, shY - 8, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX - 12 * facing, shY + 15, 3.4, color);
  } else if (pose === "plead") {
    const shake = Math.sin(t * 16) * 2.5;
    drawSketchLine(ctx, shX, shY, shX + 18 * facing + shake, shY + 4, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX + 16 * facing - shake, shY + 12, 3.4, color);
  } else if (pose === "think") {
    drawSketchLine(ctx, shX, shY, shX + 9 * facing, shY - 8, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX - 12 * facing, shY + 16, 3.4, color);
  } else {
    const sw = Math.sin(t * 4) * 3;
    drawSketchLine(ctx, shX, shY, shX + 14 * facing, shY + 16 + sw, 3.4, color);
    drawSketchLine(ctx, shX, shY, shX - 14 * facing, shY + 16 - sw, 3.4, color);
  }

  // Head
  ctx.fillStyle = "#FFFDF7";
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(headX, headY, 15.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Accessories
  ctx.save();
  ctx.translate(headX, headY);
  if (acc === "player") {
    ctx.fillStyle = "#4E8B6E";
    ctx.beginPath(); ctx.roundRect(-8, 13, 16, 6, 3); ctx.fill();
  } else if (acc === "headset") {
    ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -1, 18, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.fillStyle = "#3B6B8C"; ctx.fillRect(-19, -5, 5, 10); ctx.fillRect(14, -5, 5, 10);
  } else if (acc === "sprout") {
    ctx.strokeStyle = "#22C55E"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -15); ctx.quadraticCurveTo(2, -25, 10, -24);
    ctx.moveTo(0, -15); ctx.quadraticCurveTo(-2, -24, -8, -22);
    ctx.stroke();
  } else if (acc === "glasses") {
    ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2;
    ctx.strokeRect(-10, -4, 8, 6); ctx.strokeRect(2, -4, 8, 6);
    ctx.beginPath(); ctx.moveTo(-2, -1); ctx.lineTo(2, -1); ctx.stroke();
  } else if (acc === "ponytail") {
    ctx.strokeStyle = "#C46243"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(12, -10); ctx.quadraticCurveTo(24, -14, 21, 4); ctx.stroke();
  } else if (acc === "ribbon") {
    ctx.fillStyle = "#EC4899";
    ctx.beginPath();
    ctx.moveTo(8, -14); ctx.lineTo(18, -20); ctx.lineTo(16, -9); ctx.closePath();
    ctx.moveTo(8, -14); ctx.lineTo(2, -22); ctx.lineTo(0, -11); ctx.closePath();
    ctx.fill();
  } else if (acc === "cap") {
    ctx.fillStyle = "#9E6B30";
    ctx.beginPath(); ctx.arc(0, -6, 15, Math.PI, 0); ctx.fill();
    ctx.fillRect(8, -9, 13, 4);
  }

  // Face
  const ex = facing * 3;
  if (sunglasses) {
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(-11 + ex * 0.5, -5, 10, 6);
    ctx.fillRect(1 + ex * 0.5, -5, 10, 6);
    ctx.fillRect(-1 + ex * 0.5, -3, 2, 2);
    ctx.fillStyle = "#FFF";
    ctx.fillRect(-9 + ex * 0.5, -4, 3, 2); ctx.fillRect(3 + ex * 0.5, -4, 3, 2);
  } else if (mood === "stars") {
    ctx.fillStyle = "#F59E0B"; ctx.font = "bold 11px sans-serif";
    ctx.fillText("★", -9 + ex * 0.4, 1); ctx.fillText("★", 2 + ex * 0.4, 1);
  } else if (mood === "dizzy") {
    ctx.fillStyle = "#2F4154"; ctx.font = "bold 11px sans-serif";
    ctx.fillText("✕", -9 + ex * 0.3, 1); ctx.fillText("✕", 2 + ex * 0.3, 1);
  } else if (mood === "happy") {
    ctx.strokeStyle = "#2F4154"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(-5 + ex * 0.4, -1, 3, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(5 + ex * 0.4, -1, 3, Math.PI, 0); ctx.stroke();
  } else {
    ctx.fillStyle = "#2F4154";
    ctx.beginPath();
    ctx.arc(-5 + ex * 0.5, -2, 2.3, 0, Math.PI * 2);
    ctx.arc(5 + ex * 0.5, -2, 2.3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#2F4154"; ctx.lineWidth = 2.2;
  ctx.beginPath();
  if (mood === "happy" || mood === "stars") ctx.arc(ex * 0.4, 4, 5, 0.1 * Math.PI, 0.9 * Math.PI);
  else if (mood === "panic" || mood === "dizzy") ctx.ellipse(ex * 0.4, 6, 4.5, 3.5, 0, 0, Math.PI * 2);
  else if (mood === "sweat") { ctx.moveTo(-4 + ex * 0.4, 7); ctx.lineTo(4 + ex * 0.4, 5); }
  else { ctx.moveTo(-4 + ex * 0.4, 6); ctx.quadraticCurveTo(ex * 0.4, 8, 4 + ex * 0.4, 6); }
  ctx.stroke();

  if (mood === "sweat" || mood === "panic") {
    const sy = -12 + ((t * 24) % 10);
    ctx.fillStyle = "#38BDF8";
    ctx.beginPath();
    ctx.moveTo(-16 * facing, sy - 5);
    ctx.quadraticCurveTo(-19 * facing, sy + 2, -16 * facing, sy + 4);
    ctx.quadraticCurveTo(-13 * facing, sy + 2, -16 * facing, sy - 5);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

function drawDynamicProps(ctx, prop, t, W, H) {
  ctx.save();
  ctx.textAlign = "center";
  const [i0, i1, i2] = prop.icons;
  if (prop.motion === "rain") {
    ctx.font = "21px sans-serif";
    ctx.fillText(i0, W * 0.5, 42 + ((t * 22) % 28));
    ctx.font = "16px sans-serif";
    ctx.fillText(i1, W * 0.43, 62 + ((t * 18 + 12) % 24));
    ctx.fillText(i2, W * 0.57, 50 + ((t * 20 + 6) % 24));
  } else if (prop.motion === "shake") {
    const sh = Math.sin(t * 28) * 3.5;
    ctx.font = "22px sans-serif";
    ctx.fillText(i0, W * 0.5 + sh, 56);
    ctx.font = "16px sans-serif";
    ctx.fillText(i1, W * 0.57 - sh, 40);
    ctx.fillText(i2, W * 0.43 + sh, 44);
  } else if (prop.motion === "orbit") {
    ctx.font = "20px sans-serif";
    ctx.fillText(i0, W * 0.5 + Math.cos(t * 3.2) * 26, 56 + Math.sin(t * 3.2) * 14);
    ctx.fillText(i1, W * 0.5 + Math.cos(t * 3.2 + 2.1) * 26, 56 + Math.sin(t * 3.2 + 2.1) * 14);
    ctx.fillText(i2, W * 0.5 + Math.cos(t * 3.2 + 4.2) * 26, 56 + Math.sin(t * 3.2 + 4.2) * 14);
  } else if (prop.motion === "flash") {
    const pulse = 0.22 + 0.20 * Math.sin(t * 11);
    ctx.fillStyle = `rgba(220, 38, 38, ${pulse})`;
    ctx.fillRect(0, 0, W, H);
    ctx.font = "24px sans-serif";
    ctx.fillText(i0, W * 0.5, 42 + Math.sin(t * 16) * 3);
    ctx.font = "18px sans-serif";
    ctx.fillText(i1, W * 0.42, 68);
    ctx.fillText(i2, W * 0.58, 68);
  } else if (prop.motion === "zoom") {
    const zx = W * 0.36 + ((t * 55) % (W * 0.28));
    ctx.font = "22px sans-serif";
    ctx.fillText(i0, zx, H - 34);
    ctx.font = "16px sans-serif";
    ctx.fillText(i2, zx - 22, H - 36);
  } else {
    const fl = Math.sin(t * 4.5) * 5;
    ctx.font = "22px sans-serif";
    ctx.fillText(i0, W * 0.5, 48 + fl);
    ctx.font = "16px sans-serif";
    ctx.fillText(i1, W * 0.43, 68 - fl);
    ctx.fillText(i2, W * 0.57, 68 + fl * 0.6);
  }
  ctx.restore();
}

export function mountStickmanStage(canvas, config = {}) {
  stopActiveStickman();
  if (!canvas || !canvas.getContext) return { setPreview() {}, destroy() {} };

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 420;
  const H = 160;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const npcStyle = NPC_STYLES[config.npcId] || { color: "#5B7B8C", acc: "headset", label: "夥伴" };
  const vis = resolveSceneVisuals(config);

  let previewDir = null;
  let outcomeType = config.initialOutcome || null;
  const outcomeStart = outcomeType ? performance.now() : 0;
  let rafId = null;
  let alive = true;
  const t0 = performance.now();

  function renderFrame(now) {
    if (!alive) return;
    const t = (now - t0) / 1000;
    const ot = outcomeType ? Math.min(3.5, (now - outcomeStart) / 1000) : 0;

    // 1. Unique campus background per scene
    const isDarkBg = drawCampusBackground(ctx, vis.bg, t, W, H);
    const pColor = isDarkBg ? "#FAF6EE" : "#2F4154";
    const nColor = isDarkBg ? "#FDE68A" : npcStyle.color;

    // 2. Dynamic props during scene
    if (!outcomeType) {
      drawDynamicProps(ctx, vis.prop, t, W, H);
    }

    // 3. Base positions & poses
    let px = 114, py = H - 24, pPose = vis.playerIdle, pMood = "normal", pSq = 1, pSun = false, pRot = 0;
    let nx = 306, ny = H - 24, nPose = vis.npcIdle, nMood = config.isExtreme ? "panic" : "sweat", nSun = false, nRot = 0;
    let fxLabel = "";
    let hidePlayer = false;

    if (outcomeType) {
      // ==================== 20 DISTINCT SLAPSTICK OUTCOME GAGS ====================
      const variant = vis.gagSeed;
      if (outcomeType === "extreme_overhelp" || outcomeType === "overhelp") {
        const g = variant % 4;
        if (g === 0) {
          // Gag 1: Giant Workload Boulder
          const drop = Math.min(1, ot * 3.0);
          const rockY = -28 + drop * 116;
          pPose = "panic"; pMood = "dizzy"; pSq = drop > 0.85 ? 0.50 : 1;
          nx = 306 + Math.min(48, ot * 24); nPose = "thumbsup"; nMood = "happy";
          ctx.fillStyle = "#D6CEC2"; ctx.strokeStyle = "#2F4154"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(px - 34, rockY - 26, 68, 34, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#2F4154"; ctx.font = "bold 11.5px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("爛攤子 MAX", px, rockY - 5);
          fxLabel = "💥 扛到變紙片！";
        } else if (g === 1) {
          // Gag 2: Battery 0% Overheated Smoke
          pRot = Math.min(Math.PI * 0.45, ot * 2.4); py = H - 14;
          pPose = "panic"; pMood = "dizzy";
          nx = 306 + Math.min(40, ot * 20); nPose = "wave"; nMood = "happy";
          ctx.font = "22px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("🪫", px + 10, 66 - (ot * 16 % 36));
          ctx.fillText("💨", px - 10, 82 - (ot * 20 % 30));
          fxLabel = "🪫 電量歸零冒煙！";
        } else if (g === 2) {
          // Gag 3: Spinning Tornado Juggling Tasks
          px = 138 + Math.sin(t * 22) * 14;
          pPose = "dance"; pMood = "panic";
          nPose = "thumbsup"; nMood = "stars";
          ctx.font = "19px sans-serif"; ctx.textAlign = "center";
          for (let k = 0; k < 4; k++) {
            const a = t * 8 + k * 1.57;
            ctx.fillText(["📑", "💻", "📦", "☕"][k], px + Math.cos(a) * 34, 68 + Math.sin(a) * 20);
          }
          fxLabel = "🌪️ 變身人形龍捲風！";
        } else {
          // Gag 4: Piggyback Ride!
          px = 148 + Math.sin(t * 14) * 3;
          pPose = "rush"; pMood = "dizzy"; pSq = 0.85;
          nx = px - 12; ny = py - 52; nPose = "wave"; nMood = "happy";
          ctx.font = "18px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("🚩", nx + 24, ny - 80);
          fxLabel = "🎒 直接背著隊友跑！";
        }
      } else if (outcomeType === "empower" || outcomeType === "conditional") {
        const g = variant % 4;
        if (g === 0) {
          // Gag 5: Lightbulb High-Five
          const meet = Math.min(1, ot * 2.4);
          px = 114 + meet * 62; nx = 306 - meet * 62;
          pPose = "highfive"; pMood = "happy"; nPose = "highfive"; nMood = "stars";
          ctx.font = "22px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("💡", nx, 34 - Math.sin(t * 8) * 3);
          ctx.fillText("✨", (px + nx) / 2, 54 + Math.sin(t * 10) * 4);
          fxLabel = "🤝 雙贏空中擊掌！";
        } else if (g === 1) {
          // Gag 6: Whiteboard Masterclass
          px = 136; nx = 286; pPose = "teach"; pMood = "happy"; nPose = "thumbsup"; nMood = "stars";
          ctx.fillStyle = "#FFF"; ctx.strokeStyle = "#2F4154"; ctx.lineWidth = 2.5;
          ctx.fillRect(174, 48, 66, 46); ctx.strokeRect(174, 48, 66, 46);
          ctx.fillStyle = "#059669"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("STEP 1→2", 207, 74);
          fxLabel = "📐 現場開課教學！";
        } else if (g === 2) {
          // Gag 7: Giant Green DEAL Stamp!
          px = 148; nx = 272; pPose = "thumbsup"; pMood = "happy"; nPose = "thumbsup"; nMood = "happy";
          const sc = Math.min(1, ot * 4);
          ctx.save();
          ctx.translate(W / 2, 66); ctx.scale(sc, sc); ctx.rotate(-0.14);
          ctx.fillStyle = "rgba(16, 185, 129, 0.18)"; ctx.strokeStyle = "#059669"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(-44, -18, 88, 36, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#059669"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("成交 ✅", 0, 6);
          ctx.restore();
          fxLabel = "📜 規則講白成交！";
        } else {
          // Gag 8: NPC Levels Up!
          pPose = "idle"; pMood = "happy"; pSun = true;
          nPose = "highfive"; nMood = "stars";
          ctx.font = "18px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("⬆️ LV.UP!", nx, 34 - Math.sin(t * 9) * 4);
          ctx.fillText("🧋", px + 22, py - 58);
          fxLabel = "🌟 隊友原地升級！";
        }
      } else if (outcomeType === "deflect") {
        const g = variant % 3;
        if (g === 0) {
          // Gag 9: Paper Airplane + Moonwalk
          const sl = Math.min(1, ot * 2.2);
          px = 114 - sl * 52; pPose = "retreat"; pMood = "happy"; pSun = true;
          nPose = "idle"; nMood = "normal";
          ctx.font = "21px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("✈️", 132 + sl * 138, 76 - Math.sin(sl * Math.PI) * 38);
          fxLabel = "✈️ 丟完連結絲滑閃人！";
        } else if (g === 1) {
          // Gag 10: Ninja Smoke Bomb -> Potted Plant!
          hidePlayer = ot > 0.28;
          nPose = "idle"; nMood = "sweat";
          ctx.font = "28px sans-serif"; ctx.textAlign = "center";
          if (ot <= 0.45) ctx.fillText("💨", px, py - 42);
          if (hidePlayer) ctx.fillText("🪴", px, py - 14);
          ctx.fillStyle = isDarkBg ? "#FFF" : "#2F4154"; ctx.font = "bold 16px sans-serif";
          ctx.fillText("人呢?!", nx, 38);
          fxLabel = "🥷 煙霧彈變身盆栽！";
        } else {
          // Gag 11: Toss Self-Help Scroll
          const sl = Math.min(1, ot * 2.3);
          px = 114 - sl * 38; pPose = "wave"; pMood = "happy"; pSun = true;
          nPose = "think"; nMood = "normal";
          ctx.font = "22px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("📜", 130 + sl * 140, 74 - Math.sin(sl * Math.PI) * 34);
          fxLabel = "📜 奉上自救攻略！";
        }
      } else if (outcomeType === "refuse" || outcomeType === "extreme_refuse") {
        const g = outcomeType === "extreme_refuse" ? (variant % 2 === 0 ? 1 : 2) : (variant % 4);
        if (g === 0) {
          // Gag 12: Brick Wall Slam
          pPose = "cross"; pSun = true; nPose = "retreat"; nMood = "panic";
          const wallH = Math.min(1, ot * 3.4) * 98;
          ctx.fillStyle = "#C26D53"; ctx.strokeStyle = "#2F4154"; ctx.lineWidth = 2.6;
          ctx.fillRect(W / 2 - 14, H - 22 - wallH, 28, wallH);
          ctx.strokeRect(W / 2 - 14, H - 22 - wallH, 28, wallH);
          fxLabel = "🧱 底線瞬間築牆！";
        } else if (g === 1) {
          // Gag 13: Instant Ice Cube Freeze!
          pPose = "cross"; pSun = true; nPose = "panic"; nMood = "dizzy";
          ctx.fillStyle = "rgba(56, 189, 248, 0.36)"; ctx.strokeStyle = "#0284C7"; ctx.lineWidth = 2.5;
          ctx.fillRect(nx - 26, H - 122, 52, 98); ctx.strokeRect(nx - 26, H - 122, 52, 98);
          ctx.font = "20px sans-serif"; ctx.textAlign = "center"; ctx.fillText("❄️", nx, 34);
          fxLabel = "🧊 現場直接急凍！";
        } else if (g === 2) {
          // Gag 14: Giant STOP Sign Bounce!
          pPose = "point"; pSun = true;
          nx = 306 + Math.min(62, ot * 52); nRot = Math.min(0.45, ot * 0.6); nPose = "panic"; nMood = "panic";
          ctx.font = "34px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("🛑", px + 52, py - 48);
          fxLabel = "🛑 達咩直接彈飛！";
        } else {
          // Gag 15: Airplane Mode Energy Shield!
          pPose = "idle"; pMood = "happy"; pSun = true; nPose = "plead"; nMood = "sweat";
          ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(px, py - 48, 44, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
          ctx.font = "16px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("✈️ 飛航防禦", px + 50, py - 78);
          fxLabel = "✈️ 開啟飛航防護罩！";
        }
      } else {
        // Gag 16–20: JOKE / ABSURD OUTCOMES (5 hilarious variants!)
        const g = variant % 5;
        if (g === 0) {
          // Giant Pink Eraser Divination (擲筊)
          pPose = "dance"; pMood = "happy"; nPose = "idle"; nMood = "sweat";
          const arc = Math.abs(Math.sin(t * 6.5)) * 52;
          ctx.save(); ctx.translate(W / 2, 94 - arc); ctx.rotate(t * 7);
          ctx.fillStyle = "#F472B6"; ctx.strokeStyle = "#2F4154"; ctx.lineWidth = 2.2;
          ctx.fillRect(-16, -9, 32, 18); ctx.strokeRect(-16, -9, 32, 18);
          ctx.restore();
          fxLabel = "🎲 橡皮擦擲出聖杯！";
        } else if (g === 1) {
          // Backwards Doorframe BONK!
          const step = Math.min(1, ot * 2.5);
          px = 114 - step * 48; pMood = step > 0.7 ? "dizzy" : "happy"; pPose = "retreat";
          nPose = "idle"; nMood = "happy";
          ctx.fillStyle = "#92400E"; ctx.fillRect(42, 26, 12, H - 48);
          if (step > 0.7) {
            ctx.font = "bold 15px sans-serif"; ctx.fillStyle = "#DC2626"; ctx.textAlign = "center";
            ctx.fillText("💥 BONK!", 72, 46);
          }
          fxLabel = "🚪 倒退撞到門框！";
        } else if (g === 2) {
          // Meme Sticker Explosion
          pPose = "thumbsup"; pMood = "happy"; nPose = "panic"; nMood = "sweat";
          const stickers = ["🐱", "❓", "🤪", "👌", "🐸"];
          ctx.font = "20px sans-serif"; ctx.textAlign = "center";
          for (let k = 0; k < 5; k++) {
            const a = t * 5 + k * 1.25;
            ctx.fillText(stickers[k], W / 2 + Math.cos(a) * 44, 72 + Math.sin(a) * 26);
          }
          fxLabel = "🤪 迷因貼圖轟炸！";
        } else if (g === 3) {
          // Silly Noodle Dance (歪樓聊鹹酥雞)
          pPose = "dance"; pMood = "happy"; nPose = "dance"; nMood = "happy";
          ctx.font = "24px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("🍗", W / 2, 54 + Math.sin(t * 10) * 6);
          fxLabel = "🍗 成功歪樓聊宵夜！";
        } else {
          // Lying flat counting ceiling tiles
          pRot = -Math.PI * 0.48; py = H - 14; pMood = "happy"; pPose = "idle";
          nPose = "think"; nMood = "sweat";
          ctx.fillStyle = isDarkBg ? "#FFF" : "#2F4154"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
          ctx.fillText(`數天花板：${Math.min(24, Math.floor(ot * 12) + 1)} 格`, px + 26, 54);
          ctx.fillText("???", nx, 40);
          fxLabel = "🛌 原地躺平放空！";
        }
      }
    } else if (previewDir) {
      // === LIVE SWIPE PREVIEW ===
      if (previewDir === "left") {
        px = 98; pPose = "cross"; pSun = true; pMood = "normal"; nPose = "retreat"; nMood = "sweat";
      } else if (previewDir === "right") {
        px = 138; pPose = "rush"; pMood = "sweat"; nPose = "thumbsup"; nMood = "stars";
      } else if (previewDir === "up") {
        px = 128; pPose = "teach"; pMood = "happy"; nPose = "idle"; nMood = "stars";
        ctx.font = "20px sans-serif"; ctx.textAlign = "center"; ctx.fillText("💡", px + 18, 34);
      } else if (previewDir === "down") {
        px = 114; pPose = "dance"; pMood = "happy"; nPose = "idle"; nMood = "sweat";
        ctx.fillStyle = isDarkBg ? "#FFF" : "#2F4154"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("???", nx, 38);
      }
    }

    // 4. Draw Stickmen
    if (!hidePlayer) {
      drawStickFigure(ctx, px, py, { color: pColor, acc: "player", pose: pPose, t, facing: 1, squash: pSq, mood: pMood, sunglasses: pSun, rotation: pRot });
    }
    drawStickFigure(ctx, nx, ny, { color: nColor, acc: npcStyle.acc, pose: nPose, t, facing: -1, squash: 1, mood: nMood, sunglasses: nSun, rotation: nRot });

    // Labels
    ctx.font = "bold 11.5px sans-serif"; ctx.textAlign = "center";
    ctx.fillStyle = isDarkBg ? "#FAF6EE" : "#2F4154";
    ctx.fillText("你", Math.max(24, px), H - 5);
    ctx.fillStyle = nColor;
    ctx.fillText(npcStyle.label, Math.min(W - 24, nx), H - 5);

    // Floating Comic SFX Banner
    if (fxLabel) {
      ctx.save();
      ctx.fillStyle = "rgba(30, 41, 59, 0.90)";
      ctx.beginPath(); ctx.roundRect(W / 2 - 76, 8, 152, 24, 12); ctx.fill();
      ctx.fillStyle = "#FAF6EE"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(fxLabel, W / 2, 24);
      ctx.restore();
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  rafId = requestAnimationFrame(renderFrame);
  const destroy = () => { alive = false; if (rafId) cancelAnimationFrame(rafId); };
  activeCleanup = destroy;

  return {
    setPreview(dir) { previewDir = dir; },
    setPreviewType(type) {
      if (!type) { previewDir = null; return; }
      if (type === "overhelp" || type === "carry") previewDir = "right";
      else if (type === "empower") previewDir = "up";
      else if (type === "refuse" || type === "boundary") previewDir = "left";
      else previewDir = "down";
    },
    destroy
  };
}


// ==================== v8.2 BESPOKE 60FPS ANIMATED ENDING THEATER (ALL 15 ENDINGS) ====================
export function mountEndingStickman(canvas, endingKey = "kindness_wanderer", { isGallery = false } = {}) {
  if (isGallery) stopGalleryStickman();
  else stopActiveStickman();
  if (!canvas) return { destroy() {} };
  const ctx = canvas.getContext("2d");
  const W = 420;
  const H = 196;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  let rafId = null;
  let alive = true;
  const startTime = performance.now();

  function drawMiniStick(x, y, { color = "#64748B", pose = "idle", t = 0, facing = -1, mood = "normal", sunglasses = false, scale = 0.78 } = {}) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    drawStickFigure(ctx, 0, 0, { color, acc: "none", pose, t, facing, mood, sunglasses });
    ctx.restore();
  }

  function drawBanner(text, bg = "rgba(30,41,59,0.88)", fg = "#FAF6EE") {
    ctx.save();
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(W / 2 - 92, 8, 184, 24, 12);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.font = "bold 11.5px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(text, W / 2, 24);
    ctx.restore();
  }

  function renderFrame(now) {
    if (!alive) return;
    const t = (now - startTime) / 1000;
    ctx.clearRect(0, 0, W, H);

    const floorY = H - 24;

    if (endingKey === "burnout_firefighter") {
      // Alarm red room + flickering flames + frantic sprinting player with smoke & 0% battery
      ctx.fillStyle = "#FEF2F2"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#FECACA"; ctx.fillRect(0, floorY, W, H - floorY);
      const alarmAlpha = 0.08 + Math.abs(Math.sin(t * 6)) * 0.14;
      ctx.fillStyle = `rgba(239,68,68,${alarmAlpha})`; ctx.fillRect(0, 0, W, H);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#991B1B");

      // Flickering flames
      ctx.font = "26px sans-serif"; ctx.textAlign = "center";
      for (const fx of [56, 130, 290, 364]) {
        const fy = floorY - 6 + Math.sin(t * 14 + fx) * 3;
        ctx.fillText("🔥", fx, fy);
      }
      // Player sprinting left & right putting out fires
      const px = W / 2 + Math.sin(t * 3.4) * 78;
      const facing = Math.cos(t * 3.4) >= 0 ? 1 : -1;
      drawStickFigure(ctx, px, floorY, { color: "#B91C1C", acc: "player", pose: "rush", t, facing, mood: "dizzy" });
      // Water spray + rising head smoke
      ctx.font = "18px sans-serif";
      ctx.fillText("💦", px + facing * 34, floorY - 46 + Math.sin(t * 18) * 4);
      for (let i = 0; i < 3; i++) {
        const sy = floorY - 92 - ((t * 34 + i * 16) % 42);
        ctx.globalAlpha = 0.75 - ((floorY - 92 - sy) / 50);
        ctx.fillText("💨", px + Math.sin(t * 5 + i) * 6, sy);
      }
      ctx.globalAlpha = 1;
      // Flashing 0% battery
      if (Math.floor(t * 4) % 2 === 0) {
        ctx.fillStyle = "#DC2626"; ctx.font = "bold 12px sans-serif";
        ctx.fillText("🪫 肝電量 0%", px, floorY - 102);
      }
      drawBanner("🚒 全場滅火・本人冒煙中", "#991B1B");

    } else if (endingKey === "saint_mode") {
      // Golden halo + cheering fans + crushing schedule stack over tiny bed
      ctx.fillStyle = "#FFFBEB"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#FDE68A"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#B45309");

      // Radiant rays
      ctx.save(); ctx.translate(W / 2, 76); ctx.rotate(t * 0.45);
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = "rgba(245,158,11,0.12)";
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, -90); ctx.lineTo(10, -90); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Player with floating glowing halo + heavy schedule box
      drawStickFigure(ctx, W / 2, floorY, { color: "#92400E", acc: "player", pose: "sweat_stand", t, facing: 1, mood: "sweat" });
      ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.ellipse(W / 2, floorY - 94 + Math.sin(t * 4) * 3, 18, 5.5, 0, 0, Math.PI * 2); ctx.stroke();

      // Two worshipping teammates
      drawMiniStick(92, floorY, { color: "#3B6B8C", pose: "thumbsup", t, facing: 1, mood: "stars" });
      drawMiniStick(W - 92, floorY, { color: "#B85C7A", pose: "thumbsup", t: t + 0.6, facing: -1, mood: "stars" });
      ctx.font = "16px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("💖", 116, floorY - 72 - Math.abs(Math.sin(t * 4)) * 12);
      ctx.fillText("🙏", W - 116, floorY - 72 - Math.abs(Math.cos(t * 4)) * 12);
      ctx.fillStyle = "#92400E"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("🛏️ 睡眠時間：0 小時", W / 2, floorY - 108);
      drawBanner("😇 活菩薩光環・零個人生活", "#B45309");

    } else if (endingKey === "omnipotent_tool") {
      // Player juggling 4 orbiting work tools while teammates chill drinking boba
      ctx.fillStyle = "#F8FAFC"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#E2E8F0"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#334155");

      const px = 126;
      drawStickFigure(ctx, px, floorY, { color: "#1E293B", acc: "player", pose: "rush", t: t * 1.4, facing: 1, mood: "sweat" });
      const tools = ["💻", "📊", "🔧", "💸"];
      ctx.font = "20px sans-serif"; ctx.textAlign = "center";
      tools.forEach((ic, i) => {
        const ang = t * 4.2 + (i * Math.PI) / 2;
        ctx.fillText(ic, px + Math.cos(ang) * 44, floorY - 58 + Math.sin(ang) * 28);
      });

      // Chilling teammates on right
      drawMiniStick(292, floorY, { color: "#4D8B68", pose: "sip", t, facing: -1, mood: "happy", sunglasses: true });
      drawMiniStick(356, floorY, { color: "#9E6B30", pose: "dance", t: t + 0.5, facing: -1, mood: "happy", sunglasses: true });
      ctx.font = "16px sans-serif";
      ctx.fillText("🧋", 272, floorY - 56);
      ctx.fillStyle = "#475569"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("「交給你就對了！」", 322, floorY - 82);
      drawBanner("🧰 免費外包一條龍啟動", "#334155");

    } else if (endingKey === "emotional_sponge") {
      // 3AM starry night + pouring emotion raincloud + wobbling soaked player
      ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#334155"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "rgba(255,255,255,0.35)");

      // Moon & 3AM clock
      ctx.font = "18px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🌙", 48, 44);
      ctx.fillStyle = "#CBD5E1"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("03:17 AM", 54, 64);

      // Puddle expanding under player
      const puddleR = 38 + Math.sin(t * 3) * 6;
      ctx.fillStyle = "rgba(56,189,248,0.38)";
      ctx.beginPath(); ctx.ellipse(W / 2, floorY + 2, puddleR, 7, 0, 0, Math.PI * 2); ctx.fill();

      // Falling tear/vent icons
      const drops = ["💧", "😭", "💢", "💬"];
      ctx.font = "16px sans-serif";
      for (let i = 0; i < 6; i++) {
        const dx = W / 2 - 50 + i * 20;
        const dy = 44 + ((t * 70 + i * 28) % 108);
        ctx.fillText(drops[i % drops.length], dx, dy);
      }

      // Soaked wobbling player
      const sq = 0.88 + Math.sin(t * 5) * 0.08;
      drawStickFigure(ctx, W / 2, floorY, { color: "#7DD3FC", acc: "player", pose: "sweat_stand", t, facing: 1, squash: sq, mood: "sweat" });
      drawBanner("🧽 24H 免費情緒垃圾桶", "#0369A1");

    } else if (endingKey === "anxious_babysitter") {
      // Hovering anxious player pacing rapidly behind teammate's laptop
      ctx.fillStyle = "#FFF7ED"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#FFEDD5"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#9A3412");

      // Desk & laptop
      ctx.fillStyle = "#D97706"; ctx.fillRect(246, floorY - 36, 74, 8);
      ctx.fillRect(256, floorY - 28, 6, 28); ctx.fillRect(306, floorY - 28, 6, 28);
      ctx.font = "22px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("💻", 282, floorY - 40);

      // Teammate typing slowly
      drawMiniStick(334, floorY, { color: "#5856A8", pose: "think", t, facing: -1, mood: "sweat" });

      // Anxious player zipping back & forth behind them
      const px = 165 + Math.sin(t * 7.5) * 34;
      drawStickFigure(ctx, px, floorY, { color: "#C2410C", acc: "player", pose: "panic", t: t * 1.5, facing: 1, mood: "sweat" });
      ctx.font = "16px sans-serif";
      ctx.fillText("👀", px + 24, floorY - 82);
      ctx.fillStyle = "#9A3412"; ctx.font = "bold 11.5px sans-serif";
      ctx.fillText("「還是我來改比較快！」", px, floorY - 98);
      drawBanner("🍼 嘴說放手・身體接管中", "#9A3412");

    } else if (endingKey === "hands_off_boss") {
      // Icy wall dividing sunglasses-chilling player from shivering teammates
      ctx.fillStyle = "#F0F9FF"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#BAE6FD"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#0369A1");

      // Player chilling with sunglasses & coffee on left
      drawStickFigure(ctx, 106, floorY, { color: "#0F172A", acc: "player", pose: "sip", t, facing: 1, mood: "happy", sunglasses: true });
      ctx.font = "18px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("☕", 136, floorY - 48 + Math.sin(t * 3) * 3);

      // Thick ice/brick wall in center
      ctx.fillStyle = "#7DD3FC"; ctx.strokeStyle = "#0284C7"; ctx.lineWidth = 2.5;
      ctx.fillRect(198, floorY - 92, 24, 92); ctx.strokeRect(198, floorY - 92, 24, 92);
      ctx.font = "18px sans-serif";
      ctx.fillText("❄️", 210, floorY - 98 + Math.sin(t * 4) * 3);

      // Shivering frozen teammates on right
      const shiv = Math.sin(t * 24) * 2;
      drawMiniStick(300 + shiv, floorY, { color: "#3B6B8C", pose: "shiver", t, facing: -1, mood: "sweat" });
      drawMiniStick(358 - shiv, floorY, { color: "#C46243", pose: "shiver", t: t + 0.3, facing: -1, mood: "sweat" });
      ctx.fillStyle = "#0369A1"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("抽號碼牌處 ❄️", 328, floorY - 78);
      drawBanner("🕶️ 準時下班・關係急凍", "#075985");

    } else if (endingKey === "invisible_drifter") {
      // Semi-transparent ninja player peeking behind potted plant as classmates rush past
      ctx.fillStyle = "#F1F5F9"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#CBD5E1"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#475569");

      // Busy classmate running right-to-left loop completely missing player
      const rx = W + 30 - ((t * 95) % (W + 70));
      drawMiniStick(rx, floorY, { color: "#C46243", pose: "rush", t: t * 1.3, facing: -1, mood: "sweat" });
      ctx.fillStyle = "#64748B"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("人呢？", rx, floorY - 72);

      // Ghostly fading player behind potted plant
      ctx.save();
      ctx.globalAlpha = 0.25 + (Math.sin(t * 3.5) + 1) * 0.22;
      drawStickFigure(ctx, 118, floorY, { color: "#475569", acc: "player", pose: "idle", t, facing: 1, mood: "happy" });
      ctx.restore();
      ctx.font = "34px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🪴", 140, floorY - 4);
      drawBanner("🌫️ 校園隱形斗篷已啟動", "#475569");

    } else if (endingKey === "mature_collaborator") {
      // Golden celebratory campus stage + synchronized team high-five jump + sparkles
      ctx.fillStyle = "#ECFDF5"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#A7F3D0"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#047857");

      const jump = Math.abs(Math.sin(t * 4.5)) * 16;
      drawStickFigure(ctx, W / 2, floorY - jump, { color: "#065F46", acc: "player", pose: "highfive", t, facing: 1, mood: "stars" });
      drawMiniStick(112, floorY - Math.abs(Math.sin(t * 4.5 + 0.4)) * 12, { color: "#3B6B8C", pose: "thumbsup", t, facing: 1, mood: "stars" });
      drawMiniStick(W - 112, floorY - Math.abs(Math.sin(t * 4.5 + 0.8)) * 12, { color: "#B85C7A", pose: "thumbsup", t, facing: -1, mood: "stars" });

      // Floating celebration stars
      const icons = ["🌿", "✨", "🏆", "🤝"];
      ctx.font = "18px sans-serif"; ctx.textAlign = "center";
      icons.forEach((ic, i) => {
        ctx.fillText(ic, 74 + i * 90, 56 + Math.sin(t * 4 + i * 1.4) * 8);
      });
      drawBanner("🌿 傳說級 SSR 神隊友！", "#047857");

    } else if (endingKey === "gentle_architect") {
      // Warm cream studio + golden neat boundary blocks + smiling thumbs-up teammate
      ctx.fillStyle = "#FEFCE8"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#FEF08A"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#A16207");

      drawStickFigure(ctx, 118, floorY, { color: "#854D0E", acc: "player", pose: "teach", t, facing: 1, mood: "happy" });

      // Neat golden boundary pillars rising gently
      const h1 = 44 + Math.sin(t * 2.5) * 4;
      ctx.fillStyle = "#F59E0B"; ctx.strokeStyle = "#92400E"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(198, floorY - h1, 24, h1, 5); ctx.fill(); ctx.stroke();
      ctx.font = "18px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("✨", 210, floorY - h1 - 10 + Math.sin(t * 5) * 3);

      // Happy respectful teammate on right
      drawMiniStick(304, floorY, { color: "#4D8B68", pose: "thumbsup", t, facing: -1, mood: "stars" });
      ctx.fillStyle = "#854D0E"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("「講超清楚，謝啦！」", 306, floorY - 78);
      drawBanner("🏛️ 清醒又溫暖的界線大師", "#A16207");

    } else if (endingKey === "growth_catalyst") {
      // Bright studio: player coaching at whiteboard while mini teammate visibly levels up & grows!
      ctx.fillStyle = "#F0FDF4"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#BBF7D0"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#15803D");

      // Mini whiteboard
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#15803D"; ctx.lineWidth = 2;
      ctx.fillRect(42, 46, 76, 48); ctx.strokeRect(42, 46, 76, 48);
      ctx.fillStyle = "#15803D"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("STEP 1→2→3", 80, 74);

      drawStickFigure(ctx, 142, floorY, { color: "#166534", acc: "player", pose: "teach", t, facing: 1, mood: "happy" });

      // Teammate growing & bouncing with level-up aura
      const cycle = (t * 0.55) % 1;
      const growScale = 0.68 + cycle * 0.36;
      const lv = Math.min(99, 1 + Math.floor(cycle * 99));
      drawMiniStick(298, floorY, { color: "#3B6B8C", pose: cycle > 0.6 ? "highfive" : "idle", t, facing: -1, mood: "stars", scale: growScale });
      ctx.fillStyle = "#15803D"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(`🌱 LV.${lv} UP!`, 298, floorY - 94 - cycle * 12);
      ctx.font = "16px sans-serif";
      ctx.fillText("💡", 214, 62 + Math.sin(t * 5) * 5);
      drawBanner("🌱 雷隊友變神隊友推手", "#15803D");

    } else if (endingKey === "social_energy_master") {
      // Mint eco vibe + 100% battery + smooth paper airplane gliding to happy teammate
      ctx.fillStyle = "#ECFEFF"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#A5F3FC"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#0E7490");

      drawStickFigure(ctx, 102, floorY, { color: "#0E7490", acc: "player", pose: "sip", t, facing: 1, mood: "happy", sunglasses: true });
      ctx.fillStyle = "#059669"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🔋 100% 滿電", 102, floorY - 96);

      // Paper airplane gliding smoothly in loop
      const prog = (t * 0.65) % 1;
      const ax = 136 + prog * 144;
      const ay = 84 - Math.sin(prog * Math.PI) * 28;
      ctx.font = "20px sans-serif";
      ctx.fillText("✈️", ax, ay);

      drawMiniStick(312, floorY, { color: "#5856A8", pose: "thumbsup", t, facing: -1, mood: "happy" });
      drawBanner("⚡ 太陽能省電社交大師", "#0E7490");

    } else if (endingKey === "kindness_wanderer") {
      // Crossroads signpost + player hopping playfully left & right with spinning compass
      ctx.fillStyle = "#FAF5FF"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#E9D5FF"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#6B21A8");

      // Signpost in middle
      ctx.fillStyle = "#7C3AED"; ctx.fillRect(W / 2 - 3, 52, 6, floorY - 52);
      ctx.fillStyle = "#DDD6FE"; ctx.strokeStyle = "#6B21A8"; ctx.lineWidth = 1.8;
      ctx.fillRect(W / 2 - 76, 56, 72, 20); ctx.strokeRect(W / 2 - 76, 56, 72, 20);
      ctx.fillRect(W / 2 + 4, 72, 72, 20); ctx.strokeRect(W / 2 + 4, 72, 72, 20);
      ctx.fillStyle = "#4C1D95"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("← 顧自己", W / 2 - 40, 70);
      ctx.fillText("幫別人 →", W / 2 + 40, 86);

      // Hopping player oscillating left & right
      const hopX = W / 2 + Math.sin(t * 2.8) * 68;
      const hopY = floorY - Math.abs(Math.sin(t * 5.6)) * 14;
      const facing = Math.cos(t * 2.8) >= 0 ? 1 : -1;
      drawStickFigure(ctx, hopX, hopY, { color: "#6B21A8", acc: "player", pose: "dance", t, facing, mood: "normal" });
      ctx.font = "18px sans-serif";
      ctx.fillText("🧭", hopX, hopY - 92);
      drawBanner("🧭 反覆橫跳的覺醒旅人", "#6B21A8");

    } else if (endingKey === "crash_explode") {
      // Cartoon explosion + dizzy spinning player + fleeing teammates
      ctx.fillStyle = "#FEF2F2"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#FCA5A5"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#991B1B");

      const shake = Math.sin(t * 30) * 3;
      ctx.font = "44px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("💥", W / 2 + shake, 92);
      drawStickFigure(ctx, 134, floorY - 4, { color: "#991B1B", acc: "player", pose: "panic", t, facing: 1, mood: "dizzy", rotation: Math.sin(t * 6) * 0.25 });
      drawMiniStick(316 + Math.sin(t * 8) * 14, floorY, { color: "#3B6B8C", pose: "retreat", t: t * 1.6, facing: 1, mood: "sweat" });
      drawBanner("💥 兩頭落空・原地翻車", "#991B1B");

    } else if (endingKey === "crash_lonely") {
      // Dramatic spotlight on kneeling player waving white flag while teammates stand confused far away
      ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#334155"; ctx.fillRect(0, floorY, W, H - floorY);
      ctx.fillStyle = "rgba(254,240,138,0.16)";
      ctx.beginPath(); ctx.moveTo(130, 0); ctx.lineTo(70, floorY); ctx.lineTo(190, floorY); ctx.closePath(); ctx.fill();
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "rgba(255,255,255,0.4)");

      drawStickFigure(ctx, 130, floorY + 6, { color: "#F8FAFC", acc: "player", pose: "sweat_stand", t, facing: 1, squash: 0.72, mood: "dizzy" });
      ctx.font = "20px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🏳️", 162, floorY - 56 + Math.sin(t * 6) * 4);
      drawMiniStick(330, floorY, { color: "#94A3B8", pose: "think", t, facing: -1, mood: "normal" });
      ctx.fillStyle = "#E2E8F0"; ctx.font = "bold 13px sans-serif";
      ctx.fillText("???", 330, floorY - 76);
      drawBanner("🧯 累垮的獨角戲孤勇者", "#475569");

    } else if (endingKey === "ach_roleplay_s") {
      // Red-carpet Golden Horse awards stage + paparazzi flashes + superstar trophy wave
      ctx.fillStyle = "#1E1B4B"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#991B1B"; ctx.fillRect(0, floorY, W, H - floorY);
      const sway = Math.sin(t * 2.6) * 32;
      ctx.fillStyle = "rgba(253,224,71,0.18)";
      ctx.beginPath(); ctx.moveTo(70, 0); ctx.lineTo(150 + sway, floorY); ctx.lineTo(230 + sway, floorY); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(W - 70, 0); ctx.lineTo(W - 230 - sway, floorY); ctx.lineTo(W - 150 - sway, floorY); ctx.closePath(); ctx.fill();
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#FDE047");

      // Paparazzi camera flashes
      if (Math.sin(t * 16) > 0.75) {
        ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fillRect(0, 0, W, H);
      }
      ctx.font = "18px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("📸", 56, 74 + Math.sin(t * 6) * 4);
      ctx.fillText("📸", W - 56, 74 + Math.cos(t * 6) * 4);
      ctx.fillText("✨", 136, 54 + Math.sin(t * 5) * 6);
      ctx.fillText("✨", W - 136, 54 + Math.cos(t * 5) * 6);

      // Superstar player holding giant trophy
      const hop = Math.abs(Math.sin(t * 4)) * 8;
      drawStickFigure(ctx, W / 2, floorY - hop, { color: "#FDE047", acc: "player", pose: "highfive", t, facing: 1, mood: "stars", sunglasses: true });
      ctx.font = "28px sans-serif";
      ctx.fillText("🏆", W / 2 + 34, floorY - 64 - hop);
      drawBanner("🏆 金馬影帝・S 級紅毯封神！", "#B45309");

    } else if (endingKey === "ach_roleplay_d") {
      // Magenta anti-hero podium + tilted crown + tearing/tossing script pages + cheeky dance
      ctx.fillStyle = "#3B0764"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#581C87"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#F472B6");

      // Flying tossed script pages
      ctx.font = "18px sans-serif"; ctx.textAlign = "center";
      for (let i = 0; i < 5; i++) {
        const px = 70 + ((i * 74 + t * 55) % (W - 140));
        const py = 46 + ((t * 42 + i * 27) % 100);
        ctx.fillText("📄", px, py);
      }
      // Anti-hero moonwalking with crown
      const dx = W / 2 + Math.sin(t * 3.2) * 56;
      drawStickFigure(ctx, dx, floorY, { color: "#F9A8D4", acc: "player", pose: "dance", t: t * 1.4, facing: Math.cos(t * 3.2) >= 0 ? 1 : -1, mood: "happy", sunglasses: true });
      ctx.font = "22px sans-serif";
      ctx.fillText("👑", dx, floorY - 94 + Math.sin(t * 6) * 3);
      ctx.fillStyle = "#FDE047"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("劇本服從度：0% 😎", W / 2, 48);
      drawBanner("👑 史詩反骨影帝・反向奇蹟！", "#9D174D");

    } else if (endingKey === "ach_crash_artist") {
      // Comedic modern art gallery where stickman paints a fiery explosion while 4 stats topple
      ctx.fillStyle = "#FFF7ED"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#FED7AA"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#9A3412");

      // Art easel with giant 💥 masterpiece
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#7C2D12"; ctx.lineWidth = 3;
      ctx.fillRect(228, 48, 92, 74); ctx.strokeRect(228, 48, 92, 74);
      ctx.beginPath(); ctx.moveTo(244, 122); ctx.lineTo(234, floorY); ctx.moveTo(304, 122); ctx.lineTo(314, floorY); ctx.stroke();
      ctx.font = "34px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("💥", 274, 96 + Math.sin(t * 10) * 2);

      // Artist stickman painting enthusiastically
      drawStickFigure(ctx, 162, floorY, { color: "#9A3412", acc: "player", pose: "teach", t: t * 1.4, facing: 1, mood: "happy" });
      ctx.font = "18px sans-serif";
      ctx.fillText("🖌️", 204 + Math.sin(t * 10) * 6, floorY - 58);

      // Domino falling stats on left
      const icons = ["⚡", "🤝", "🌱", "🛡️"];
      icons.forEach((ic, i) => {
        const drop = ((t * 50 + i * 24) % 90);
        ctx.fillText(ic, 44 + i * 22, 54 + drop);
      });
      drawBanner("💥 現代翻車藝術大師展", "#DC2626");

    } else if (endingKey === "ach_disaster_win") {
      // Left dark meteor storm -> right golden sunrise comeback leap!
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, "#1E293B");
      grad.addColorStop(0.45, "#475569");
      grad.addColorStop(1, "#FEF3C7");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#CBD5E1"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#475569");

      // Meteors crashing on left
      ctx.font = "22px sans-serif"; ctx.textAlign = "center";
      for (let i = 0; i < 3; i++) {
        const mx = 34 + i * 42;
        const my = 40 + ((t * 95 + i * 38) % 108);
        ctx.fillText("☄️", mx, my);
      }
      // Golden sun on right
      ctx.fillStyle = "rgba(251,191,36,0.35)";
      ctx.beginPath(); ctx.arc(W - 56, 56, 32 + Math.sin(t * 4) * 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = "26px sans-serif";
      ctx.fillText("☀️", W - 56, 66);

      // Heroic comeback leap from left to right
      const prog = (t * 0.65) % 1;
      const hx = 136 + prog * 176;
      const hy = floorY - Math.sin(prog * Math.PI) * 54;
      drawStickFigure(ctx, hx, hy, { color: "#D97706", acc: "player", pose: "highfive", t, facing: 1, mood: "stars" });
      ctx.font = "18px sans-serif";
      ctx.fillText("🔥", hx - 26, hy - 34);
      drawBanner("🔥 天崩起手・逆風翻盤王！", "#B45309");

    } else if (endingKey === "ach_all_endings") {
      // Grand hall of fame: 12 personality emojis orbiting golden encyclopedia stickman
      ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#1E293B"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "#FBBF24");

      const allIcons = ["🚒","😇","🧰","🧽","🍼","🕶️","🌫️","🌿","🏛️","🌱","⚡","🧭"];
      ctx.font = "15px sans-serif"; ctx.textAlign = "center";
      allIcons.forEach((ic, i) => {
        const ang = t * 1.15 + (i * Math.PI * 2) / allIcons.length;
        const ox = W / 2 + Math.cos(ang) * 124;
        const oy = 104 + Math.sin(ang) * 52;
        ctx.fillText(ic, ox, oy);
      });

      drawStickFigure(ctx, W / 2, floorY, { color: "#FDE047", acc: "player", pose: "highfive", t, facing: 1, mood: "stars" });
      ctx.font = "22px sans-serif";
      ctx.fillText("📖", W / 2, floorY - 94 + Math.sin(t * 4) * 3);
      drawBanner("📖 12 人格全制霸大宗師！", "#059669");

    } else if (endingKey === "speedrun_tapper") {
      // Dark neon speed-lines + Mach-10 vibrating stickman furiously mashing giant red button while NPC drops script
      ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#1E293B"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "rgba(255,255,255,0.4)");

      // High-speed horizontal neon streaks
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)"; ctx.lineWidth = 2;
      for (let i = 0; i < 10; i++) {
        const sx = W - ((t * 520 + i * 73) % (W + 120));
        const sy = 32 + (i * 15) % 120;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 54, sy); ctx.stroke();
      }

      // Giant red button pedestal
      const press = Math.sin(t * 42) > 0 ? 5 : 0;
      ctx.fillStyle = "#475569"; ctx.fillRect(178, floorY - 22, 54, 22);
      ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.roundRect(184, floorY - 34 + press, 42, 14 - press * 0.5, 6); ctx.fill();

      // Hyper-vibrating player mashing the button
      const jitterX = Math.sin(t * 60) * 3.5;
      drawStickFigure(ctx, 128 + jitterX, floorY, { color: "#38BDF8", acc: "player", pose: "rush", t: t * 2.8, facing: 1, mood: "stars" });

      // Flying speed tags & question marks
      ctx.fillStyle = "#FACC15"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("0.4s!!", 206 + Math.sin(t * 20) * 8, floorY - 52 - (t * 40 % 28));
      ctx.fillStyle = "#F8FAFC"; ctx.font = "bold 14px sans-serif";
      ctx.fillText("CLICK!!", 160, 56 + Math.cos(t * 30) * 4);

      // Stunned NPC dropping script on the right
      drawMiniStick(332, floorY, { color: "#F472B6", pose: "panic", t, facing: -1, mood: "dizzy" });
      ctx.font = "18px sans-serif";
      ctx.fillText("📄", 282 + Math.sin(t * 6) * 8, floorY - 44 + Math.cos(t * 5) * 8);
      ctx.fillStyle = "#FDE047"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("「我台詞還沒念完！」", 328, floorY - 82);
      drawBanner("⚡ 光速盲點彩蛋・手速超標！", "#0284C7");

    } else {
      // crash_flatline: Lying completely flat + ECG flatline + 4 stats floating up like ghosts
      ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#1E293B"; ctx.fillRect(0, floorY, W, H - floorY);
      drawSketchLine(ctx, 14, floorY, W - 14, floorY, 2.2, "rgba(255,255,255,0.35)");

      // Flatline ECG wave
      ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 24; x < W - 24; x += 4) {
        const beat = ((x + t * 90) % 140);
        const yOff = (beat > 62 && beat < 70) ? -12 : (beat >= 70 && beat < 76 ? 8 : 0);
        if (x === 24) ctx.moveTo(x, 62 + yOff);
        else ctx.lineTo(x, 62 + yOff);
      }
      ctx.stroke();

      // Player lying completely flat
      drawStickFigure(ctx, W / 2, floorY + 6, { color: "#FCA5A5", acc: "player", pose: "idle", t, facing: 1, mood: "dizzy", rotation: -Math.PI * 0.48 });

      // 4 stats floating upward like tiny cartoon ghosts
      const ghosts = ["⚡", "🤝", "🌱", "🛡️"];
      ctx.font = "16px sans-serif"; ctx.textAlign = "center";
      ghosts.forEach((g, i) => {
        const gy = floorY - 30 - ((t * 28 + i * 22) % 92);
        ctx.globalAlpha = 0.85 - ((floorY - 30 - gy) / 110);
        ctx.fillText(g, 118 + i * 62, gy);
      });
      ctx.globalAlpha = 1;
      drawBanner("💥 四維齊平・全面躺平現場", "#DC2626");
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  rafId = requestAnimationFrame(renderFrame);
  const destroy = () => { alive = false; if (rafId) cancelAnimationFrame(rafId); };
  if (isGallery) activeGalleryCleanup = destroy;
  else activeCleanup = destroy;
  return { destroy };
}
