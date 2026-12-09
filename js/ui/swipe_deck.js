// v7.0 Reigns/Tinder 式 4 向滑牌互動引擎（支援手機觸控、滑鼠拖曳、鍵盤方向鍵與快速點擊）

const DIR_META = {
  left:  { arrow: "⬅️", label: "左滑", stampCls: "stamp-left" },
  right: { arrow: "➡️", label: "右滑", stampCls: "stamp-right" },
  up:    { arrow: "⬆️", label: "上滑", stampCls: "stamp-up" },
  down:  { arrow: "⬇️", label: "下滑", stampCls: "stamp-down" }
};

function shortActionTag(type) {
  switch (type) {
    case "extreme_overhelp": return "🔥 拼死硬扛";
    case "overhelp": return "💦 咬牙幫忙";
    case "empower": return "💡 帶他升級";
    case "conditional": return "🤝 講明條件";
    case "deflect": return "💨 優雅閃躲";
    case "refuse": return "🧱 溫和拒絕";
    case "extreme_refuse": return "❄️ 直接開嗆";
    case "joke": return "🤪 搞笑糊弄";
    default: return "⚡ 這樣回應";
  }
}

export function mapChoicesToDirections(choices, lockedIdx) {
  const indexed = choices.map((ch, idx) => ({ ch, idx, locked: idx === lockedIdx }));
  const slots = { left: null, right: null, up: null, down: null };
  const used = new Set();

  const claim = (dir, pred) => {
    const found = indexed.find(item => !used.has(item.idx) && pred(item.ch));
    if (found) {
      slots[dir] = found;
      used.add(found.idx);
    }
  };

  // 1. Semantic direction assignment so muscle memory feels super intuitive!
  claim("down", c => c.type === "joke");
  claim("left", c => c.type === "refuse" || c.type === "extreme_refuse" || c.type === "deflect");
  claim("right", c => c.type === "overhelp" || c.type === "extreme_overhelp");
  claim("up", c => c.type === "empower" || c.type === "conditional");

  // 2. Fill remaining directions with leftover choices (Left -> Right -> Up -> Down)
  for (const dir of ["left", "right", "up", "down"]) {
    if (!slots[dir]) {
      const next = indexed.find(item => !used.has(item.idx));
      if (next) {
        slots[dir] = next;
        used.add(next.idx);
      }
    }
  }

  const extras = indexed.filter(item => !used.has(item.idx));
  return { slots, extras };
}

export function extractComicBubble(desc, title) {
  const m = desc.match(/「([^」]+)」/);
  if (m && m[1]) {
    const quote = m[1].length > 52 ? m[1].slice(0, 50) + "…" : m[1];
    return `「${quote}」`;
  }
  const clean = desc.length > 54 ? desc.slice(0, 52) + "…" : desc;
  return clean || title;
}

let activeKeyCleanup = null;
export function stopSwipeKeyboard() {
  if (activeKeyCleanup) {
    activeKeyCleanup();
    activeKeyCleanup = null;
  }
}

export function bindSwipeCard({ cardEl, stampEl, dirButtons, slots, stickmanCtrl, onCommit }) {
  stopSwipeKeyboard();
  if (!cardEl) return;

  let startX = 0, startY = 0, dragging = false, committed = false;
  let currentDir = null;
  const THRESHOLD = 64;

  function setDirHighlight(dir) {
    currentDir = dir;
    dirButtons.forEach(btn => {
      btn.classList.toggle("dir-active", btn.dataset.swipeDir === dir);
    });
    if (dir && slots[dir] && !slots[dir].locked) {
      const meta = DIR_META[dir];
      const tag = shortActionTag(slots[dir].ch.type);
      stampEl.textContent = `${meta.arrow} ${tag}`;
      stampEl.className = `swipe-stamp show ${meta.stampCls}`;
      if (stickmanCtrl) stickmanCtrl.setPreview(dir, slots[dir].ch.type);
    } else {
      stampEl.className = "swipe-stamp";
      if (stickmanCtrl) stickmanCtrl.setPreview(null, null);
    }
  }

  function triggerCommit(dir) {
    if (committed) return;
    const item = slots[dir];
    if (!item || item.locked) {
      resetCard();
      return;
    }
    committed = true;
    const tx = dir === "left" ? -340 : (dir === "right" ? 340 : 0);
    const ty = dir === "up" ? -240 : (dir === "down" ? 240 : -30);
    const rot = dir === "left" ? -18 : (dir === "right" ? 18 : 0);
    cardEl.style.transition = "transform 0.22s ease-out, opacity 0.22s ease-out";
    cardEl.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
    cardEl.style.opacity = "0";
    setTimeout(() => onCommit(item.idx), 200);
  }

  function resetCard() {
    cardEl.style.transition = "transform 0.22s cubic-bezier(0.22,1,0.36,1)";
    cardEl.style.transform = "translate(0px, 0px) rotate(0deg)";
    setDirHighlight(null);
  }

  cardEl.addEventListener("pointerdown", e => {
    if (committed) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    cardEl.style.transition = "none";
    try { cardEl.setPointerCapture(e.pointerId); } catch (_) {}
  });

  cardEl.addEventListener("pointermove", e => {
    if (!dragging || committed) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const clampedX = Math.max(-150, Math.min(150, dx));
    const clampedY = Math.max(-110, Math.min(110, dy));
    cardEl.style.transform = `translate(${clampedX}px, ${clampedY}px) rotate(${clampedX * 0.07}deg)`;

    let dir = null;
    if (Math.abs(dx) > Math.abs(dy) * 1.15 && Math.abs(dx) > 22) {
      dir = dx < 0 ? "left" : "right";
    } else if (Math.abs(dy) > 22) {
      dir = dy < 0 ? "up" : "down";
    }
    if (dir && (!slots[dir] || slots[dir].locked)) dir = null;
    if (dir !== currentDir) setDirHighlight(dir);
  });

  const endDrag = e => {
    if (!dragging || committed) return;
    dragging = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const dist = Math.hypot(dx, dy);
    if (currentDir && dist >= THRESHOLD) {
      triggerCommit(currentDir);
    } else {
      resetCard();
    }
  };
  cardEl.addEventListener("pointerup", endDrag);
  cardEl.addEventListener("pointercancel", resetCard);

  // Tap & hover support on directional buttons
  dirButtons.forEach(btn => {
    const dir = btn.dataset.swipeDir;
    btn.addEventListener("mouseenter", () => { if (!dragging && !committed) setDirHighlight(dir); });
    btn.addEventListener("mouseleave", () => { if (!dragging && !committed) setDirHighlight(null); });
    btn.addEventListener("click", () => triggerCommit(dir));
  });

  // Keyboard arrow keys support
  const onKey = e => {
    if (committed) return;
    const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
    const dir = map[e.key];
    if (dir && slots[dir] && !slots[dir].locked) {
      e.preventDefault();
      setDirHighlight(dir);
      setTimeout(() => triggerCommit(dir), 90);
    }
  };
  window.addEventListener("keydown", onKey);
  activeKeyCleanup = () => window.removeEventListener("keydown", onKey);
}
