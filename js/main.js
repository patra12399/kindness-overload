// v8.5 火柴人互動劇場版主程式（本體＋五級角色扮演＋光速盲點彩蛋＋彩蛋成就欄）
import { DLC_ROLES } from "./data/dlc_roles.js";
import { ENDINGS } from "./data/endings.js";
import { ACHIEVEMENTS } from "./data/achievements.js";
import { Sound } from "./core/audio.js";
import {
  getUnlockedEndings,
  saveUnlockedEnding,
  unlockAllEndingsPermanently,
  saveUnlockedAchievement
} from "./core/storage.js";
import { TOTAL_TURNS, createInitialState, prepareTurn, resolveChoice, evaluateEnding } from "./core/engine.js";
import { drawThreeRoles, computeRoleplaySync } from "./core/dlc_engine.js";
import { renderApp, renderGalleryModal, updateTopBadges, showToast } from "./ui/renderer.js";
import { stopGalleryStickman } from "./ui/stickman.js";

let state = createInitialState();
state.gameMode = "base";
let currentModalTab = "endings";

const GOOD_ENDING_IDS = new Set([
  "mature_collaborator",
  "gentle_architect",
  "growth_catalyst",
  "social_energy_master"
]);

function evaluateAndSaveAchievements() {
  const newlyUnlocked = [];
  const tryUnlock = id => {
    const res = saveUnlockedAchievement(id);
    if (res.isNew) {
      const meta = ACHIEVEMENTS.find(a => a.id === id);
      if (meta) newlyUnlocked.push(meta);
    }
  };

  if (state.gameMode === "dlc1" && state.dlc1Sync) {
    if (state.dlc1Sync.tier === "S") tryUnlock("roleplay_s");
    if (state.dlc1Sync.tier === "D") tryUnlock("roleplay_d");
  }
  if (state.ending && state.ending.id === "speedrun_tapper") {
    tryUnlock("egg_speedrun");
  }
  if (state.ending && state.ending.endingAnimId && state.ending.endingAnimId.startsWith("crash_")) {
    tryUnlock("egg_crash");
  }
  if (
    state.openingEvent &&
    (state.openingEvent.id === "op_disaster" || state.openingEvent.tier === "disaster") &&
    state.ending &&
    !state.ending.isEasterEgg &&
    GOOD_ENDING_IDS.has(state.ending.id)
  ) {
    tryUnlock("egg_disaster_win");
  }
  const unlockedSet = new Set(getUnlockedEndings());
  if (ENDINGS.every(e => unlockedSet.has(e.id))) {
    tryUnlock("egg_all_endings");
  }
  return newlyUnlocked;
}

function copyResultText() {
  const end = state.ending;
  const head = (state.gameMode === "dlc1" && state.dlc1Sync)
    ? `【善意過量・角色扮演】扮演「${state.selectedRole.title}」同步率 ${state.dlc1Sync.pct}%（${state.dlc1Sync.grade}）`
    : `【善意過量：你是不是團隊裡的濫好人？】`;
  const text = [
    head,
    `最終結局：${end.emoji} ${end.title}「${end.subtitle}」`,
    ...(end.humorQuote ? [`💬 專屬評價：${end.humorQuote}`] : []),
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

function openGalleryModal(tab = "endings") {
  Sound.play("tap");
  currentModalTab = tab;
  renderGalleryModal({
    tab: currentModalTab,
    onUnlockAll: handlers.onUnlockAllEndings
  });
  document.getElementById("gallery-modal").classList.remove("hidden");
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
    state.newlyUnlockedAchievements = [];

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
    state.turnShownAt = Date.now();
    if (state.activeSpecialEvent) Sound.play("event");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onChoose(idx) {
    Sound.play("tap");
    const elapsedMs = Date.now() - (state.turnShownAt || Date.now());
    if (elapsedMs <= 2000) {
      state.fastClickCount = (state.fastClickCount || 0) + 1;
    }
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
      if (!state.ending.isEasterEgg) {
        saveUnlockedEnding(state.ending.id);
      }
      if (state.gameMode === "dlc1" && state.selectedRole) {
        state.dlc1Sync = computeRoleplaySync(state.selectedRole, state, state.ending.id, state.choiceTypesTaken);
      }
      state.newlyUnlockedAchievements = evaluateAndSaveAchievements();
      updateTopBadges();
      Sound.play("finish");
      if (state.newlyUnlockedAchievements.length > 0) {
        showToast(`🏅 解鎖新彩蛋成就：${state.newlyUnlockedAchievements[0].title}！`);
      }
      state.phase = "result";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.slot += 1;
    prepareTurn(state, state.slot);
    state.turnShownAt = Date.now();
    if (state.activeSpecialEvent) Sound.play("event");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onToggleHud() {
    state.hudExpanded = !state.hudExpanded;
    render();
  },
  onUnlockAllEndings() {
    Sound.play("finish");
    unlockAllEndingsPermanently(ENDINGS.map(e => e.id));
    saveUnlockedAchievement("egg_all_endings");
    updateTopBadges();
    showToast("🔓 已永久開啟全部 12 種結局圖鑑（不可逆）！");
    if (state.phase === "result") render();
    renderGalleryModal({
      tab: currentModalTab,
      onUnlockAll: handlers.onUnlockAllEndings
    });
  },
  onOpenGallery: () => openGalleryModal("endings"),
  onOpenAchievements: () => openGalleryModal("achievements"),
  onCopy: copyResultText
};

function render() {
  renderApp(state, handlers);
}

// Top Bar & Modal Bindings
document.getElementById("btn-sound").addEventListener("click", () => {
  const on = Sound.toggle();
  document.getElementById("btn-sound").textContent = on ? "🔊" : "🔇";
  showToast(on ? "🔊 已開啟音效" : "🔇 已靜音");
});

document.getElementById("btn-gallery").addEventListener("click", () => openGalleryModal("endings"));
document.getElementById("btn-achievements").addEventListener("click", () => openGalleryModal("achievements"));

document.querySelectorAll("button[data-modal-tab]").forEach(btn => {
  btn.addEventListener("click", () => {
    Sound.play("tap");
    currentModalTab = btn.dataset.modalTab;
    renderGalleryModal({
      tab: currentModalTab,
      onUnlockAll: handlers.onUnlockAllEndings
    });
  });
});

document.getElementById("btn-close-gallery").addEventListener("click", () => {
  stopGalleryStickman();
  document.getElementById("gallery-modal").classList.add("hidden");
});

document.getElementById("gallery-modal").addEventListener("click", e => {
  if (e.target.id === "gallery-modal") {
    stopGalleryStickman();
    e.target.classList.add("hidden");
  }
});

updateTopBadges();
render();
