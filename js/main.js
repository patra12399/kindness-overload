import { CARDS } from "./data/cards.js";
import { Sound } from "./core/audio.js";
import { saveUnlockedEnding } from "./core/storage.js";
import { TOTAL_TURNS, createInitialState, drawDraftOptions, prepareTurn, rerollChoices, resolveChoice, evaluateEnding } from "./core/engine.js";
import { renderApp, renderGalleryModal, updateGalleryCount, showToast } from "./ui/renderer.js";

let state = createInitialState();

function copyResultText() {
  const end = state.ending;
  const text = [
    `【善意過量：你是不是團隊裡的濫好人？】`,
    `我的 7 天測驗結局：${end.emoji} ${end.title}（${end.badge}）`,
    `「${end.subtitle}」`,
    `📊 結算｜精力 ${state.energy}・信任 ${state.trust}・他人成長 ${state.growth}・自我界線 ${state.boundary}`,
    `💡 ${end.takeaway}`
  ].join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast("✅ 已複製測驗結果，可直接貼到群組！"))
      .catch(() => fallbackCopy(text));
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
  try {
    document.execCommand("copy");
    showToast("✅ 已複製測驗結果！");
  } catch (e) {
    showToast("無法自動複製，請截圖分享！");
  }
  document.body.removeChild(ta);
}

const handlers = {
  onStart() {
    Sound.play("tap");
    state = createInitialState();
    state.draftTitle = "開局起手道具（3 選 1）";
    state.draftSub = "先看清楚上面這 3 位夥伴的個性，再挑一張最順手的心法或道具出發！";
    state.draftOptions = drawDraftOptions(state);
    state.phase = "draft";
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
      if (state.probeActive) {
        showToast("本關已開啟讀心透視鏡！");
        return;
      }
      state.activeUses[cardId] -= 1;
      state.probeActive = true;
      showToast("🔍 已透視目前選項的隱藏走向與極端風險！");
      render();
      return;
    }

    if (cardId === "card_reroll_mind") {
      if (state.isForcedOnly) {
        showToast("強制特殊狀況下無法重新思考！");
        return;
      }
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
    resolveChoice(state, idx);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  onNext() {
    Sound.play("tap");
    if (state.slot >= TOTAL_TURNS) {
      state.ending = evaluateEnding(state);
      saveUnlockedEnding(state.ending.id);
      updateGalleryCount();
      Sound.play("finish");
      state.phase = "result";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.slot += 1;
    if (state.slot === 4) {
      state.draftTitle = "週中強化補給（3 選 1）";
      state.draftSub = "來到週四轉折點！前半週的選擇即將引爆因果或極端連鎖，挑出第二張王牌！";
      state.draftOptions = drawDraftOptions(state);
      state.phase = "draft";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      prepareTurn(state, state.slot);
      if (state.activeSpecialEvent) Sound.play("event");
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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

document.getElementById("btn-sound").addEventListener("click", () => {
  Sound.enabled = !Sound.enabled;
  document.getElementById("btn-sound").textContent = Sound.enabled ? "🔊 音效" : "🔇 靜音";
  if (Sound.enabled) Sound.play("tap");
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
  if (ev.target.id === "modal-gallery") {
    document.getElementById("modal-gallery").classList.add("hidden");
  }
});

updateGalleryCount();
render();
