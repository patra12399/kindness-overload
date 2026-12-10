// v8.2 純淨火柴人互動劇場版渲染器（零滑牌防誤觸・15 個專屬結局火柴人動畫＋幽默金句）
import { NPCS } from "../data/npcs.js";
import { ENDINGS } from "../data/endings.js";
import { ACHIEVEMENTS } from "../data/achievements.js";
import { TOTAL_TURNS, formatNpcText } from "../core/engine.js";
import { getUnlockedEndings, isAllEndingsUnlocked, getUnlockedAchievements } from "../core/storage.js";
import { buildRadarSvg } from "./radar.js";
import { mountStickmanStage, mountEndingStickman, stopActiveStickman, stopGalleryStickman } from "./stickman.js";

function extractComicBubble(desc, fallback) {
  if (!desc) return fallback || "";
  const m = desc.match(/[「『]([^」』]{4,64})[」』]/);
  if (m) return `「${m[1]}」`;
  const clean = desc.replace(/\s+/g, " ").trim();
  return clean.length > 52 ? clean.slice(0, 51) + "…" : clean;
}

const COVER_IMG = "assets/cover.jpg";

export function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
}

function getMainUnlockedCount() {
  const unlocked = new Set(getUnlockedEndings());
  return ENDINGS.filter(e => unlocked.has(e.id)).length;
}

export function updateTopBadges() {
  const countEl = document.getElementById("gallery-count");
  if (countEl) countEl.textContent = `${getMainUnlockedCount()}/${ENDINGS.length}`;
  const achEl = document.getElementById("ach-count");
  if (achEl) {
    const unlockedAch = new Set(getUnlockedAchievements());
    const cnt = ACHIEVEMENTS.filter(a => unlockedAch.has(a.id)).length;
    achEl.textContent = `${cnt}/${ACHIEVEMENTS.length}`;
  }
}

let selectedGalleryId = null;
let selectedAchId = null;

