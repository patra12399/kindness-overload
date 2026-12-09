// v8.0 純淨火柴人滑牌互動版渲染器（3 大分頁・雙模式・零道具・每題專屬火柴人演出）
import { NPCS } from "../data/npcs.js";
import { ENDINGS } from "../data/endings.js";
import { TOTAL_TURNS, formatNpcText } from "../core/engine.js";
import { getUnlockedEndings } from "../core/storage.js";
import { buildRadarSvg } from "./radar.js";
import { mountStickmanStage, stopActiveStickman } from "./stickman.js";
import { mapChoicesToDirections, extractComicBubble, bindSwipeCard, stopSwipeKeyboard } from "./swipe_deck.js";

const COVER_IMG = "assets/cover.jpg";

export function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
}

export function updateTopBadges() {
  const countEl = document.getElementById("gallery-count");
  if (countEl) countEl.textContent = `${getUnlockedEndings().length}/${ENDINGS.length}`;
}

export function renderGalleryModal() {
  const unlocked = new Set(getUnlockedEndings());
  const body = document.getElementById("gallery-body");
  if (!body) return;
  body.innerHTML = ENDINGS.map(e => {
    const ok = unlocked.has(e.id);
    return `
      <div class="gallery-item ${ok ? "unlocked" : "locked"}">
        <div class="gal-emoji">${ok ? e.emoji : "🔒"}</div>
        <div class="gal-title">${ok ? e.title : "尚未解鎖"}</div>
        <div class="gal-badge">${ok ? e.badge : "繼續探索"}</div>
      </div>
    `;
  }).join("");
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
  stopSwipeKeyboard();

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
              <div class="cover-pill">🏃 火柴人動態演出 × 滑牌互動</div>
              <h1 class="cover-title">善意過量：你是不是濫好人？</h1>
              <p class="cover-sub">免道具、零門檻，左右滑牌秒玩 7 天大學生存實測！</p>
            </div>
          </div>

          <div class="mode-hub">
            <button id="btn-mode-base" type="button" class="mode-btn mode-base">
              <div class="mode-btn-head">
                <span>🎮 自由心理測驗</span>
                <span class="mode-tag">推薦起手</span>
              </div>
              <p>左右滑牌照直覺回應，看 120 題火柴人搞笑演出，測出你的 12 種團隊人格！</p>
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
                <span class="mode-mini-pill">🎯 達標滿分不倒扣</span>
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
                <h3>① 左右上下滑牌秒決策</h3>
                <p>按住情境卡片往左、右、上、下滑（或直接點按鈕），火柴人會即時變換動作與表情！</p>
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
        <p class="draft-sub">照角色特質滑牌決策，最後結算 1～100% 演技同步率！</p>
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
        <p class="draft-sub">看一眼他們的個性，準備好就出發滑牌！</p>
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

  // ================= 4. STICKMAN + SWIPE CARD SCENE =================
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
    const { slots, extras } = mapChoicesToDirections(state.currentChoices, state.lockedChoiceIdx);

    const renderDirBtn = (dir, arrow, label) => {
      const item = slots[dir];
      if (!item) return "";
      const txt = formatNpcText(item.ch.text, npc.name);
      return `
        <button type="button" class="swipe-dir-btn dir-${dir} ${item.locked ? "choice-locked" : ""}" data-swipe-dir="${dir}" ${item.locked ? "disabled" : ""}>
          <span class="dir-head">${arrow} ${label}</span>
          <span class="dir-txt">${item.locked ? "🔒 本關鎖定" : txt}</span>
        </button>
      `;
    };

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

        <div class="swipe-card-zone">
          <div id="swipe-card" class="swipe-card">
            <div id="swipe-stamp" class="swipe-stamp"></div>
            <div class="comic-title">${formattedTitle}</div>
            <div class="comic-bubble">${comicQuote}</div>
            <div class="swipe-hint-row">👆 按住卡片「左／右／上／下滑」或直接點下方回應</div>
          </div>
        </div>

        <div class="swipe-dir-grid">
          ${renderDirBtn("left", "⬅️", "左滑")}
          ${renderDirBtn("right", "➡️", "右滑")}
          ${renderDirBtn("up", "⬆️", "上滑")}
          ${renderDirBtn("down", "⬇️", "下滑")}
        </div>

        ${extras.length > 0 ? `
          <div class="extra-choices-row">
            ${extras.map(item => `
              <button type="button" class="extra-choice-btn" data-extra-idx="${item.idx}" ${item.locked ? "disabled" : ""}>
                ✨ ${formatNpcText(item.ch.text, npc.name)}
              </button>
            `).join("")}
          </div>
        ` : ""}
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

    bindSwipeCard({
      cardEl: document.getElementById("swipe-card"),
      stampEl: document.getElementById("swipe-stamp"),
      dirButtons: Array.from(main.querySelectorAll("button[data-swipe-dir]")),
      slots,
      stickmanCtrl: stickCtrl,
      onCommit: idx => handlers.onChoose(idx)
    });

    main.querySelectorAll("button[data-extra-idx]:not([disabled])").forEach(btn => {
      btn.addEventListener("click", () => handlers.onChoose(Number(btn.dataset.extraIdx)));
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
      if (nst.dep >= 2) q = n.endingQuotes.dep;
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
        ${syncHero}
        ${state.earlyEndingId ? `<div class="tag-pill" style="background:#FEE2E2;color:#991B1B;border:1.5px solid #DC2626;font-weight:800;margin-bottom:8px;display:inline-block;">⚡ 第 ${state.earlyEndingDay} 天觸發極端提前結局</div>` : ""}
        <div class="ending-emoji">${end.emoji}</div>
        <div class="ending-badge">${end.badge}</div>
        <h2 class="ending-title">${end.title}</h2>
        <p class="ending-sub">${end.subtitle}</p>

        <div class="radar-wrap">${buildRadarSvg(state.energy, state.trust, state.growth, state.boundary)}</div>

        <div class="result-box"><h4>📋 本週側寫</h4><p>${end.summary}</p></div>
        <div class="result-box result-takeaway"><h4>💡 延伸思考</h4><p>${end.takeaway}</p></div>

        <div class="result-box">
          <h4>💬 這週 3 位夥伴對你的悄悄話</h4>
          <div class="npc-quotes-list">${npcQuotesHtml}</div>
        </div>

        <div class="result-actions">
          <button id="btn-copy" class="secondary-btn" type="button">📋 複製測驗結果</button>
          <button id="btn-replay" class="primary-btn" type="button">🔄 再玩一局</button>
          <button id="btn-home" class="secondary-btn" type="button">🏠 返回模式選擇</button>
        </div>
      </section>
    `;
    document.getElementById("btn-copy").addEventListener("click", handlers.onCopy);
    document.getElementById("btn-replay").addEventListener("click", () => handlers.onStartMode(state.gameMode));
    document.getElementById("btn-home").addEventListener("click", handlers.onBackCover);
  }

  renderBottomHud(state, handlers);
}
