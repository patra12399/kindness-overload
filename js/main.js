// v8.0 純淨火柴人滑牌互動版主程式（本體＋角色扮演，零道具、零工坊）
import { DLC_ROLES } from "./data/dlc_roles.js";
import { Sound } from "./core/audio.js";
import { saveUnlockedEnding } from "./core/storage.js";
import { TOTAL_TURNS, createInitialState, prepareTurn, resolveChoice, evaluateEnding } from "./core/engine.js";
import { drawThreeRoles, computeRoleplaySync } from "./core/dlc_engine.js";
import { renderApp, renderGalleryModal, updateTopBadges, showToast } from "./ui/renderer.js";

let state = createInitialState();
state.gameMode = "base";

function copyResultText() {
  const end = state.ending;
  const head = (state.gameMode === "dlc1" && state.dlc1Sync)
    ? `【善意過量・角色扮演】扮演「${state.selectedRole.title}」同步率 ${state.dlc1Sync.pct}%（${state.dlc1Sync.grade}）`
    : `【善意過量：你是不是團隊裡的濫好人？】`;
  const text = [
    head,
    `最終結局：${end.emoji} ${end.title}「${end.subtitle}」`,
    ...(end.humorQuote ? [`💬 專屬金句：${end.humorQuote}`] : []),
    `📊 四維｜精力 ${state.energy}・信任 ${state.trust}・成長 ${state.growth}・界線 ${state.boundary}`,
    `💡 ${end.takeaway}`
  ].join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast("✅ 已複製測驗結果！")).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); showToast("✅ 已複製測驗結果！"); }
  catch (e) { showToast("無法自動複製，請截圖分享！"); }
  document.body.removeChild(ta);
}

const handlers = {
  onSwitchCoverTab(tab) {
    Sound.play("tap");
    state.coverTab = tab;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onToggleNpcBio(npcId) {
    Sound.play("tap");
    state.expandedNpcId = state.expandedNpcId === npcId ? null : npcId;
    render();
  },
  onBackCover() {
    Sound.play("tap");
    state = createInitialState();
    state.gameMode = "base";
    state.coverTab = "modes";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onStartMode(mode) {
    Sound.play("tap");
    state = createInitialState();
    state.gameMode = mode;
    state.choiceTypesTaken = [];
    state.selectedRole = null;

    if (mode === "base") {
      state.phase = "cast_reveal";
    } else {
      state.roleOptions = drawThreeRoles();
      state.phase = "role_pick";
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onPickRole(roleId) {
    Sound.play("card");
    state.selectedRole = DLC_ROLES.find(r => r.id === roleId);
    state.phase = "cast_reveal";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onConfirmCast() {
    Sound.play("tap");
    prepareTurn(state, state.slot);
    if (state.activeSpecialEvent) Sound.play("event");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onChoose(idx) {
    Sound.play("tap");
    const ch = state.currentChoices[idx];
    if (ch) state.choiceTypesTaken.push(ch.type);
    resolveChoice(state, idx);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onNext() {
    Sound.play("tap");
    if (state.slot >= TOTAL_TURNS || state.earlyEndingId) {
      state.ending = evaluateEnding(state);
      saveUnlockedEnding(state.ending.id);
      if (state.gameMode === "dlc1" && state.selectedRole) {
        state.dlc1Sync = computeRoleplaySync(state.selectedRole, state, state.ending.id, state.choiceTypesTaken);
      }
      updateTopBadges();
      Sound.play("finish");
      state.phase = "result";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.slot += 1;
    prepareTurn(state, state.slot);
    if (state.activeSpecialEvent) Sound.play("event");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onToggleHud() {
    state.hudExpanded = !state.hudExpanded;
    render();
  },
  onCopy: copyResultText
};

function render() {
  renderApp(state, handlers);
}

// Top Bar Bindings
document.getElementById("btn-sound").addEventListener("click", () => {
  const on = Sound.toggle();
  document.getElementById("btn-sound").textContent = on ? "🔊" : "🔇";
  showToast(on ? "🔊 已開啟音效" : "🔇 已靜音");
});

document.getElementById("btn-gallery").addEventListener("click", () => {
  Sound.play("tap");
  renderGalleryModal();
  document.getElementById("gallery-modal").classList.remove("hidden");
});

document.getElementById("btn-close-gallery").addEventListener("click", () => {
  document.getElementById("gallery-modal").classList.add("hidden");
});

document.getElementById("gallery-modal").addEventListener("click", e => {
  if (e.target.id === "gallery-modal") e.target.classList.add("hidden");
});

updateTopBadges();
render();