export function renderGalleryModal(opts = {}) {
  const tab = (typeof opts === "string" ? opts : opts.tab) || "endings";
  const onUnlockAll = typeof opts === "function" ? opts : opts.onUnlockAll;

  const titleEl = document.getElementById("gallery-modal-title");
  if (titleEl) {
    titleEl.textContent = tab === "achievements" ? "🏅 專屬彩蛋成就欄" : "📖 12 種團隊人格結局圖鑑";
  }
  const tEnd = document.getElementById("tab-modal-endings");
  const tAch = document.getElementById("tab-modal-achievements");
  if (tEnd && tAch) {
    tEnd.classList.toggle("active", tab === "endings");
    tAch.classList.toggle("active", tab === "achievements");
  }

  const body = document.getElementById("gallery-body");
  if (!body) return;

  // --- TAB B: 🏅 彩蛋成就欄 ---
  if (tab === "achievements") {
    const unlockedAch = new Set(getUnlockedAchievements());
    const unlockedCnt = ACHIEVEMENTS.filter(a => unlockedAch.has(a.id)).length;

    const headerBanner = `
      <div class="ach-summary-banner" style="grid-column:1 / -1;">
        🏅 已收集 <strong>${unlockedCnt} / ${ACHIEVEMENTS.length}</strong> 項彩蛋成就（點擊已解鎖徽章可重播專屬火柴人動畫！）
      </div>
    `;

    let detailHtml = "";
    if (selectedAchId && unlockedAch.has(selectedAchId)) {
      const a = ACHIEVEMENTS.find(x => x.id === selectedAchId);
      if (a) {
        detailHtml = `
          <div class="gal-detail-card ach-detail-${a.tone || "gold"}" style="grid-column:1 / -1;">
            <div class="gal-detail-head">
              <span>${a.emoji} <strong>${a.title}</strong></span>
              <button type="button" id="btn-close-ach-detail" class="gal-detail-close">收合 ✕</button>
            </div>
            <div class="stickman-canvas-wrap gal-stickman-wrap">
              <canvas id="stickman-gallery-stage" class="stickman-canvas ending-stickman-canvas"></canvas>
            </div>
            <div class="ach-tag-pill">${a.tag}</div>
            <p class="gal-detail-body" style="margin-top:6px;">${a.desc}</p>
          </div>
        `;
      }
    }

    body.innerHTML = headerBanner + detailHtml + ACHIEVEMENTS.map(a => {
      const ok = unlockedAch.has(a.id);
      const active = selectedAchId === a.id;
      return `
        <button type="button" class="ach-card ${ok ? `unlocked ach-tone-${a.tone}` : "locked"} ${active ? "gal-active" : ""}" data-ach-id="${a.id}" ${ok ? "" : "disabled"}>
          <div class="ach-card-top">
            <span class="ach-emoji">${ok ? a.emoji : "🔒"}</span>
            <div class="ach-meta">
              <div class="ach-title">${ok ? a.title : "未解鎖彩蛋成就"}</div>
              <div class="ach-sub">${ok ? a.tag : a.hint}</div>
            </div>
          </div>
          ${ok ? `<div class="ach-desc">${a.desc}</div>` : ""}
        </button>
      `;
    }).join("");

    const galCanvas = document.getElementById("stickman-gallery-stage");
    if (galCanvas && selectedAchId && unlockedAch.has(selectedAchId)) {
      const a = ACHIEVEMENTS.find(x => x.id === selectedAchId);
      mountEndingStickman(galCanvas, (a && a.animKey) || "speedrun_tapper", { isGallery: true });
    } else {
      stopGalleryStickman();
    }

    body.querySelectorAll("button[data-ach-id]:not([disabled])").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedAchId = selectedAchId === btn.dataset.achId ? null : btn.dataset.achId;
        renderGalleryModal({ tab: "achievements", onUnlockAll });
      });
    });

    const closeBtn = document.getElementById("btn-close-ach-detail");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        selectedAchId = null;
        renderGalleryModal({ tab: "achievements", onUnlockAll });
      });
    }
    return;
  }

  // --- TAB A: 📖 12 結局圖鑑 ---
  const unlocked = new Set(getUnlockedEndings());
  const mainCount = getMainUnlockedCount();
  const allOpen = isAllEndingsUnlocked();

  let bannerHtml = "";
  if (mainCount >= 3 && !allOpen) {
    bannerHtml = `
      <div class="gal-unlock-banner" style="grid-column:1 / -1;">
        <div class="gal-unlock-text">🔓 你已解鎖 <strong>${mainCount}/${ENDINGS.length}</strong> 個結局，可直接永久開啟全部結局圖鑑（<strong>不可逆</strong>）</div>
        <button type="button" id="btn-gal-unlock-step1" class="gal-unlock-btn">直接開啟全部結局（不可逆）</button>
        <div id="gal-unlock-confirm" class="gal-unlock-confirm hidden">
          <span>⚠️ 確定永久開啟全部 12 個結局？開啟後無法復原！</span>
          <div class="gal-unlock-confirm-btns">
            <button type="button" id="btn-gal-unlock-yes" class="gal-unlock-btn-danger">確認永久開啟</button>
            <button type="button" id="btn-gal-unlock-no" class="gal-unlock-btn-cancel">取消</button>
          </div>
        </div>
      </div>
    `;
  } else if (allOpen) {
    bannerHtml = `
      <div class="gal-unlock-banner gal-unlock-done" style="grid-column:1 / -1;">
        ✨ 已永久開啟全部 12 種結局（點任一張卡片播放火柴人動畫並閱讀專屬評價）
      </div>
    `;
  }

  let detailHtml = "";
  if (selectedGalleryId && unlocked.has(selectedGalleryId)) {
    const item = ENDINGS.find(e => e.id === selectedGalleryId);
    if (item) {
      detailHtml = `
        <div class="gal-detail-card" style="grid-column:1 / -1;">
          <div class="gal-detail-head">
            <span>${item.emoji} <strong>${item.title}</strong>（${item.badge}）</span>
            <button type="button" id="btn-close-gal-detail" class="gal-detail-close">收合 ✕</button>
          </div>
          <div class="stickman-canvas-wrap gal-stickman-wrap">
            <canvas id="stickman-gallery-stage" class="stickman-canvas ending-stickman-canvas"></canvas>
          </div>
          <p class="gal-detail-sub">${item.subtitle}</p>
          ${item.humorQuote ? `<div class="gal-detail-quote">${item.quoteTone === "praise" ? "🌟" : "🔥"} <strong>專屬評價：</strong>「${item.humorQuote}」</div>` : ""}
          <p class="gal-detail-body">${item.summary}</p>
        </div>
      `;
    }
  }

  body.innerHTML = bannerHtml + detailHtml + ENDINGS.map(e => {
    const ok = unlocked.has(e.id);
    const active = selectedGalleryId === e.id;
    return `
      <button type="button" class="gallery-item ${ok ? "unlocked" : "locked"} ${active ? "gal-active" : ""}" data-gal-id="${e.id}" ${ok ? "" : "disabled"}>
        <div class="gal-emoji">${ok ? e.emoji : "🔒"}</div>
        <div class="gal-title">${ok ? e.title : "尚未解鎖"}</div>
        <div class="gal-badge">${ok ? e.badge : "繼續探索"}</div>
      </button>
    `;
  }).join("");

  const galCanvas = document.getElementById("stickman-gallery-stage");
  if (galCanvas && selectedGalleryId && unlocked.has(selectedGalleryId)) {
    mountEndingStickman(galCanvas, selectedGalleryId, { isGallery: true });
  } else {
    stopGalleryStickman();
  }

  body.querySelectorAll("button[data-gal-id]:not([disabled])").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedGalleryId = selectedGalleryId === btn.dataset.galId ? null : btn.dataset.galId;
      renderGalleryModal({ tab: "endings", onUnlockAll });
    });
  });

  const closeDetail = document.getElementById("btn-close-gal-detail");
  if (closeDetail) {
    closeDetail.addEventListener("click", () => {
      selectedGalleryId = null;
      renderGalleryModal({ tab: "endings", onUnlockAll });
    });
  }

  const s1 = document.getElementById("btn-gal-unlock-step1");
  const cf = document.getElementById("gal-unlock-confirm");
  const yes = document.getElementById("btn-gal-unlock-yes");
  const no = document.getElementById("btn-gal-unlock-no");
  if (s1 && cf) {
    s1.addEventListener("click", () => { s1.classList.add("hidden"); cf.classList.remove("hidden"); });
  }
  if (no && s1 && cf) {
    no.addEventListener("click", () => { cf.classList.add("hidden"); s1.classList.remove("hidden"); });
  }
  if (yes && onUnlockAll) {
    yes.addEventListener("click", () => onUnlockAll());
  }
}

