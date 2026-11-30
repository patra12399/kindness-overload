import { NPCS } from "../data/npcs.js";
import { ENDINGS } from "../data/endings.js";
import { getUnlockedEndings } from "../core/storage.js";
import { TOTAL_TURNS, formatNpcText } from "../core/engine.js";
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

export function updateGalleryCount() {
  const countEl = document.getElementById("gallery-count");
  if (countEl) countEl.textContent = `${getUnlockedEndings().length}/${ENDINGS.length}`;
}

export function renderGalleryModal() {
  const unlocked = new Set(getUnlockedEndings());
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = ENDINGS.map(e => {
    const open = unlocked.has(e.id);
    return `
      <div class="gallery-item ${open ? "" : "locked"}">
        <div class="gallery-name">${open ? e.emoji : "🔒"} ${open ? e.title : "尚未解鎖"}</div>
        <div class="gallery-sub">${open ? e.subtitle : "換一批 NPC 組合或試著走極端路線解鎖！"}</div>
      </div>
    `;
  }).join("");
}

function renderBottomHud(state, handlers) {
  const hud = document.getElementById("bottom-hud");
  const inPlay = state.phase === "scene" || state.phase === "feedback" || state.phase === "draft";
  hud.classList.toggle("hidden", !inPlay);
  if (!inPlay) return;

  const lowCls = state.energy <= 28 ? "low" : "";
  const expanded = state.hudExpanded;

  hud.innerHTML = `
    <div class="hud-card">
      <button type="button" id="btn-toggle-hud" class="hud-toggle-bar">
        <span class="hud-mini-summary">
          📊 狀態儀表板（可收合）｜⚡ <strong>${state.energy}</strong>${state.energy <= 28 ? " ⚠️快斷電" : ""}
        </span>
        <span class="hud-chevron">${expanded ? "收合 ▲" : "展開數值 ▼"}</span>
      </button>
      <div class="hud-body ${expanded ? "" : "hidden"}">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-row"><span>⚡ 精力值</span><span>${state.energy}</span></div>
            <div class="stat-track"><div class="stat-fill fill-energy ${lowCls}" style="width:${state.energy}%"></div></div>
          </div>
          <div class="stat-item">
            <div class="stat-row"><span>🤝 團隊信任</span><span>${state.trust}</span></div>
            <div class="stat-track"><div class="stat-fill fill-trust" style="width:${state.trust}%"></div></div>
          </div>
          <div class="stat-item">
            <div class="stat-row"><span>🌱 他人成長</span><span>${state.growth}</span></div>
            <div class="stat-track"><div class="stat-fill fill-growth" style="width:${state.growth}%"></div></div>
          </div>
          <div class="stat-item">
            <div class="stat-row"><span>🛡️ 自我界線</span><span>${state.boundary}</span></div>
            <div class="stat-track"><div class="stat-fill fill-boundary" style="width:${state.boundary}%"></div></div>
          </div>
        </div>
        ${state.energy <= 28 ? `<div class="low-warning">⚠️ 電量見底！過勞時隨時可能觸發「強制當機」特殊狀況。</div>` : ""}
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

export function renderApp(state, handlers) {
  const progressBar = document.getElementById("top-progress");
  const inPlay = state.phase === "scene" || state.phase === "feedback" || state.phase === "draft";
  progressBar.classList.toggle("hidden", !inPlay);
  if (inPlay) {
    progressBar.innerHTML = `
      <span class="turn-pill">第 ${state.slot} / ${TOTAL_TURNS} 天</span>
      <span class="time-pill">${state.currentScene ? state.currentScene.day : "本週夥伴與道具準備"}</span>
    `;
  }

  const main = document.getElementById("main-view");

  if (state.phase === "cover") {
    main.innerHTML = `
      <section class="card cover-card doodle-frame">
        <div class="cover-hero-wrap">
          <img src="${COVER_IMG}" alt="善意過量兒童塗鴉主視覺" class="cover-hero-img" />
        </div>
        <div class="cover-pill">🖍️ 手繪塗鴉版・7 天精簡生存心理測驗</div>
        <h1 class="cover-title">善意過量：<br/>你是不是團隊裡的濫好人？</h1>
        <p class="cover-sub">
          每局從下面 <strong>6 位手繪校園夥伴</strong> 隨機抽出 <strong>3 位</strong> 與你過招——同一件事遇到不同人反應完全不同，而且你不一定每次都想得到「好選項」！
        </p>
        <div class="npc-strip">
          ${Object.values(NPCS).map(n => `
            <div class="npc-chip" style="background:${n.bg};border-color:${n.color}55;">
              <img src="${n.img}" alt="${n.name}" class="npc-chip-img" />
              <span class="npc-chip-name">${n.name}</span>
              <span class="npc-chip-tag">${n.role}</span>
            </div>
          `).join("")}
        </div>
        <div class="plain-note">
          <strong>💡 玩完會帶走的三個防雷提問：</strong><br/>
          他真正需要的是什麼？我的幫忙撐得住嗎？這會讓他變強，還是更依賴我？
          <span class="buddha-ref">（關聯佛教術語：四攝法・利行與同事）</span>
        </div>
        <button id="btn-start" class="primary-btn" type="button">🖍️ 抽取本週 3 位夥伴，開始測驗 →</button>
      </section>
    `;
    document.getElementById("btn-start").addEventListener("click", handlers.onStart);
  } else if (state.phase === "draft") {
    const castBlock = state.slot === 1 ? `
      <div class="cast-reveal-box doodle-frame">
        <div class="cast-title">🎭 本週隨機抽出的 3 位互動夥伴（6 選 3）</div>
        <div class="cast-list">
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
      </div>
    ` : "";

    main.innerHTML = `
      ${castBlock}
      <section class="card doodle-frame">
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
              <p class="draft-ref">（${c.ref}）</p>
            </button>
          `).join("")}
        </div>
      </section>
    `;
    main.querySelectorAll("button[data-pick-card]").forEach(btn => {
      btn.addEventListener("click", () => handlers.onPickCard(btn.dataset.pickCard));
    });
  } else if (state.phase === "scene") {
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
    if (sc.requiresExtreme === "pleaser") {
      chainBanner = `<div class="chain-banner chain-extreme-hot">🔥 極端濫好人連鎖觸發：${sc.chainHint}</div>`;
    } else if (sc.requiresExtreme === "cold") {
      chainBanner = `<div class="chain-banner chain-extreme-cold">❄️ 極端翻臉連鎖觸發：${sc.chainHint}</div>`;
    } else if (sc.requiresNpcDep || sc.requiresNpcGrowth) {
      chainBanner = `<div class="chain-banner">🔗 因果連鎖觸發：${formatNpcText(sc.chainHint, npc.name)}</div>`;
    }

    let actionHint = `👇 你當下閃過 ${state.currentChoices.length} 個回應念頭（請點選一個）`;
    if (state.isForcedOnly) {
      actionHint = "🚨 特殊狀況鎖定：本關僅能從以下特殊選項中抉擇！";
    } else if (state.rolledCount <= 2) {
      actionHint = `😵 腦袋有點卡住，只想到 ${state.currentChoices.length} 個回應（可用道具重想或硬選）`;
    } else if (state.rolledCount >= 6) {
      actionHint = `✨ 靈感大爆發！一口氣想到 ${state.currentChoices.length} 種回應方式`;
    }

    main.innerHTML = `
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

        <!-- Sketchbook Children's Doodle Illustration Stage -->
        <div class="doodle-stage">
          ${renderSceneDoodle(sc)}
        </div>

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
          let specialCls = "";
          if (ch.isSpecial === "lucky") specialCls = "choice-lucky";
          else if (ch.isSpecial === "cursed" || ch.isSpecial === "forced") specialCls = "choice-cursed";

          let probeHtml = "";
          if (state.probeActive && !isLocked) {
            const map = {
              extreme_overhelp: ["probe-warn", "🔍 透視：極端代勞！耗電極重且會引爆「依賴雪崩」連鎖"],
              overhelp: ["probe-warn", "🔍 透視：短期好感度高，但耗電且讓對方更依賴你"],
              empower: ["probe-good", "🔍 透視：前期較花時間，但促進成長並開啟正向連鎖"],
              conditional: ["probe-good", "🔍 透視：講明公平條件，兼顧界線與效率"],
              deflect: ["probe-neutral", "🔍 透視：省電安全下莊，關係維持平淡"],
              refuse: ["probe-warn", "🔍 透視：省電守底線，但可能扣減短期信任"],
              extreme_refuse: ["probe-warn", "🔍 透視：極端開嗆！超傷信任且會引爆「關係結冰」連鎖"]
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
  } else if (state.phase === "feedback") {
    const fb = state.lastFeedback;
    const npc = fb.npc;
    const d = fb.deltas;
    const chips = [];
    const fmt = (label, v) => {
      if (v === 0) return;
      chips.push(`<span class="delta-chip ${v > 0 ? "delta-pos" : "delta-neg"}">${label} ${v > 0 ? "+" + v : v}</span>`);
    };
    fmt("⚡ 精力", d.energy);
    fmt("🤝 信任", d.trust);
    fmt("🌱 成長", d.growth);
    fmt("🛡️ 界線", d.boundary);
    fb.cardTriggers.forEach(ct => chips.push(`<span class="delta-chip delta-card">${ct}</span>`));

    main.innerHTML = `
      <section class="card doodle-frame">
        <div class="fb-header">
          <span class="scene-tag">抉擇結果</span>
          <span class="time-pill">${state.currentScene.day}</span>
        </div>
        <div class="delta-chips">${chips.join("")}</div>

        ${fb.extremeWarning ? `<div class="extreme-alert-box">${fb.extremeWarning}</div>` : ""}

        <div class="npc-reaction-box npc-reaction-flex" style="background:${npc.bg};border-left:4px solid ${npc.color};">
          <img src="${npc.img}" alt="${npc.name}" class="react-avatar-img" />
          <div>
            <div class="npc-react-title">${npc.name}（${npc.role}）的現場反應</div>
            <p>${fb.npcReaction}</p>
          </div>
        </div>

        <div class="feedback-box">
          <h4>⚡ 馬上發生的事</h4>
          <p>${fb.short}</p>
        </div>
        <div class="feedback-box feedback-long">
          <h4>⏳ 悄悄埋下的後續伏筆</h4>
          <p>${fb.long}</p>
        </div>
        <button id="btn-next" class="primary-btn" type="button">
          ${state.slot >= TOTAL_TURNS ? "揭曉 7 天心理測驗結局 →" : "前往下一天 →"}
        </button>
      </section>
    `;
    document.getElementById("btn-next").addEventListener("click", handlers.onNext);
  } else if (state.phase === "result") {
    const end = state.ending;
    const extCount = state.history.filter(h => h.isExtremeChain).length;
    const chainCount = state.history.filter(h => h.isChain).length;
    const spCount = state.history.filter(h => h.hadSpecialEvent).length;

    const npcReviews = state.castIds.map(id => {
      const n = NPCS[id];
      const ns = state.npcState[id];
      let statusTag = "相處平穩";
      let quote = n.endingQuotes.neutral;
      if (ns.dep >= 2 && ns.dep > ns.growth) {
        statusTag = "高度依賴你";
        quote = n.endingQuotes.dep;
      } else if (ns.growth >= 2 || (ns.growth >= 1 && ns.bond >= 6)) {
        statusTag = "神隊友進化";
        quote = n.endingQuotes.growth;
      } else if (ns.bond <= -6) {
        statusTag = "關係結冰";
        quote = n.endingQuotes.cold;
      }
      return `
        <div class="npc-review-card npc-review-flex" style="border-left:4px solid ${n.color};">
          <img src="${n.img}" alt="${n.name}" class="review-avatar-img" />
          <div style="flex:1;">
            <div class="npc-review-top">
              <span><strong>${n.name}</strong>（${n.role}）</span>
              <span class="npc-status-pill">${statusTag}</span>
            </div>
            <p class="npc-review-quote">${quote}</p>
          </div>
        </div>
      `;
    }).join("");

    main.innerHTML = `
      <section class="card doodle-frame">
        <div class="result-hero">
          <div class="result-emoji">${end.emoji}</div>
          <div class="result-badge">${end.badge}</div>
          <h2 class="result-title">${end.title}</h2>
          <p class="result-sub">「${end.subtitle}」</p>
        </div>

        <div class="radar-wrap">
          ${buildRadarSvg(state.energy, state.trust, state.growth, state.boundary)}
        </div>

        <div class="section-block">
          <h3>📋 7 天生存側寫</h3>
          <p>${end.summary}</p>
        </div>

        <div class="section-block">
          <h3>🧠 心理學小解析</h3>
          <p>${end.psych}</p>
        </div>

        <div class="section-block takeaway-block">
          <h3>💡 給下週的你（延伸思考）</h3>
          <p>${end.takeaway}</p>
        </div>

        <div class="section-block">
          <h3>💬 本週 3 位夥伴對你的週終評價</h3>
          <div class="npc-reviews">${npcReviews}</div>
        </div>

        <div class="section-block">
          <h3>🗓️ 7 天軌跡（極端連鎖 ${extCount} 次・一般連鎖 ${chainCount} 次・特殊狀況 ${spCount} 次）</h3>
          <p class="card-summary-line">裝備道具：${state.heldCards.map(c => c.icon + c.name).join("、")}</p>
          <ol class="log-list">
            ${state.history.map(h => `
              <li><strong>${h.day}</strong> ${h.npcName}｜${h.title}${h.isExtremeChain ? " 🔥" : (h.isChain ? " 🔗" : "")}${h.hadSpecialEvent ? " ⚡" : ""}</li>
            `).join("")}
          </ol>
        </div>

        <div class="btn-stack">
          <button id="btn-copy" class="primary-btn" type="button">📋 一鍵複製測驗結果（貼到群組）</button>
          <button id="btn-replay" class="secondary-btn" type="button">🔄 再玩一週（重抽 3 位新夥伴與 12 種結局）</button>
        </div>
      </section>
    `;
    document.getElementById("btn-copy").addEventListener("click", handlers.onCopy);
    document.getElementById("btn-replay").addEventListener("click", handlers.onStart);
  }

  renderHandTray(state, handlers);
  renderBottomHud(state, handlers);
}
