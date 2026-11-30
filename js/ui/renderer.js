import { CARDS } from "../data/cards.js";
import { NPCS } from "../data/npcs.js";
import { ENDINGS } from "../data/endings.js";
import { CARD_TYPES, DLC_DECK_CARDS } from "../data/dlc_deck.js";
import { getUnlockedEndings, getMetaProfile } from "../core/storage.js";
import { TOTAL_TURNS, formatNpcText } from "../core/engine.js";
import { computeDlc2CardOutcome, getCardDisplayName, getCardNextName, getCardStars } from "../core/dlc_engine.js";
import { buildRadarSvg } from "./radar.js";
import { renderSceneDoodle, getMoodBadge } from "./doodle.js";

const COVER_IMG = "assets/cover.jpg";
const LETTERS = ["A", "B", "C", "D", "E", "F", "★"];

export function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
}

export function updateTopBadges() {
  const countEl = document.getElementById("gallery-count");
  if (countEl) countEl.textContent = `${getUnlockedEndings().length}/${ENDINGS.length}`;
  const ptsEl = document.getElementById("meta-points-badge");
  if (ptsEl) ptsEl.textContent = getMetaProfile().points;
}

export function renderGalleryModal() {
  const unlocked = new Set(getUnlockedEndings());
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = ENDINGS.map(e => {
    const open = unlocked.has(e.id);
    return `
      <div class="gallery-item ${open ? "" : "locked"}">
        <div class="gallery-name">${open ? e.emoji : "🔒"} ${open ? e.title : "尚未解鎖"}</div>
        <div class="gallery-sub">${open ? e.subtitle : "嘗試不同玩法或 DLC 模式來解鎖！"}</div>
      </div>
    `;
  }).join("");
}

export function renderWorkshopModal(handlers) {
  const meta = getMetaProfile();
  const body = document.getElementById("workshop-body");
  const ptsSpan = document.getElementById("workshop-pts");
  if (ptsSpan) ptsSpan.textContent = meta.points;

  body.innerHTML = DLC_DECK_CARDS.map(c => {
    const ct = CARD_TYPES[c.type];
    const mod = (meta.cardMods && meta.cardMods[c.id]) || { energy: 0, trust: 0, growth: 0, boundary: 0 };
    const statRow = (key, label) => {
      const baseVal = c.base[key];
      const delta = mod[key] || 0;
      const cur = baseVal + delta;
      return `
        <div class="ws-stat">
          <span class="ws-stat-lbl">${label} <strong>${cur > 0 ? "+" + cur : cur}</strong>${delta !== 0 ? `<em class="ws-delta">(${delta > 0 ? "+" + delta : delta})</em>` : ""}</span>
          <span class="ws-btns">
            <button type="button" class="ws-btn" data-ws-card="${c.id}" data-ws-stat="${key}" data-ws-dir="-1" ${delta <= -4 ? "disabled" : ""}>−</button>
            <button type="button" class="ws-btn" data-ws-card="${c.id}" data-ws-stat="${key}" data-ws-dir="1" ${(delta >= 4 || meta.points <= 0) ? "disabled" : ""}>+</button>
          </span>
        </div>
      `;
    };
    return `
      <div class="ws-card" style="border-left:4px solid ${ct.color};">
        <div class="ws-card-head">
          <span><strong>${c.icon} ${c.name}</strong>${c.roleOnly ? ` <em class="sig-pill">🌟專屬</em>` : ""}</span>
          <span class="ws-type-pill" style="background:${ct.bg};color:${ct.color};">${ct.icon} ${ct.label}</span>
        </div>
        <div class="ws-grid">
          ${statRow("energy", "⚡精力")}
          ${statRow("trust", "🤝信任")}
          ${statRow("growth", "🌱成長")}
          ${statRow("boundary", "🛡️界線")}
        </div>
      </div>
    `;
  }).join("");

  body.querySelectorAll("button[data-ws-card]").forEach(btn => {
    btn.addEventListener("click", () => {
      handlers.onAdjustMetaCard(btn.dataset.wsCard, btn.dataset.wsStat, Number(btn.dataset.wsDir));
    });
  });
}