function renderBottomHud(state, handlers) {
  const hud = document.getElementById("bottom-hud");
  const inPlay = ["scene", "feedback"].includes(state.phase);
  hud.classList.toggle("hidden", !inPlay);
  if (!inPlay) return;

  const lowCls = state.energy <= 28 ? "low" : "";
  const expanded = state.hudExpanded;
  const d = state.lastDeltas;
  const showDelta = state.phase === "feedback" && d;

  let deltaHtml = "";
  if (showDelta) {
    const pills = [];
    const pushD = (lbl, v) => {
      if (!v) return;
      pills.push(`<span class="delta-chip ${v > 0 ? "delta-pos" : "delta-neg"}">${lbl} ${v > 0 ? "+" + v : v}</span>`);
    };
    pushD("⚡精力", d.energy); pushD("🤝信任", d.trust); pushD("🌱成長", d.growth); pushD("🛡️界線", d.boundary);
    (state.lastCardTriggers || []).forEach(ct => pills.push(`<span class="delta-chip delta-card">${ct}</span>`));
    if (pills.length > 0) {
      deltaHtml = `<div class="hud-delta-row"><div class="hud-delta-lbl">📌 本回合數值變動</div><div class="delta-chips" style="margin:4px 0 0;">${pills.join("")}</div></div>`;
    }
  }

  const debuffsHtml = (state.activeDebuffs && state.activeDebuffs.length > 0)
    ? `<div class="hud-debuff-row">${state.activeDebuffs.map(db => `<span class="debuff-mini-pill">${db.icon} ${db.name}（${db.remTurns === -1 ? "常態" : `剩${db.remTurns}回`}）</span>`).join("")}</div>`
    : "";

  hud.innerHTML = `
    <div class="hud-card">
      <button type="button" id="btn-toggle-hud" class="hud-toggle-bar">
        <span class="hud-mini-summary">
          📊 ${showDelta ? "數值與本回合加減" : "狀態儀表板"}｜⚡ <strong>${state.energy}</strong>${state.energy <= 28 ? " ⚠️快斷電" : ""}
        </span>
        <span class="hud-chevron">${expanded ? "收合 ▲" : "點我看數值 ▼"}</span>
      </button>
      <div class="hud-body ${expanded ? "" : "hidden"}">
        ${deltaHtml}
        ${debuffsHtml}
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-row"><span>⚡ 精力</span><span>${state.energy}</span></div>
            <div class="stat-track"><div class="stat-fill fill-energy ${lowCls}" style="width:${state.energy}%"></div></div>
          </div>
          <div class="stat-item">
            <div class="stat-row"><span>🤝 信任</span><span>${state.trust}</span></div>
            <div class="stat-track"><div class="stat-fill fill-trust" style="width:${state.trust}%"></div></div>
          </div>
          <div class="stat-item">
            <div class="stat-row"><span>🌱 成長</span><span>${state.growth}</span></div>
            <div class="stat-track"><div class="stat-fill fill-growth" style="width:${state.growth}%"></div></div>
          </div>
          <div class="stat-item">
            <div class="stat-row"><span>🛡️ 界線</span><span>${state.boundary}</span></div>
            <div class="stat-track"><div class="stat-fill fill-boundary" style="width:${state.boundary}%"></div></div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById("btn-toggle-hud").addEventListener("click", handlers.onToggleHud);
}

function renderRoleBanner(state) {
  if (!state.selectedRole || state.gameMode !== "dlc1") return "";
  const r = state.selectedRole;
  return `
    <div class="role-mission-bar">
      <div><strong>🎭 扮演任務：${r.emoji} ${r.title}</strong></div>
      <div class="role-mission-sub">${r.playTip}</div>
    </div>
  `;
}

export function renderApp(state, handlers) {
  stopActiveStickman();

  const progressBar = document.getElementById("top-progress");
  const inPlay = !["cover", "result"].includes(state.phase);
  progressBar.classList.toggle("hidden", !inPlay);
  if (inPlay) {
    const modeLabel = state.gameMode === "dlc1" ? "🎭 角色扮演挑戰" : "🎮 自由心理測驗";
    progressBar.innerHTML = `
      <span class="turn-pill">${modeLabel}｜第 ${state.slot} / ${TOTAL_TURNS} 天</span>
      <span class="time-pill">${state.currentScene ? state.currentScene.day : "開局準備"}</span>
    `;
  }

  const main = document.getElementById("main-view");

  // ================= 1. COVER HUB (ULTRA-CLEAN 3-TAB LOBBY) =================
  if (state.phase === "cover") {
    const tab = state.coverTab || "modes";
    const tabBar = `
      <nav class="lobby-tabs lobby-tabs-3" role="tablist" aria-label="遊戲導覽分頁">
        <button type="button" class="lobby-tab ${tab === "modes" ? "active" : ""}" data-cover-tab="modes">
          <span class="tab-ico">🎮</span><span>模式選擇</span>
        </button>
        <button type="button" class="lobby-tab ${tab === "intro" ? "active" : ""}" data-cover-tab="intro">
          <span class="tab-ico">📖</span><span>遊戲介紹</span>
        </button>
        <button type="button" class="lobby-tab ${tab === "npcs" ? "active" : ""}" data-cover-tab="npcs">
          <span class="tab-ico">👥</span><span>角色介紹</span>
        </button>
      </nav>
    `;

    let tabContent = "";
    if (tab === "modes") {
      tabContent = `
        <section class="card cover-card doodle-frame">
          <div class="hero-compact">
            <div class="cover-hero-wrap">
              <img src="${COVER_IMG}" alt="善意過量主視覺" class="cover-hero-img" />
            </div>
            <div>
              <div class="cover-pill">🏃 火柴人動態演出 × 校園生存實測</div>
              <h1 class="cover-title">善意過量：你是不是濫好人？</h1>
              <p class="cover-sub">免道具、零門檻，點選回應秒玩 7 天大學生存實測！</p>
            </div>
          </div>

          <div class="mode-hub">
            <button id="btn-mode-base" type="button" class="mode-btn mode-base">
              <div class="mode-btn-head">
                <span>🎮 自由心理測驗</span>
                <span class="mode-tag">推薦起手</span>
              </div>
              <p>直覺點擊回應，看 120 題火柴人搞笑演出，解鎖 12 種專屬動畫結局！</p>
              <div class="mode-pills-row">
                <span class="mode-mini-pill">🎲 20 種隨機開局</span>
                <span class="mode-mini-pill">🏃 120 題專屬笑果</span>
                <span class="mode-mini-pill">⚡ 可觸發提前結局</span>
              </div>
            </button>

            <button id="btn-mode-dlc1" type="button" class="mode-btn mode-dlc1">
              <div class="mode-btn-head">
                <span>🎭 角色扮演挑戰</span>
                <span class="mode-tag dlc1-tag">1–100% 演技評分</span>
              </div>
              <p>開局從 12 種人格抽 3 選 1 入戲扮演，最後打 1–100% 同步率看你破沒破功！</p>
              <div class="mode-pills-row">
                <span class="mode-mini-pill">🎲 12 選 3 劇本</span>
                <span class="mode-mini-pill">🏆 S～D 五級評分</span>
              </div>
            </button>
          </div>
        </section>
      `;
    } else if (tab === "intro") {
      tabContent = `
        <section class="card doodle-frame">
          <div class="cover-pill">📖 20 秒看懂怎麼玩</div>
          <h2 class="draft-title">三步驟玩懂《善意過量》</h2>
          <div class="intro-steps">
            <div class="intro-step-card">
              <div class="intro-step-ico">👆</div>
              <div>
                <h3>① 直覺點擊回應・絕不滑錯</h3>
                <p>看火柴人現場演出並直接點選下方回應卡片，2 到 6 個選項都一目了然、零誤觸！</p>
              </div>
            </div>
            <div class="intro-step-card">
              <div class="intro-step-ico">🎬</div>
              <div>
                <h3>② 120 題專屬校園背景與笑果</h3>
                <p>宿舍、教室、夜市、超商 10 種場景隨機登場，每題都有不同的搞笑結果演出。</p>
              </div>
            </div>
            <div class="intro-step-card">
              <div class="intro-step-ico">🏆</div>
              <div>
                <h3>③ 解鎖 12 種團隊人格結局</h3>
                <p>平衡守住精力、信任、成長、界線四項指標，點最下方狀態列可隨時偷看數值！</p>
              </div>
            </div>
          </div>
          <div class="plain-note" style="margin-bottom:14px;">
            <strong>💡 幫人前先問自己三句話</strong>
            <span class="buddha-ref">（關聯佛教術語：四攝法・利行與同事）</span>
            <div class="three-q-grid">
              <div class="three-q-item">1. 他真正需要什麼？</div>
              <div class="three-q-item">2. 我撐得住嗎？</div>
              <div class="three-q-item">3. 會讓他更依賴嗎？</div>
            </div>
          </div>
          <button type="button" class="primary-btn" id="btn-go-modes">🚀 看懂了！馬上開玩 →</button>
        </section>
      `;
    } else {
      const expandedId = state.expandedNpcId || null;
      tabContent = `
        <section class="card doodle-frame">
          <div class="cover-pill">👥 6 位校園夥伴（每局隨機 6 選 3）</div>
          <h2 class="draft-title">點擊角色看相處秘訣</h2>
          <p class="draft-sub">每位夥伴都有專屬火柴人配件與 10 題獨立劇情！</p>
          <div class="npc-gallery-grid">
            ${Object.values(NPCS).map(n => {
              const isOpen = expandedId === n.id;
              return `
                <button type="button" class="npc-visual-card" data-npc-bio="${n.id}" style="background:${n.bg};border-color:${n.color}77;">
                  <div class="npc-visual-top">
                    <img src="${n.img}" alt="${n.name}" class="npc-visual-img" />
                    <div>
                      <div class="npc-visual-name">${n.name}</div>
                      <span class="npc-visual-role">${n.role}</span>
                    </div>
                  </div>
                  <p class="npc-visual-hook">${n.personality}</p>
                  ${isOpen ? `<div class="npc-visual-more">📌 ${n.bio}</div>` : `<div class="npc-tap-hint">點擊展開背景 ▾</div>`}
                </button>
              `;
            }).join("")}
          </div>
          <button type="button" class="primary-btn" id="btn-go-modes" style="margin-top:14px;">🎮 前往選擇模式 →</button>
        </section>
      `;
    }

    main.innerHTML = tabBar + tabContent;
    main.querySelectorAll("button[data-cover-tab]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onSwitchCoverTab(btn.dataset.coverTab));
    });
    main.querySelectorAll("button[data-npc-bio]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onToggleNpcBio(btn.dataset.npcBio));
    });
    const goModes = document.getElementById("btn-go-modes");
    if (goModes) goModes.addEventListener("click", () => handlers.onSwitchCoverTab("modes"));
    const bBase = document.getElementById("btn-mode-base");
    if (bBase) bBase.addEventListener("click", () => handlers.onStartMode("base"));
    const bDlc1 = document.getElementById("btn-mode-dlc1");
    if (bDlc1) bDlc1.addEventListener("click", () => handlers.onStartMode("dlc1"));
  }

  // ================= 2. DLC 1 ROLE PICKER (12 選 3) =================
  else if (state.phase === "role_pick") {
    main.innerHTML = `
      <section class="card doodle-frame">
        <div class="step-flow-pill">🎭 步驟 1｜角色挑選（12 選 3）</div>
        <h2 class="draft-title">挑 1 位本局要扮演的角色</h2>
        <p class="draft-sub">照角色特質點選回應，最後結算 1～100% 五級（S～D）演技同步率！</p>
        <div class="role-pick-list">
          ${state.roleOptions.map(r => `
            <button type="button" class="role-pick-card" data-pick-role="${r.id}">
              <div class="role-pick-head">
                <span class="role-pick-name">${r.emoji} ${r.title}</span>
                <span class="draft-tag">${r.badge}</span>
              </div>
              <p class="role-pick-traits">${r.traits}</p>
              <div class="role-dlc1-tip">🎯 ${r.playTip}</div>
            </button>
          `).join("")}
        </div>
        <button id="btn-back-cover" class="secondary-btn" type="button" style="margin-top:12px;">← 返回模式選擇</button>
      </section>
    `;
    main.querySelectorAll("button[data-pick-role]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onPickRole(btn.dataset.pickRole));
    });
    document.getElementById("btn-back-cover").addEventListener("click", handlers.onBackCover);
  }

  // ================= 3. CAST REVEAL + RANDOM OPENING EVENT =================
  else if (state.phase === "cast_reveal") {
    const op = state.openingEvent;
    const opCard = op ? `
      <div class="opening-card opening-${op.tier || "normal"}">
        <div class="opening-head">
          <span class="opening-title">${op.icon} 本週隨機開局：${op.title}</span>
          <span class="opening-badge">${op.tier === "disaster" ? "⚠️ 地獄難度" : (op.tier === "lucky" ? "✨ 好運加成" : (op.tier === "tough" ? "🌧️ 逆風起手" : "🎲 特色起手"))}</span>
        </div>
        <p class="opening-desc">${op.desc}</p>
        <div class="opening-stats">
          <span class="stat-mini-chip">⚡ 精力 ${op.stats.energy}</span>
          <span class="stat-mini-chip">🤝 信任 ${op.stats.trust}</span>
          <span class="stat-mini-chip">🌱 成長 ${op.stats.growth}</span>
          <span class="stat-mini-chip">🛡️ 界線 ${op.stats.boundary}</span>
        </div>
      </div>
    ` : "";

    main.innerHTML = `
      ${renderRoleBanner(state)}
      ${opCard}
      <section class="card doodle-frame">
        <div class="step-flow-pill">👥 本週登場夥伴（6 選 3）</div>
        <h2 class="draft-title">這週會遇到這 3 位夥伴</h2>
        <p class="draft-sub">看一眼他們的個性，準備好就出發開演！</p>
        <div class="cast-list" style="margin:12px 0 16px;">
          ${state.castIds.map(id => {
            const n = NPCS[id];
            return `
              <div class="cast-item cast-item-flex" style="background:${n.bg};border-left:4px solid ${n.color};">
                <img src="${n.img}" alt="${n.name}" class="cast-avatar-img" />
                <div>
                  <div class="cast-item-top"><strong>${n.name}</strong>（${n.role}）</div>
                  <div class="cast-item-desc">${n.personality}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <button id="btn-confirm-cast" class="primary-btn" type="button">🏃 出發！進入第 1 天 →</button>
      </section>
    `;
    document.getElementById("btn-confirm-cast").addEventListener("click", handlers.onConfirmCast);
  }

  // ================= 4. STICKMAN + CLEAN CLICK CHOICE SCENE (ZERO MIS-SWIPE) =================
  else if (state.phase === "scene") {
    const sc = state.currentScene;
    const npc = NPCS[state.currentNpcId];
    const ev = state.activeSpecialEvent;

    const debuffBanner = (state.activeDebuffs && state.activeDebuffs.length > 0) ? `
      <div class="debuff-banner">
        ${state.activeDebuffs.map(db => `
          <div><strong>${db.icon} ${db.name}</strong> <span class="debuff-dur-tag">${db.remTurns === -1 ? "常態" : `剩${db.remTurns}回`}</span> — ${db.desc}</div>
        `).join("")}
      </div>
    ` : "";

    const eventBanner = ev ? `
      <div class="random-event-banner ${ev.kind === "forced_only" ? "ev-forced" : (ev.tone === "lucky" ? "ev-lucky" : "ev-unlucky")}">
        <div class="ev-head">${ev.icon} ${ev.title}</div>
        <div class="ev-desc">${ev.desc}</div>
      </div>
    ` : "";

    let badgeHtml = "";
    if (sc.npcExtreme) badgeHtml = `<span class="tag-pill" style="background:#FEE2E2;color:#991B1B;border-color:#EF4444;font-weight:800;">💥 極端危機</span>`;
    else if (sc.exclusiveNpcId) badgeHtml = `<span class="tag-pill" style="background:#FEF3C7;color:#92400E;border-color:#F59E0B;font-weight:800;">⭐ ${npc.name}專屬</span>`;
    else if (sc.requiresExtreme === "pleaser") badgeHtml = `<span class="tag-pill" style="background:#FFEDD5;color:#9A3412;font-weight:800;">🔥 依賴連鎖</span>`;
    else if (sc.requiresExtreme === "cold") badgeHtml = `<span class="tag-pill" style="background:#E0F2FE;color:#075985;font-weight:800;">❄️ 結冰連鎖</span>`;

    const formattedTitle = formatNpcText(sc.title, npc.name);
    const formattedDesc = formatNpcText(sc.desc, npc.name);
    const comicQuote = extractComicBubble(formattedDesc, formattedTitle);
    const letters = ["A", "B", "C", "D", "E", "F", "G"];

    const choicesHtml = state.currentChoices.map((ch, idx) => {
      const locked = state.lockedChoiceIdx !== null && state.lockedChoiceIdx !== idx;
      const txt = formatNpcText(ch.text, npc.name);
      return `
        <button type="button" class="choice-card-btn ${locked ? "choice-locked" : ""}" data-choice-idx="${idx}" data-choice-type="${ch.type || "joke"}" ${locked ? "disabled" : ""}>
          <span class="choice-letter">${letters[idx] || (idx + 1)}</span>
          <span class="choice-body-txt">${locked ? "🔒 本關鎖定（請選另一個回應）" : txt}</span>
        </button>
      `;
    }).join("");

    main.innerHTML = `
      ${renderRoleBanner(state)}
      ${debuffBanner}
      ${eventBanner}
      <section class="swipe-arena doodle-frame" style="--npc-color:${npc.color};--npc-bg:${npc.bg};">
        <div class="arena-top-bar">
          <span class="arena-npc-pill" style="background:${npc.bg};color:${npc.color};border-color:${npc.color}55;">
            ${npc.avatar} <strong>${npc.name}</strong>・${npc.role}
          </span>
          <span class="arena-meta">${badgeHtml} <span class="time-pill">${sc.day}</span></span>
        </div>

        <div class="stickman-canvas-wrap">
          <canvas id="stickman-stage" class="stickman-canvas"></canvas>
        </div>

        <div class="scene-prompt-card">
          <div class="comic-title">${formattedTitle}</div>
          <div class="comic-bubble">${comicQuote}</div>
        </div>

        <div class="choice-list-clean" role="group" aria-label="請選擇你的回應">
          ${choicesHtml}
        </div>
      </section>
    `;

    const stickCtrl = mountStickmanStage(document.getElementById("stickman-stage"), {
      sceneId: sc.id,
      title: formattedTitle,
      category: sc.category,
      npcId: state.currentNpcId,
      sceneTag: sc.sceneTag,
      isExtreme: Boolean(sc.npcExtreme || sc.requiresExtreme)
    });

    main.querySelectorAll("button[data-choice-idx]:not([disabled])").forEach(btn => {
      btn.addEventListener("mouseenter", () => stickCtrl.setPreviewType(btn.dataset.choiceType));
      btn.addEventListener("mouseleave", () => stickCtrl.setPreviewType(null));
      btn.addEventListener("click", () => handlers.onChoose(Number(btn.dataset.choiceIdx)));
    });
  }

  // ================= 5. SLAPSTICK OUTCOME FEEDBACK =================
  else if (state.phase === "feedback") {
    const fb = state.lastFeedback;
    const npc = fb.npc;
    const sc = state.currentScene;

    main.innerHTML = `
      ${renderRoleBanner(state)}
      <section class="card doodle-frame">
        <div class="fb-header">
          <span class="scene-tag">🎬 現場演出結果</span>
          <span class="time-pill">${sc.day}</span>
        </div>

        <div class="stickman-canvas-wrap" style="margin-bottom:10px;">
          <canvas id="stickman-outcome-stage" class="stickman-canvas"></canvas>
        </div>

        ${fb.earlyEndWarning ? `<div class="extreme-alert-box" style="background:#FEF2F2;border-color:#DC2626;color:#991B1B;">${fb.earlyEndWarning}</div>` : ""}
        ${fb.extremeWarning ? `<div class="extreme-alert-box">${fb.extremeWarning}</div>` : ""}

        <div class="comic-result-bubble" style="background:${npc.bg};border-left:4px solid ${npc.color};">
          <strong>${npc.name}：</strong>${fb.npcReaction}
        </div>
        <p class="result-one-liner">⚡ ${fb.short}</p>

        <div class="hud-peek-hint">👇 想看加減分數字？點最下方「📊 數值與本回合加減」</div>
        <button id="btn-next" class="primary-btn" type="button">
          ${state.earlyEndingId ? "⚡ 立即揭曉提前結局 →" : (state.slot >= TOTAL_TURNS ? (state.gameMode === "dlc1" ? "揭曉 1–100% 同步率 →" : "揭曉我的團隊結局 →") : "下一天 →")}
        </button>
      </section>
    `;

    mountStickmanStage(document.getElementById("stickman-outcome-stage"), {
      sceneId: sc.id,
      title: formatNpcText(sc.title, npc.name),
      category: sc.category,
      npcId: state.currentNpcId,
      sceneTag: sc.sceneTag,
      isExtreme: Boolean(sc.npcExtreme || sc.requiresExtreme),
      initialOutcome: fb.choiceType || "empower"
    });
    document.getElementById("btn-next").addEventListener("click", handlers.onNext);
  }

  // ================= 6. RESULT SCREEN (BASE & DLC 1) =================
  else if (state.phase === "result") {
    const end = state.ending;
    const isDlc1 = state.gameMode === "dlc1" && state.dlc1Sync;

    let syncHero = "";
    if (isDlc1) {
      const s = state.dlc1Sync;
      const r = state.selectedRole;
      const cmpRow = (lbl, actual, tgt) => {
        let note = `差距 ${Math.abs(actual - tgt)}`;
        if (tgt >= 68 && actual >= tgt) note = "✨ 超標達陣";
        else if (tgt <= 28 && actual <= tgt) note = "✨ 完美到位";
        else if (Math.abs(actual - tgt) <= 3) note = "✅ 精準命中";
        return `
          <div class="cmp-row">
            <span>${lbl}</span>
            <span>實際 <strong>${actual}</strong> vs 目標 <strong>${tgt}</strong>（${note}）</span>
          </div>
        `;
      };
      const tierCls = `sync-tier-${(s.tier || "b").toLowerCase()}`;
      syncHero = `
        <div class="sync-hero-box ${tierCls}">
          <div class="sync-label">🎭 角色扮演評分｜扮演目標：${r.emoji} ${r.title}</div>
          ${s.badgeTag ? `<div class="sync-badge-pill">${s.badgeTag}</div>` : ""}
          <div class="sync-pct">${s.pct}%</div>
          <div class="sync-grade">${s.grade}</div>
          <p class="sync-comment">${s.comment}</p>
          <div class="sync-breakdown-line">
            劇本命中 <strong>${s.hits}/${s.total}</strong> 題｜結局 <strong>${s.endedOnTarget ? "✅ 精準對中" : "❌ 演成別的結局"}</strong>
          </div>
          <div class="cmp-grid">
            ${cmpRow("⚡ 精力", state.energy, s.target.energy)}
            ${cmpRow("🤝 信任", state.trust, s.target.trust)}
            ${cmpRow("🌱 成長", state.growth, s.target.growth)}
            ${cmpRow("🛡️ 界線", state.boundary, s.target.boundary)}
          </div>
        </div>
      `;
    }

    const npcQuotesHtml = state.castIds.map(id => {
      const n = NPCS[id];
      const nst = state.npcState[id];
      let q = n.endingQuotes.neutral;
      if (end.id === "speedrun_tapper" && n.endingQuotes.speedrun) q = n.endingQuotes.speedrun;
      else if (nst.dep >= 2) q = n.endingQuotes.dep;
      else if (nst.growth >= 2) q = n.endingQuotes.growth;
      else if (nst.bond <= -6) q = n.endingQuotes.cold;
      return `
        <div class="npc-quote-row" style="background:${n.bg};border-left:4px solid ${n.color};">
          <img src="${n.img}" alt="${n.name}" class="react-avatar-img" />
          <div><strong>${n.name}（${n.role}）</strong><p>${q}</p></div>
        </div>
      `;
    }).join("");

    main.innerHTML = `
      <section class="card result-card doodle-frame">
        ${(state.newlyUnlockedAchievements && state.newlyUnlockedAchievements.length > 0) ? `
          <div class="new-ach-banner">
            <div class="new-ach-head">🏅 解鎖新彩蛋成就！</div>
            <div class="new-ach-list">
              ${state.newlyUnlockedAchievements.map(a => `<span class="new-ach-pill">${a.emoji} ${a.title}</span>`).join("")}
            </div>
            <button type="button" id="btn-view-ach-now" class="new-ach-btn">點此查看彩蛋成就欄 →</button>
          </div>
        ` : ""}
        ${syncHero}
        ${state.earlyEndingId ? `<div class="tag-pill" style="background:#FEE2E2;color:#991B1B;border:1.5px solid #DC2626;font-weight:800;margin-bottom:8px;display:inline-block;">⚡ 第 ${state.earlyEndingDay} 天觸發極端提前結局</div>` : ""}
        <div class="stickman-canvas-wrap ending-stickman-wrap">
          <canvas id="stickman-ending-stage" class="stickman-canvas ending-stickman-canvas"></canvas>
        </div>
        <div class="ending-badge">${end.emoji} ${end.badge}</div>
        <h2 class="ending-title">${end.title}</h2>
        <p class="ending-sub">${end.subtitle}</p>
        ${end.humorQuote ? `
          <div class="ending-humor-quote ${end.quoteTone === "praise" ? "quote-praise" : "quote-roast"}">
            <span class="quote-tag">${end.quoteTone === "praise" ? "🌟 專屬評價" : "🔥 專屬評價"}</span>
            <p>「${end.humorQuote}」</p>
          </div>
        ` : ""}

        <div class="radar-wrap">${buildRadarSvg(state.energy, state.trust, state.growth, state.boundary)}</div>

        <div class="result-box"><h4>📋 本週側寫</h4><p>${end.summary}</p></div>
        <div class="result-box result-takeaway"><h4>💡 延伸思考</h4><p>${end.takeaway}</p></div>

        <div class="result-box">
          <h4>💬 這週 3 位夥伴對你的悄悄話</h4>
          <div class="npc-quotes-list">${npcQuotesHtml}</div>
        </div>

        ${(() => {
          const cnt = getMainUnlockedCount();
          const allOpen = isAllEndingsUnlocked();
          if (cnt >= 3 && !allOpen) {
            return `
              <div class="result-unlock-box">
                <div class="result-unlock-head">🔓 已累積解鎖 <strong>${cnt}/${ENDINGS.length}</strong> 種結局！</div>
                <p class="result-unlock-desc">懶得慢慢刷了嗎？你可以選擇直接開啟並查看所有 12 種結局（<strong>開啟後不可逆</strong>）。</p>
                <button type="button" id="btn-res-unlock-step1" class="gal-unlock-btn">直接開啟全部結局（不可逆）</button>
                <div id="res-unlock-confirm" class="gal-unlock-confirm hidden">
                  <span>⚠️ 確認要永久開啟全部 12 個結局嗎？開啟後無法恢復上鎖狀態！</span>
                  <div class="gal-unlock-confirm-btns">
                    <button type="button" id="btn-res-unlock-yes" class="gal-unlock-btn-danger">確認永久開啟</button>
                    <button type="button" id="btn-res-unlock-no" class="gal-unlock-btn-cancel">先不要</button>
                  </div>
                </div>
              </div>
            `;
          }
          if (allOpen) {
            return `
              <div class="result-unlock-box result-unlock-done">
                <button type="button" id="btn-res-open-gallery" class="secondary-btn" style="width:100%;">📖 已永久開啟全部 12 結局｜點此瀏覽完整圖鑑</button>
              </div>
            `;
          }
          return "";
        })()}

        <div class="result-actions">
          <button id="btn-share-card" class="primary-btn share-hero-btn" type="button">📸 產生結局分享圖（含 QR Code）</button>
          <button id="btn-copy" class="secondary-btn" type="button">📋 複製文字結果與網址</button>
          <button id="btn-replay" class="secondary-btn" type="button">🔄 再玩一局</button>
          <button id="btn-home" class="secondary-btn" type="button">🏠 返回模式選擇</button>
        </div>
      </section>
    `;
    mountEndingStickman(document.getElementById("stickman-ending-stage"), end.endingAnimId || end.id);
    const shareBtn = document.getElementById("btn-share-card");
    if (shareBtn && handlers.onOpenShareCard) shareBtn.addEventListener("click", handlers.onOpenShareCard);
    document.getElementById("btn-copy").addEventListener("click", handlers.onCopy);
    document.getElementById("btn-replay").addEventListener("click", () => handlers.onStartMode(state.gameMode));
    document.getElementById("btn-home").addEventListener("click", handlers.onBackCover);
    const rs1 = document.getElementById("btn-res-unlock-step1");
    const rcf = document.getElementById("res-unlock-confirm");
    const ryes = document.getElementById("btn-res-unlock-yes");
    const rno = document.getElementById("btn-res-unlock-no");
    if (rs1 && rcf) rs1.addEventListener("click", () => { rs1.classList.add("hidden"); rcf.classList.remove("hidden"); });
    if (rno && rs1 && rcf) rno.addEventListener("click", () => { rcf.classList.add("hidden"); rs1.classList.remove("hidden"); });
    if (ryes && handlers.onUnlockAllEndings) ryes.addEventListener("click", handlers.onUnlockAllEndings);
    const openGal = document.getElementById("btn-res-open-gallery");
    if (openGal && handlers.onOpenGallery) openGal.addEventListener("click", handlers.onOpenGallery);
    const viewAchBtn = document.getElementById("btn-view-ach-now");
    if (viewAchBtn && handlers.onOpenAchievements) viewAchBtn.addEventListener("click", handlers.onOpenAchievements);
  }

  renderBottomHud(state, handlers);
}
