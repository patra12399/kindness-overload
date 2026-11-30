import { CARDS } from "./data/cards.js";
import { DLC_ROLES } from "./data/dlc_roles.js";
import { DLC_DECK_CARDS } from "./data/dlc_deck.js";
import { Sound } from "./core/audio.js";
import { saveUnlockedEnding, getMetaProfile, saveMetaProfile, awardMetaPoints } from "./core/storage.js";
import { TOTAL_TURNS, createInitialState, drawDraftOptions, prepareTurn, rerollChoices, resolveChoice, evaluateEnding } from "./core/engine.js";
import { drawThreeRoles, computeRoleplaySync, buildStarterDeckForRole, prepareDlc2Turn, playDlc2Card, playDlc2Fallback, drawDlc2UpgradeChoices, getCardDisplayName, finalizeDlc2Run } from "./core/dlc_engine.js";
import { renderApp, renderGalleryModal, renderWorkshopModal, updateTopBadges, showToast } from "./ui/renderer.js";

let state = createInitialState();
state.gameMode = "base";

function copyResultText() {
  const end = state.ending;
  let head = `【善意過量：你是不是團隊裡的濫好人？】`;
  if (state.gameMode === "dlc1" && state.dlc1Sync) {
    head = `【善意過量 DLC1 角色扮演】扮演「${state.selectedRole.title}」同步率 ${state.dlc1Sync.pct}%（${state.dlc1Sync.grade}）`;
  } else if (state.gameMode === "dlc2" && state.dlc2Final) {
    head = `【善意過量 DLC2 策略卡牌】使用「${state.selectedRole.title}」總分 ${state.dlc2Final.avgScore} 分（${state.dlc2Final.rank}）`;
  }
  const text = [
    head,
    `最終結局：${end.emoji} ${end.title}「${end.subtitle}」`,
    `📊 四維｜精力 ${state.energy}・信任 ${state.trust}・他人成長 ${state.growth}・自我界線 ${state.boundary}`,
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
  onSwitchItemTab(sub) {
    Sound.play("tap");
    state.itemGallerySub = sub;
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
    const role = DLC_ROLES.find(r => r.id === roleId);
    state.selectedRole = role;
    if (state.gameMode === "dlc1") {
      state.phase = "cast_reveal";
    } else if (state.gameMode === "dlc2") {
      const { deck, sealedCardName } = buildStarterDeckForRole(role);
      state.dlc2Deck = deck;
      state.dlc2Cooldowns = {};
      if (sealedCardName) showToast(`🔒 角色特性：已封印【${sealedCardName}】！`);
      state.phase = "cast_reveal";
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onConfirmCast() {
    Sound.play("tap");
    if (state.gameMode === "dlc2") {
      prepareDlc2Turn(state, state.slot);
    } else {
      state.draftTitle = "開局起手道具（3 選 1）";
      state.draftSub = state.gameMode === "dlc1" && state.selectedRole
        ? `你正在扮演【${state.selectedRole.emoji} ${state.selectedRole.title}】，挑 1 張順手道具出發！`
        : "挑 1 張順手的防雷道具或心法出發！";
      state.draftOptions = drawDraftOptions(state);
      state.phase = "draft";
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onPickCard(cardId) {
    Sound.play("card");
    const card = CARDS.find(c => c.id === cardId);
    if (card) {
      state.heldCards.push(card);
      if (card.kind === "active") state.activeUses[card.id] = card.uses;
    }
    prepareTurn(state, state.slot);
    if (state.activeSpecialEvent) Sound.play("event");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onToggleCard(cardId) {
    if (state.phase !== "scene") return;
    if ((state.activeUses[cardId] || 0) <= 0) return;
    Sound.play("card");
    if (cardId === "card_need_probe") {
      if (state.probeActive) { showToast("本關已開啟讀心透視鏡！"); return; }
      state.activeUses[cardId] -= 1;
      state.probeActive = true;
      showToast("🔍 已透視目前選項的隱藏走向！");
      render();
      return;
    }
    if (cardId === "card_reroll_mind") {
      if (state.isForcedOnly) { showToast("強制特殊狀況下無法重新思考！"); return; }
      state.activeUses[cardId] -= 1;
      rerollChoices(state);
      showToast("🔄 冷靜三秒！重新想到 4 個新回應！");
      render();
      return;
    }
    state.armedCardId = state.armedCardId === cardId ? null : cardId;
    render();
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
        awardMetaPoints(5);
      } else {
        awardMetaPoints(3);
      }
      updateTopBadges();
      Sound.play("finish");
      state.phase = "result";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.slot += 1;
    if (state.slot === 4) {
      state.draftTitle = "週中強化補給（3 選 1）";
      state.draftSub = "來到週四轉折點，挑出第二張王牌應對後半週！";
      state.draftOptions = drawDraftOptions(state);
      state.phase = "draft";
    } else {
      prepareTurn(state, state.slot);
      if (state.activeSpecialEvent) Sound.play("event");
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onPlayDlc2Card(handIdx) {
    Sound.play("card");
    playDlc2Card(state, handIdx);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onDlc2Fallback(mode) {
    Sound.play("event");
    playDlc2Fallback(state, mode);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onNextDlc2() {
    Sound.play("tap");
    if (state.slot >= TOTAL_TURNS || state.earlyEndingId) {
      state.dlc2Final = finalizeDlc2Run(state);
      state.ending = state.dlc2Final.ending;
      saveUnlockedEnding(state.ending.id);
      awardMetaPoints(state.dlc2Final.metaReward);
      updateTopBadges();
      Sound.play("finish");
      state.phase = "dlc2_result";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if ([2, 4, 6].includes(state.slot)) {
      state.dlc2UpgradePool = drawDlc2UpgradeChoices(state);
      state.phase = "dlc2_upgrade";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.slot += 1;
    prepareDlc2Turn(state, state.slot);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onDlc2Upgrade(cardId) {
    Sound.play("card");
    const target = state.dlc2Deck.find(c => c.id === cardId);
    if (target) target.level = Math.min(3, (target.level || 1) + 1);
    showToast(`⬆️ 進化成功！【${getCardDisplayName(target)}】！`);
    state.slot += 1;
    prepareDlc2Turn(state, state.slot);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onDlc2AddCard(cardId) {
    Sound.play("card");
    const card = DLC_DECK_CARDS.find(c => c.id === cardId);
    if (card) {
      state.dlc2Deck.push({ ...card, level: 1 });
      showToast(`➕ 【${card.name}】已加入你的牌庫！`);
    }
    state.slot += 1;
    prepareDlc2Turn(state, state.slot);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onToggleHud() {
    state.hudExpanded = !state.hudExpanded;
    render();
  },
  onOpenWorkshop() {
    Sound.play("tap");
    renderWorkshopModal(handlers);
    document.getElementById("modal-workshop").classList.remove("hidden");
  },
  onAdjustMetaCard(cardId, statKey, dir) {
    const meta = getMetaProfile();
    if (!meta.cardMods[cardId]) meta.cardMods[cardId] = { energy: 0, trust: 0, growth: 0, boundary: 0 };
    const cur = meta.cardMods[cardId][statKey] || 0;
    if (dir > 0) {
      if (cur >= 4 || meta.points <= 0) return;
      meta.cardMods[cardId][statKey] = cur + 1;
      meta.points -= 1;
    } else {
      if (cur <= -4) return;
      meta.cardMods[cardId][statKey] = cur - 1;
      meta.points += 1;
    }
    Sound.play("tap");
    saveMetaProfile(meta);
    updateTopBadges();
    renderWorkshopModal(handlers);
    if (state.phase === "dlc2_scene") render();
  },
  onCopy: copyResultText
};

function render() {
  renderApp(state, handlers);
}

// Global UI bindings
document.getElementById("btn-sound").addEventListener("click", () => {
  Sound.enabled = !Sound.enabled;
  document.getElementById("btn-sound").textContent = Sound.enabled ? "🔊" : "🔇";
  if (Sound.enabled) Sound.play("tap");
});

document.getElementById("btn-workshop").addEventListener("click", handlers.onOpenWorkshop);
document.getElementById("btn-close-workshop").addEventListener("click", () => {
  document.getElementById("modal-workshop").classList.add("hidden");
});
document.getElementById("btn-reset-workshop").addEventListener("click", () => {
  const meta = getMetaProfile();
  let refunded = 0;
  Object.values(meta.cardMods || {}).forEach(m => {
    ["energy", "trust", "growth", "boundary"].forEach(k => { refunded += (m[k] || 0); });
  });
  meta.points += refunded;
  meta.cardMods = {};
  saveMetaProfile(meta);
  updateTopBadges();
  renderWorkshopModal(handlers);
  showToast("🔄 已重置所有卡牌微調並退還點數！");
});
document.getElementById("modal-workshop").addEventListener("click", ev => {
  if (ev.target.id === "modal-workshop") document.getElementById("modal-workshop").classList.add("hidden");
});

document.getElementById("btn-gallery").addEventListener("click", () => {
  Sound.play("tap");
  renderGalleryModal();
  document.getElementById("modal-gallery").classList.remove("hidden");
});
document.getElementById("btn-close-gallery").addEventListener("click", () => {
  document.getElementById("modal-gallery").classList.add("hidden");
});
document.getElementById("modal-gallery").addEventListener("click", ev => {
  if (ev.target.id === "modal-gallery") document.getElementById("modal-gallery").classList.add("hidden");
});

updateTopBadges();
render();