function renderBottomHud(state, handlers) {
  const hud = document.getElementById("bottom-hud");
  const inPlay = ["draft", "scene", "feedback", "dlc2_scene", "dlc2_feedback", "dlc2_upgrade"].includes(state.phase);
  hud.classList.toggle("hidden", !inPlay);
  if (!inPlay) return;

  const lowCls = state.energy <= 28 ? "low" : "";
  const expanded = state.hudExpanded;
  const d = state.lastDeltas;
  const showDelta = (state.phase === "feedback" || state.phase === "dlc2_feedback") && d;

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
    ? `<div class="hud-debuff-row">${state.activeDebuffs.map(db => `<span class="debuff-mini-pill">${db.icon} ${db.name}（${db.remTurns === -1 ? "常態" : `剩${db.remTurns}回合`}）</span>`).join("")}</div>`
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

function renderHandTray(state, handlers) {
  const tray = document.getElementById("hand-tray");
  const showTray = (state.phase === "scene" || state.phase === "feedback") && state.heldCards.length > 0;
  tray.classList.toggle("hidden", !showTray);
  if (!showTray) return;

  const armedCard = state.heldCards.find(c => c.id === state.armedCardId);
  tray.innerHTML = `
    <div class="hand-label">
      <span>🃏 已裝備心法／道具（點擊主動道具於本關啟用）</span>
      <span class="armed-tag">${armedCard ? `✨ 已啟用：${armedCard.name}` : ""}</span>
    </div>
    <div class="hand-list">
      ${state.heldCards.map(c => {
        if (c.kind === "passive") {
          return `
            <div class="mini-card">
              <div class="mini-card-top"><span>${c.icon} ${c.name}</span><span class="mini-badge">常駐</span></div>
              <div class="mini-card-sub">${c.desc}</div>
            </div>
          `;
        }
        const left = state.activeUses[c.id] || 0;
        const isArmed = state.armedCardId === c.id;
        const disabled = left <= 0 || state.phase !== "scene" || (c.id === "card_reroll_mind" && state.isForcedOnly);
        const cls = left <= 0 ? "mini-card active-spent" : (isArmed ? "mini-card active-ready active-armed" : "mini-card active-ready");
        const status = left <= 0 ? "已用完" : (isArmed ? "已啟用" : `剩 ${left} 次`);
        return `
          <button type="button" class="${cls}" data-card-id="${c.id}" ${disabled ? "disabled" : ""}>
            <div class="mini-card-top"><span>${c.icon} ${c.name}</span><span class="mini-badge">${status}</span></div>
            <div class="mini-card-sub">${c.desc}</div>
          </button>
        `;
      }).join("")}
    </div>
  `;
  tray.querySelectorAll("button[data-card-id]").forEach(btn => {
    btn.addEventListener("click", () => handlers.onToggleCard(btn.dataset.cardId));
  });
}

function renderRoleBanner(state) {
  if (!state.selectedRole) return "";
  const r = state.selectedRole;
  if (state.gameMode === "dlc1") {
    return `
      <div class="role-mission-bar">
        <div><strong>🎭 扮演任務：${r.emoji} ${r.title}</strong></div>
        <div class="role-mission-sub">${r.playTip}</div>
      </div>
    `;
  }
  if (state.gameMode === "dlc2") {
    return `
      <div class="role-mission-bar role-dlc2-bar">
        <div><strong>🃏 出戰角色：${r.emoji} ${r.title}</strong>（牌庫 ${state.dlc2Deck.length} 張）</div>
        <div class="role-mission-sub">🟢 ${r.dlc2.buffDesc} ｜ 🔴 ${r.dlc2.debuffDesc}</div>
      </div>
    `;
  }
  return "";
}

export function renderApp(state, handlers) {
  const progressBar = document.getElementById("top-progress");
  const inPlay = !["cover", "result", "dlc2_result"].includes(state.phase);
  progressBar.classList.toggle("hidden", !inPlay);
  if (inPlay) {
    const modeLabel = state.gameMode === "dlc1" ? "🎭 DLC1 角色扮演" : (state.gameMode === "dlc2" ? "🃏 DLC2 策略卡牌" : "🎮 本體版");
    progressBar.innerHTML = `
      <span class="turn-pill">${modeLabel}｜第 ${state.slot} / ${TOTAL_TURNS} 天</span>
      <span class="time-pill">${state.currentScene ? state.currentScene.day : "準備階段"}</span>
    `;
  }

  const main = document.getElementById("main-view");

  // ================= 1. COVER HUB (4-TAB VISUAL LOBBY) =================
  if (state.phase === "cover") {
    const tab = state.coverTab || "modes";
    const sub = state.itemGallerySub || "base";
    const tabBar = `
      <nav class="lobby-tabs" role="tablist" aria-label="遊戲導覽分頁">
        <button type="button" class="lobby-tab ${tab === "modes" ? "active" : ""}" data-cover-tab="modes">
          <span class="tab-ico">🎮</span><span>模式選擇</span>
        </button>
        <button type="button" class="lobby-tab ${tab === "intro" ? "active" : ""}" data-cover-tab="intro">
          <span class="tab-ico">📖</span><span>遊戲介紹</span>
        </button>
        <button type="button" class="lobby-tab ${tab === "npcs" ? "active" : ""}" data-cover-tab="npcs">
          <span class="tab-ico">👥</span><span>角色介紹</span>
        </button>
        <button type="button" class="lobby-tab ${tab === "items" ? "active" : ""}" data-cover-tab="items">
          <span class="tab-ico">🃏</span><span>道具圖鑑</span>
        </button>
      </nav>
    `;

    let tabContent = "";
    if (tab === "modes") {
      tabContent = `
        <section class="card cover-card doodle-frame">
          <div class="hero-compact">
            <div class="cover-hero-wrap">
              <img src="${COVER_IMG}" alt="善意過量兒童塗鴉主視覺" class="cover-hero-img" />
            </div>
            <div>
              <div class="cover-pill">🖍️ 120 題校園互動測驗</div>
              <h1 class="cover-title">善意過量：你是不是濫好人？</h1>
              <p class="cover-sub">挑一種模式，展開 7 天大學生存實測！</p>
            </div>
          </div>

          <div class="mode-hub">
            <button id="btn-mode-base" type="button" class="mode-btn mode-base">
              <div class="mode-btn-head">
                <span>🎮 本體版｜自由心理測驗</span>
                <span class="mode-tag">新手必玩</span>
              </div>
              <p>照直覺選回應，測出你的 12 種團隊助人原型！</p>
              <div class="mode-pills-row">
                <span class="mode-mini-pill">📚 120 題情境</span>
                <span class="mode-mini-pill">💥 角色專屬危機</span>
                <span class="mode-mini-pill">⚡ 可觸發提前結局</span>
              </div>
            </button>

            <button id="btn-mode-dlc1" type="button" class="mode-btn mode-dlc1">
              <div class="mode-btn-head">
                <span>🎭 DLC 1｜角色扮演挑戰</span>
                <span class="mode-tag dlc1-tag">1–100% 評分</span>
              </div>
              <p>隨機抽 1 位人格劇本入戲扮演，結算看你破沒破功！</p>
              <div class="mode-pills-row">
                <span class="mode-mini-pill">🎲 12 選 3 角色</span>
                <span class="mode-mini-pill">🎯 同步率大考驗</span>
              </div>
            </button>

            <button id="btn-mode-dlc2" type="button" class="mode-btn mode-dlc2">
              <div class="mode-btn-head">
                <span>🃏 DLC 2｜策略卡牌挑戰</span>
                <span class="mode-tag dlc2-tag">搞笑水牌 × 進化</span>
              </div>
              <p>出牌應對校園危機！每回合必配 1–2 張搞笑水牌，打完鎖 3 回合。</p>
              <div class="mode-pills-row">
                <span class="mode-mini-pill">🃏 36 張三階進化卡</span>
                <span class="mode-mini-pill">🙂 必配搞笑水牌</span>
                <span class="mode-mini-pill">🛠️ 局外自訂加減分</span>
              </div>
            </button>
          </div>
        </section>
      `;
    } else if (tab === "intro") {
      tabContent = `
        <section class="card doodle-frame">
          <div class="cover-pill">📖 30 秒看懂怎麼玩</div>
          <h2 class="draft-title">三步驟玩懂《善意過量》</h2>

          <div class="intro-steps">
            <div class="intro-step-card">
              <div class="intro-step-ico">📅</div>
              <div>
                <h3>① 7 天校園突發劇本</h3>
                <p>每局隨機抽出 3 位夥伴登場，從 120 題（60 共用＋60 角色專屬）展開一週挑戰。</p>
              </div>
            </div>

            <div class="intro-step-card">
              <div class="intro-step-ico">📊</div>
              <div>
                <h3>② 守住 4 項核心指標</h3>
                <p>每個決定都會牽動 4 項數值，別顧著討好別人卻把自己榨乾！</p>
                <div class="stat-chip-row">
                  <span class="stat-mini-chip">⚡ 精力</span>
                  <span class="stat-mini-chip">🤝 信任</span>
                  <span class="stat-mini-chip">🌱 對方成長</span>
                  <span class="stat-mini-chip">🛡️ 自我界線</span>
                </div>
              </div>
            </div>

            <div class="intro-step-card">
              <div class="intro-step-ico">🏆</div>
              <div>
                <h3>③ 解鎖 12 種團隊人格結局</h3>
                <p>遇到「💥 極端危機」選錯路線可能提前結束！也能挑戰 DLC 1 演技評分與 DLC 2 卡牌模式。</p>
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

          <button type="button" class="primary-btn" id="btn-go-modes">🚀 看懂了！馬上選模式開玩 →</button>
        </section>
      `;
    } else if (tab === "npcs") {
      const expandedId = state.expandedNpcId || null;
      tabContent = `
        <section class="card doodle-frame">
          <div class="cover-pill">👥 6 位手繪夥伴（每局 6 選 3 登場）</div>
          <h2 class="draft-title">點擊角色看相處秘訣</h2>
          <p class="draft-sub">每位夥伴都有 10 題專屬劇情（含 3 題極端危機）！</p>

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

          <button type="button" class="primary-btn" id="btn-go-modes" style="margin-top:14px;">🎮 前往選擇模式開局 →</button>
        </section>
      `;
    } else {
      const cardsHtml = sub === "base"
        ? CARDS.map(c => `
            <div class="item-mini-card">
              <div class="item-mini-head">
                <span class="item-mini-title">${c.icon} ${c.name}</span>
                <span class="draft-tag ${c.kind === "active" ? "active" : ""}">${c.kind === "active" ? "主動" : "常駐"}</span>
              </div>
              <p class="item-mini-desc">${c.desc}</p>
            </div>
          `).join("")
        : DLC_DECK_CARDS.map(c => {
            const ct = CARD_TYPES[c.type] || { icon: "🃏", label: "卡牌", color: "#2F4154", bg: "#EEE" };
            return `
              <div class="item-mini-card" style="border-left:4px solid ${ct.color};">
                <div class="item-mini-head">
                  <span class="item-mini-title">${c.icon} ${c.name}</span>
                  <span class="ws-type-pill" style="background:${ct.bg};color:${ct.color};">${c.roleOnly ? "🌟專屬" : ct.label}</span>
                </div>
                <p class="item-mini-desc">${c.desc}</p>
              </div>
            `;
          }).join("");

      tabContent = `
        <section class="card doodle-frame">
          <div class="cover-pill">🃏 道具與卡牌圖鑑</div>
          <h2 class="draft-title">先逛逛有哪些好物與搞笑水牌</h2>

          <div class="sub-pill-bar">
            <button type="button" class="sub-pill ${sub === "base" ? "active" : ""}" data-item-sub="base">🎒 本體／DLC1 道具（${CARDS.length}張）</button>
            <button type="button" class="sub-pill ${sub === "dlc2" ? "active" : ""}" data-item-sub="dlc2">🃏 DLC 2 卡牌（${DLC_DECK_CARDS.length}張）</button>
          </div>

          <div class="item-gallery-grid">
            ${cardsHtml}
          </div>

          <button type="button" class="primary-btn" id="btn-go-modes" style="margin-top:14px;">🎮 前往選擇模式開局 →</button>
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
    main.querySelectorAll("button[data-item-sub]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onSwitchItemTab(btn.dataset.itemSub));
    });
    const goModes = document.getElementById("btn-go-modes");
    if (goModes) goModes.addEventListener("click", () => handlers.onSwitchCoverTab("modes"));
    const bBase = document.getElementById("btn-mode-base");
    if (bBase) bBase.addEventListener("click", () => handlers.onStartMode("base"));
    const bDlc1 = document.getElementById("btn-mode-dlc1");
    if (bDlc1) bDlc1.addEventListener("click", () => handlers.onStartMode("dlc1"));
    const bDlc2 = document.getElementById("btn-mode-dlc2");
    if (bDlc2) bDlc2.addEventListener("click", () => handlers.onStartMode("dlc2"));
  }

  // ================= 2. DLC ROLE PICKER (12 選 3) =================
  else if (state.phase === "role_pick") {
    const isDlc2 = state.gameMode === "dlc2";
    main.innerHTML = `
      <section class="card doodle-frame">
        <div class="step-flow-pill">🎭 步驟 1｜角色挑選（12 選 3）</div>
        <h2 class="draft-title">挑 1 位本局要扮演的角色</h2>
        <p class="draft-sub">
          ${isDlc2 ? "點選即可領取該角色的專屬強化與招牌卡！" : "照角色特質做選擇，最後結算 1～100% 同步率！"}
        </p>
        <div class="role-pick-list">
          ${state.roleOptions.map(r => `
            <button type="button" class="role-pick-card" data-pick-role="${r.id}">
              <div class="role-pick-head">
                <span class="role-pick-name">${r.emoji} ${r.title}</span>
                <span class="draft-tag">${r.badge}</span>
              </div>
              <p class="role-pick-traits">${r.traits}</p>
              ${isDlc2 ? `
                <div class="role-dlc2-mods">
                  ${(() => {
                    const sig = DLC_DECK_CARDS.find(c => c.roleOnly === r.id);
                    return sig ? `<div class="mod-line mod-sig">🌟 專屬卡：${sig.icon} ${sig.name}</div>` : "";
                  })()}
                  <div class="mod-line mod-buff">🟢 ${r.dlc2.buffDesc}</div>
                  <div class="mod-line mod-debuff">🔴 ${r.dlc2.debuffDesc}</div>
                </div>
              ` : `
                <div class="role-dlc1-tip">🎯 ${r.playTip}</div>
              `}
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

  // ================= 2.5 CAST REVEAL (DEDICATED PARTNER + OPENING EVENT PAGE) =================
  else if (state.phase === "cast_reveal") {
    const isDlc2 = state.gameMode === "dlc2";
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
        <div class="step-flow-pill">👥 ${isDlc2 ? "開局預告" : "步驟 1 / 2"}｜本週登場夥伴（6 選 3）</div>
        <h2 class="draft-title">這週會遇到這 3 位夥伴</h2>
        <p class="draft-sub">先瞄一眼他們的個性，等一下應對更順手！</p>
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
        <button id="btn-confirm-cast" class="primary-btn" type="button">
          ${isDlc2 ? "🃏 認識好了！進入第 1 天出牌 →" : "🎒 認識好了！前往挑選道具 →"}
        </button>
      </section>
    `;
    document.getElementById("btn-confirm-cast").addEventListener("click", handlers.onConfirmCast);
  }

  // ================= 3. BASE & DLC 1 DRAFT (PURE ITEM SELECTION PAGE) =================
  else if (state.phase === "draft") {
    main.innerHTML = `
      ${renderRoleBanner(state)}
      <section class="card doodle-frame">
        <div class="step-flow-pill">🎒 ${state.slot === 1 ? "步驟 2 / 2｜起手道具選擇" : "週中補給｜新增道具"}</div>
        <h2 class="draft-title">🃏 ${state.draftTitle}</h2>
        <p class="draft-sub">${state.draftSub}</p>
        <div class="draft-cards">
          ${state.draftOptions.map(c => `
            <button type="button" class="draft-card" data-pick-card="${c.id}">
              <div class="draft-card-head">
                <span class="draft-card-name">${c.icon} ${c.name}</span>
                <span class="draft-tag ${c.kind === "active" ? "active" : ""}">${c.tag}</span>
              </div>
              <p class="draft-desc">${c.desc}</p>
            </button>
          `).join("")}
        </div>
      </section>
    `;
    main.querySelectorAll("button[data-pick-card]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onPickCard(btn.dataset.pickCard));
    });
  }

  // ================= 4. BASE & DLC 1 SCENE =================
  else if (state.phase === "scene") {
    const sc = state.currentScene;
    const npc = NPCS[state.currentNpcId];
    const ev = state.activeSpecialEvent;
    const mood = getMoodBadge(sc, ev);

    const eventBanner = ev ? `
      <div class="random-event-banner ${ev.kind === "forced_only" ? "ev-forced" : (ev.tone === "lucky" ? "ev-lucky" : "ev-unlucky")}">
        <div class="ev-head">${ev.icon} ${ev.title}</div>
        <div class="ev-desc">${ev.desc}</div>
      </div>
    ` : "";

    let chainBanner = "";
    if (sc.requiresExtreme === "pleaser") chainBanner = `<div class="chain-banner chain-extreme-hot">🔥 極端濫好人連鎖觸發：${sc.chainHint}</div>`;
    else if (sc.requiresExtreme === "cold") chainBanner = `<div class="chain-banner chain-extreme-cold">❄️ 極端翻臉連鎖觸發：${sc.chainHint}</div>`;
    else if (sc.requiresNpcDep || sc.requiresNpcGrowth) chainBanner = `<div class="chain-banner">🔗 因果連鎖觸發：${formatNpcText(sc.chainHint, npc.name)}</div>`;

    let actionHint = `👇 你當下閃過 ${state.currentChoices.length} 個回應念頭（請點選一個）`;
    if (state.isForcedOnly) actionHint = "🚨 特殊狀況鎖定：本關僅能從以下特殊選項中抉擇！";
    else if (state.rolledCount <= 2) actionHint = `😵 腦袋有點卡住，只想到 ${state.currentChoices.length} 個回應`;
    else if (state.rolledCount >= 6) actionHint = `✨ 靈感大爆發！一口氣想到 ${state.currentChoices.length} 種回應`;

    const debuffBanner = (state.activeDebuffs && state.activeDebuffs.length > 0) ? `
      <div class="debuff-banner">
        ${state.activeDebuffs.map(db => `
          <div><strong>${db.icon} 狀態：${db.name}</strong> <span class="debuff-dur-tag">${db.remTurns === -1 ? "常態至週末" : `剩 ${db.remTurns} 回合`}</span></div>
          <div class="debuff-banner-desc">${db.desc}</div>
        `).join("")}
      </div>
    ` : "";

    main.innerHTML = `
      ${renderRoleBanner(state)}
      ${debuffBanner}
      ${eventBanner}
      <section class="story-panel doodle-frame" style="--npc-color:${npc.color};--npc-bg:${npc.bg};">
        <div class="story-header">
          <div class="npc-badge-row">
            <div class="npc-portrait-wrap">
              <img src="${npc.img}" alt="${npc.name}" class="npc-portrait-img" />
              <span class="mood-sticker">${mood}</span>
            </div>
            <div class="npc-header-text">
              <div class="npc-name-line">${npc.name} <span class="npc-role-pill">${npc.role}</span></div>
              <div class="scene-meta-line">${sc.day} ｜ ${sc.tag}</div>
              <div class="npc-persona-inline">💬 ${npc.personality}</div>
            </div>
          </div>
        </div>
        <div class="doodle-stage">${renderSceneDoodle(sc)}</div>
        <div class="story-body">
          ${chainBanner}
          <h2 class="scene-title">${formatNpcText(sc.title, npc.name)}</h2>
          <div class="scene-desc">${formatNpcText(sc.desc, npc.name)}</div>
        </div>
      </section>

      <div class="action-divider">${actionHint}</div>

      <section class="choices-deck">
        ${state.currentChoices.map((ch, idx) => {
          const isLocked = state.lockedChoiceIdx === idx;
          const letter = state.isForcedOnly ? "!" : (LETTERS[idx] || "★");
          let specialCls = ch.isSpecial === "lucky" ? "choice-lucky" : ((ch.isSpecial === "cursed" || ch.isSpecial === "forced") ? "choice-cursed" : "");
          let probeHtml = "";
          if (state.probeActive && !isLocked) {
            const map = {
              extreme_overhelp: ["probe-warn", "🔍 透視：極端代勞！耗電極重且引爆依賴雪崩"],
              overhelp: ["probe-warn", "🔍 透視：短期加信任，但耗電且製造依賴"],
              empower: ["probe-good", "🔍 透視：前期較花時間，但促進成長開啟正向連鎖"],
              conditional: ["probe-good", "🔍 透視：講明公平條件，兼顧界線與效率"],
              deflect: ["probe-neutral", "🔍 透視：省電安全下莊，關係平淡"],
              refuse: ["probe-warn", "🔍 透視：省電守底線，可能扣短期信任"],
              extreme_refuse: ["probe-warn", "🔍 透視：極端開嗆！超傷信任且引爆關係結冰"],
              joke: ["probe-neutral", "🤪 透視：純搞笑無效回應，幾乎不影響數值"]
            };
            const [pcls, ptxt] = map[ch.type] || ["probe-neutral", ""];
            probeHtml = `<div class="probe-hint ${pcls}">${ptxt}</div>`;
          }
          return `
            <button type="button" class="choice-btn ${specialCls} ${isLocked ? "choice-locked" : ""}" data-choice-idx="${idx}" ${isLocked ? "disabled" : ""}>
              <span class="choice-letter">${isLocked ? "🔒" : letter}</span>
              <span class="choice-content">
                <span class="choice-text">${formatNpcText(ch.text, npc.name)}</span>
                ${isLocked ? `<span class="locked-note">受突發插曲影響，本關無法選這個選項</span>` : ""}
                ${probeHtml}
              </span>
              <span class="choice-arrow">${isLocked ? "" : "›"}</span>
            </button>
          `;
        }).join("")}
      </section>
    `;
    main.querySelectorAll("button[data-choice-idx]:not([disabled])").forEach(btn => {
      btn.addEventListener("click", () => handlers.onChoose(Number(btn.dataset.choiceIdx)));
    });
  }

  // ================= 5. BASE & DLC 1 FEEDBACK =================
  else if (state.phase === "feedback") {
    const fb = state.lastFeedback;
    const npc = fb.npc;

    main.innerHTML = `
      ${renderRoleBanner(state)}
      <section class="card doodle-frame">
        <div class="fb-header">
          <span class="scene-tag">💬 現場後續</span>
          <span class="time-pill">${state.currentScene.day}</span>
        </div>
        ${fb.earlyEndWarning ? `<div class="extreme-alert-box" style="background:#FEF2F2;border-color:#DC2626;color:#991B1B;">${fb.earlyEndWarning}</div>` : ""}
        ${fb.extremeWarning ? `<div class="extreme-alert-box">${fb.extremeWarning}</div>` : ""}
        <div class="npc-reaction-box npc-reaction-flex" style="background:${npc.bg};border-left:4px solid ${npc.color};">
          <img src="${npc.img}" alt="${npc.name}" class="react-avatar-img" />
          <div>
            <div class="npc-react-title">${npc.name} 的反應</div>
            <p>${fb.npcReaction}</p>
          </div>
        </div>
        <div class="feedback-box">
          <p style="margin:0 0 6px;font-weight:700;color:#2F4154;">⚡ ${fb.short}</p>
          <p style="margin:0;font-size:13px;color:#5A6B7C;">💡 ${fb.long}</p>
        </div>
        <div class="hud-peek-hint">👇 想知道精確加減分？點最下方「📊 數值與本回合加減」展開查看</div>
        <button id="btn-next" class="primary-btn" type="button">
          ${state.earlyEndingId ? "⚡ 立即揭曉提前結局 →" : (state.slot >= TOTAL_TURNS ? (state.gameMode === "dlc1" ? "揭曉 1–100% 同步率 →" : "揭曉我的團隊結局 →") : "下一天 →")}
        </button>
      </section>
    `;
    document.getElementById("btn-next").addEventListener("click", handlers.onNext);
  }

  // ================= 6. DLC 2 ROGUELIKE SCENE (PLAY CARDS FROM HAND!) =================
  else if (state.phase === "dlc2_scene") {
    const sc = state.currentScene;
    const npc = NPCS[state.currentNpcId];
    const catLabelMap = { daily: "宿舍生活", teaching: "學弟教學", report: "分組報告", club: "社團活動", emotion: "深夜情緒" };

    main.innerHTML = `
      ${renderRoleBanner(state)}
      <section class="story-panel doodle-frame" style="--npc-color:${npc.color};--npc-bg:${npc.bg};">
        <div class="story-header">
          <div class="npc-badge-row">
            <div class="npc-portrait-wrap">
              <img src="${npc.img}" alt="${npc.name}" class="npc-portrait-img" />
              <span class="mood-sticker">${getMoodBadge(sc, null)}</span>
            </div>
            <div class="npc-header-text">
              <div class="npc-name-line">${npc.name} <span class="npc-role-pill">情境：${catLabelMap[sc.category] || sc.tag}</span></div>
              <div class="scene-meta-line">${sc.day} ｜ ${sc.tag}</div>
              <div class="npc-persona-inline">💬 ${npc.personality}</div>
            </div>
          </div>
        </div>
        <div class="doodle-stage">${renderSceneDoodle(sc)}</div>
        <div class="story-body">
          <h2 class="scene-title">${formatNpcText(sc.title, npc.name)}</h2>
          <div class="scene-desc">${formatNpcText(sc.desc, npc.name)}</div>
        </div>
      </section>

      ${(() => {
        const playableCount = state.dlc2Hand.filter(c => !sc.sceneTag || !c.validTags || c.validTags.includes(sc.sceneTag)).length;
        const dividerText = playableCount === 0
          ? "🚨 完蛋！手上 4 張牌跟這個情境完全無關，只能硬著頭皮當機或亂回！"
          : "🃏 本回合手牌（請依當下情境與角色個性直覺出牌，出牌後才揭曉結果！）";
        const fallbackHtml = playableCount === 0 ? `
          <div class="fallback-box">
            <div class="fallback-head">😵‍💫 手牌全數無連結！請選擇你的緊急反應：</div>
            <div class="fallback-btns">
              <button type="button" class="choice-btn choice-cursed" data-dlc2-fallback="freeze">
                <span class="choice-letter">!</span>
                <span class="choice-content"><span class="choice-text">😵‍💫 腦袋當機放空一回合（呆住三秒不知道怎麼回）</span></span>
              </button>
              <button type="button" class="choice-btn choice-cursed" data-dlc2-fallback="gibberish">
                <span class="choice-letter">!</span>
                <span class="choice-content"><span class="choice-text">🤪 緊張到已讀亂回（手滑傳了一張超不搭嘎的迷因貼圖）</span></span>
              </button>
            </div>
          </div>
        ` : "";
        return `
          <div class="action-divider">${dividerText}</div>
          ${fallbackHtml}
          <section class="dlc2-hand-grid">
            ${state.dlc2Hand.map((card, idx) => {
              const ct = CARD_TYPES[card.type];
              const isValid = !sc.sceneTag || !card.validTags || card.validTags.includes(sc.sceneTag);
              const isBuff = state.selectedRole.dlc2.buffType === card.type;
              const isDebuff = state.selectedRole.dlc2.debuffType === card.type;
              const roleCls = !isValid ? "card-invalid" : (isBuff ? "card-buff" : (isDebuff ? "card-debuff" : ""));
              return `
                <button type="button" class="dlc2-card-btn ${roleCls}" data-play-hand="${idx}" ${isValid ? "" : "disabled"}>
                  <div class="dlc2-card-top">
                    <span class="dlc2-card-title">${card.icon} ${getCardDisplayName(card)}${getCardStars(card) ? ` <em class="star-pill">${getCardStars(card)}</em>` : ""}${card.roleOnly ? ` <em class="sig-pill">🌟專屬</em>` : ""}</span>
                    <span class="ws-type-pill" style="background:${ct.bg};color:${ct.color};">${ct.icon} ${ct.label}</span>
                  </div>
                  <div class="dlc2-card-desc">${card.desc}</div>
                  ${!isValid
                    ? `<div class="invalid-tag">🚫 與本情境無關・本回合無法使用</div>`
                    : (isBuff ? `<div class="dlc2-role-tag buff">🟢 契合你的角色特質</div>` : (isDebuff ? `<div class="dlc2-role-tag debuff">⚠️ 與你的角色特質相沖，小心反效果</div>` : ""))}
                </button>
              `;
            }).join("")}
          </section>
        `;
      })()}
      ${Object.keys(state.dlc2Cooldowns || {}).length > 0 ? `
        <div class="cd-strip">
          <div class="cd-title">⏳ 休息中卡牌（出牌後接下來 3 輪不會抽到）：</div>
          <div class="cd-chips">
            ${Object.entries(state.dlc2Cooldowns).map(([cid, left]) => {
              const cardObj = state.dlc2Deck.find(x => x.id === cid);
              return cardObj ? `<span class="cd-chip">${cardObj.icon} ${getCardDisplayName(cardObj)}（剩 ${left} 輪）</span>` : "";
            }).join("")}
          </div>
        </div>
      ` : ""}
    `;
    main.querySelectorAll("button[data-play-hand]:not([disabled])").forEach(btn => {
      btn.addEventListener("click", () => handlers.onPlayDlc2Card(Number(btn.dataset.playHand)));
    });
    main.querySelectorAll("button[data-dlc2-fallback]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onDlc2Fallback(btn.dataset.dlc2Fallback));
    });
  }

  // ================= 7. DLC 2 FEEDBACK =================
  else if (state.phase === "dlc2_feedback") {
    const fb = state.lastFeedback;
    const npc = fb.npc;
    const d = fb.deltas;
    const chips = [];
    const fmt = (label, v) => {
      if (v === 0) return;
      chips.push(`<span class="delta-chip ${v > 0 ? "delta-pos" : "delta-neg"}">${label} ${v > 0 ? "+" + v : v}</span>`);
    };
    fmt("⚡ 精力", d.energy); fmt("🤝 信任", d.trust); fmt("🌱 成長", d.growth); fmt("🛡️ 界線", d.boundary);

    main.innerHTML = `
      ${renderRoleBanner(state)}
      <section class="card doodle-frame">
        <div class="fb-header">
          <span class="scene-tag">出牌結算：${fb.card.icon} ${getCardDisplayName(fb.card)}</span>
          <span class="time-pill">${state.currentScene.day}</span>
        </div>
        <div class="hud-peek-hint">👇 想看這張牌的詳細加減分？點最下方「📊 數值與本回合加減」展開</div>
        <div class="feedback-box"><h4>🎯 情境相性判定</h4><p>${fb.ctxNote}${fb.roleTag ? `<br/><strong>${fb.roleTag.text}</strong>` : ""}</p></div>
        <div class="npc-reaction-box npc-reaction-flex" style="background:${npc.bg};border-left:4px solid ${npc.color};">
          <img src="${npc.img}" alt="${npc.name}" class="react-avatar-img" />
          <div>
            <div class="npc-react-title">${npc.name} 的現場反應</div>
            <p>${fb.npcReaction}</p>
          </div>
        </div>
        <button id="btn-dlc2-next" class="primary-btn" type="button">
          ${state.slot >= TOTAL_TURNS ? "查看策略卡牌總結算 →" : ([2, 4, 6].includes(state.slot) ? "進入局內卡牌升級／抽新卡 →" : "前往下一天 →")}
        </button>
      </section>
    `;
    document.getElementById("btn-dlc2-next").addEventListener("click", handlers.onNextDlc2);
  }

  // ================= 8. DLC 2 IN-RUN UPGRADE / DRAFT =================
  else if (state.phase === "dlc2_upgrade") {
    const { upgradable, newCards } = state.dlc2UpgradePool;
    main.innerHTML = `
      ${renderRoleBanner(state)}
      <section class="card doodle-frame">
        <div class="cover-pill">⚡ 局內成長：選擇 1 項強化</div>
        <h2 class="draft-title">強化你的牌組！</h2>
        <p class="draft-sub">可以升級一張現有卡牌（正向收益 +2／降低精力消耗 2），或把一張新策略卡加入牌庫！</p>

        ${upgradable.length > 0 ? `
          <div class="up-section-lbl">⬆️ 升級現有手牌</div>
          <div class="draft-cards" style="margin-bottom:14px;">
            ${upgradable.map(c => {
              const ct = CARD_TYPES[c.type];
              return `
                <button type="button" class="draft-card" data-up-card="${c.id}">
                  <div class="draft-card-head">
                    <span class="draft-card-name">⬆️ ${c.icon} ${getCardDisplayName(c)} ➔ ${getCardNextName(c)}</span>
                    <span class="ws-type-pill" style="background:${ct.bg};color:${ct.color};">${ct.label}</span>
                  </div>
                  <p class="draft-desc">升級效果：正向數值 +2，若消耗精力則減耗 2 點！</p>
                </button>
              `;
            }).join("")}
          </div>
        ` : ""}

        ${newCards.length > 0 ? `
          <div class="up-section-lbl">➕ 獲得新卡牌加入牌庫</div>
          <div class="draft-cards">
            ${newCards.map(c => {
              const ct = CARD_TYPES[c.type];
              return `
                <button type="button" class="draft-card" data-add-card="${c.id}">
                  <div class="draft-card-head">
                    <span class="draft-card-name">➕ ${c.icon} ${c.name}</span>
                    <span class="ws-type-pill" style="background:${ct.bg};color:${ct.color};">${ct.icon} ${ct.label}</span>
                  </div>
                  <p class="draft-desc">${c.desc}</p>
                  <p class="draft-ref">（${c.ref}）</p>
                </button>
              `;
            }).join("")}
          </div>
        ` : ""}
      </section>
    `;
    main.querySelectorAll("button[data-up-card]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onDlc2Upgrade(btn.dataset.upCard));
    });
    main.querySelectorAll("button[data-add-card]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onDlc2AddCard(btn.dataset.addCard));
    });
  }

  // ================= 9. RESULT SCREEN (BASE / DLC 1 / DLC 2) =================
  else if (state.phase === "result" || state.phase === "dlc2_result") {
    const end = state.ending;
    const isDlc1 = state.gameMode === "dlc1";
    const isDlc2 = state.gameMode === "dlc2";

    let specialHero = "";
    if (isDlc1 && state.dlc1Sync) {
      const s = state.dlc1Sync;
      const r = state.selectedRole;
      const cmpRow = (lbl, actual, tgt) => {
        let note = `差距 ${Math.abs(actual - tgt)}`;
        if (tgt >= 65 && actual >= tgt) note = "✨ 超標達陣";
        else if (tgt <= 30 && actual <= tgt) note = "✨ 完美到位";
        else if (Math.abs(actual - tgt) <= 4) note = "✅ 精準命中";
        return `
          <div class="cmp-row">
            <span>${lbl}</span>
            <span>實際 <strong>${actual}</strong> vs 目標 <strong>${tgt}</strong>（${note}）</span>
          </div>
        `;
      };
      specialHero = `
        <div class="sync-hero-box">
          <div class="sync-label">🎭 DLC 1 角色扮演評分｜扮演目標：${r.emoji} ${r.title}</div>
          <div class="sync-pct">${s.pct}%</div>
          <div class="sync-grade">${s.grade}</div>
          <p class="sync-comment">${s.comment}</p>
          <div class="cmp-grid">
            ${cmpRow("⚡ 精力", state.energy, s.target.energy)}
            ${cmpRow("🤝 信任", state.trust, s.target.trust)}
            ${cmpRow("🌱 成長", state.growth, s.target.growth)}
            ${cmpRow("🛡️ 界線", state.boundary, s.target.boundary)}
          </div>
          <div class="meta-reward-pill">✨ 獲得 +5 覺察點數（可用於局外卡牌工坊！）</div>
        </div>
      `;
    } else if (isDlc2 && state.dlc2Final) {
      const f = state.dlc2Final;
      const r = state.selectedRole;
      specialHero = `
        <div class="sync-hero-box dlc2-hero-box">
          <div class="sync-label">🃏 DLC 2 策略卡牌總分｜出戰角色：${r.emoji} ${r.title}</div>
          <div class="sync-pct">${f.avgScore} <span style="font-size:1.1rem;">分</span></div>
          <div class="sync-grade">${f.rank}</div>
          <p class="sync-comment">最終牌庫（${state.dlc2Deck.length} 張）：${state.dlc2Deck.map(c => `${c.icon}${getCardDisplayName(c)}`).join("、")}</p>
          <div class="meta-reward-pill">✨ 獲得 +${f.metaReward} 覺察點數！快去「🛠️ 卡牌工坊」強化牌組！</div>
        </div>
      `;
    }

    main.innerHTML = `
      <section class="card doodle-frame">
        ${specialHero}
        <div class="result-hero">
          <div class="result-emoji">${end.emoji}</div>
          <div class="result-badge">${isDlc1 ? "你實際演出的結局" : end.badge}</div>
          <h2 class="result-title">${end.title}</h2>
          <p class="result-sub">「${end.subtitle}」</p>
        </div>

        <div class="radar-wrap">${buildRadarSvg(state.energy, state.trust, state.growth, state.boundary)}</div>

        <div class="section-block"><h3>📋 本週側寫</h3><p>${end.summary}</p></div>
        <div class="section-block takeaway-block"><h3>💡 延伸思考</h3><p>${end.takeaway}</p></div>

        <div class="btn-stack">
          <button id="btn-copy" class="primary-btn" type="button">📋 一鍵複製測驗結果（分享到群組）</button>
          ${isDlc2 ? `<button id="btn-open-ws-result" class="secondary-btn" type="button">🛠️ 前往局外卡牌工坊（微調卡牌加減分）</button>` : ""}
          <button id="btn-replay-same" class="secondary-btn" type="button">🔄 再玩一次本模式</button>
          <button id="btn-back-home" class="secondary-btn" type="button">🏠 返回首頁切換其他模式／DLC</button>
        </div>
      </section>
    `;
    document.getElementById("btn-copy").addEventListener("click", handlers.onCopy);
    document.getElementById("btn-replay-same").addEventListener("click", () => handlers.onStartMode(state.gameMode));
    document.getElementById("btn-back-home").addEventListener("click", handlers.onBackCover);
    const wsBtn = document.getElementById("btn-open-ws-result");
    if (wsBtn) wsBtn.addEventListener("click", handlers.onOpenWorkshop);
  }

  renderHandTray(state, handlers);
  renderBottomHud(state, handlers);
}
