import { DLC_ROLES } from "../data/dlc_roles.js";
import { DLC_DECK_CARDS } from "../data/dlc_deck.js";
import { NPCS } from "../data/npcs.js";
import { clamp, shuffle, selectSceneAndNpc, formatNpcText, evaluateEnding } from "./engine.js";
import { getMetaProfile } from "./storage.js";

export function drawThreeRoles() {
  return shuffle(DLC_ROLES).slice(0, 3);
}

// --- DLC 1: Roleplay 1-100% Sync Scoring ---
function axisPenalty(actual, tgt) {
  // 高標型指標（目標 >= 65）：超標不扣分！
  if (tgt >= 65) return actual >= tgt ? 0 : (tgt - actual);
  // 低標型指標（目標 <= 30）：更低更入戲，不扣分！
  if (tgt <= 30) return actual <= tgt ? 0 : (actual - tgt);
  // 中間區間指標：±4 內視為精準命中不扣分
  return Math.max(0, Math.abs(actual - tgt) - 4);
}

export function computeRoleplaySync(role, finalState, reachedEndingId, choiceTypesTaken) {
  const tgt = role.target;
  const dist = (
    axisPenalty(finalState.energy, tgt.energy) +
    axisPenalty(finalState.trust, tgt.trust) +
    axisPenalty(finalState.growth, tgt.growth) +
    axisPenalty(finalState.boundary, tgt.boundary)
  ) / 4;
  const statScore = Math.max(0, 70 * (1 - dist / 55));

  const prefs = new Set(role.preferredChoices);
  const hitRatio = choiceTypesTaken.length > 0
    ? choiceTypesTaken.filter(c => prefs.has(c)).length / choiceTypesTaken.length
    : 0;
  // 考量隨機選項與強制事件，達 72% 行為吻合即給滿 20 分演技分
  const behavScore = 20 * Math.min(1, hitRatio / 0.72);
  const endBonus = reachedEndingId === role.id ? 10 : 0;

  const pct = Math.round(Math.max(1, Math.min(100, statScore + behavScore + endBonus)));
  let grade = "C｜徹底破功啦！";
  let comment = "你的內心本能還是戰勝了劇本，演到一半直接變成原本的自己！";
  if (pct >= 90) {
    grade = "S｜金馬影帝級神還原！";
    comment = "太扯了！你完全抓到這位角色的核心精髓與行為慣性，從頭到尾零破功！";
  } else if (pct >= 75) {
    grade = "A｜超入戲實力派！";
    comment = "絕大多數關鍵時刻都演得維妙維肖，只差一點點就能完美貼合！";
  } else if (pct >= 56) {
    grade = "B｜差點破功的雙面演員";
    comment = "你有努力照劇本走，但遇到某些熟人還是忍不住手滑選了別條路！";
  }
  return { pct, grade, comment, target: tgt };
}

// --- DLC 2: Roguelike Deckbuilder Engine ---
export function getCardDisplayName(card) {
  const lvl = Math.max(1, Math.min(3, card.level || 1));
  if (card.names && card.names[lvl - 1]) return card.names[lvl - 1];
  return card.name;
}

export function getCardNextName(card) {
  const nextIdx = Math.min(2, card.level || 1);
  if (card.names && card.names[nextIdx]) return card.names[nextIdx];
  return card.name + "＋";
}

export function getCardStars(card) {
  const lvl = card.level || 1;
  return lvl === 3 ? "★★" : (lvl === 2 ? "★" : "");
}

export function buildStarterDeckForRole(role) {
  let deck = DLC_DECK_CARDS.filter(c => (c.starter || c.type === "filler") && !c.roleOnly).map(c => ({ ...c, level: 1 }));
  const sealedType = role.dlc2.sealedType;
  let sealedCardName = null;
  if (sealedType) {
    let removed = false;
    deck = deck.filter(c => {
      if (!removed && c.type === sealedType) {
        removed = true;
        sealedCardName = c.name;
        return false;
      }
      return true;
    });
  }
  const sig = DLC_DECK_CARDS.find(c => c.roleOnly === role.id);
  if (sig) deck.push({ ...sig, level: 1 });
  return { deck, sealedCardName, signatureCardName: sig ? sig.name : null };
}

export function computeDlc2CardOutcome(card, sceneCategory, role) {
  const meta = getMetaProfile();
  const adj = (meta.cardMods && meta.cardMods[card.id]) || { energy: 0, trust: 0, growth: 0, boundary: 0 };
  const lvl = card.level || 1;
  const base = card.base;
  const ctx = (card.ctxMod && card.ctxMod[sceneCategory]) || { energy: 0, trust: 0, growth: 0, boundary: 0, note: "一般效果" };

  const fx = {};
  ["energy", "trust", "growth", "boundary"].forEach(k => {
    let v = base[k] + ctx[k] + (adj[k] || 0);
    if (lvl > 1) {
      const bonus = (lvl - 1) * 2;
      if (k === "energy" && v < 0) v = Math.min(0, v + bonus);
      else if (v > 0) v += bonus;
    }
    fx[k] = v;
  });

  const d2 = role.dlc2;
  let roleTag = null;
  if (d2.buffType === card.type) {
    roleTag = { kind: "buff", text: `🟢 角色強化：${d2.buffDesc}` };
    if (card.type === "sacrifice") { fx.trust += 4; fx.energy += 2; }
    else if (card.type === "aigo") { fx.trust += 4; fx.boundary += 3; }
    else if (card.type === "empower") { fx.growth += 5; fx.trust += 2; }
    else if (card.type === "cooperate") { fx.growth += 4; fx.trust += 3; }
    else if (card.type === "boundary") { fx.energy += 4; fx.boundary += 4; }
  }
  if (d2.debuffType === card.type) {
    roleTag = { kind: "debuff", text: `💀 角色反效果：${d2.debuffDesc}` };
    if (card.type === "aigo") { fx.trust -= 7; }
    else if (card.type === "boundary") { fx.energy -= 5; fx.trust -= 4; }
    else if (card.type === "cooperate") { fx.growth = Math.trunc(fx.growth * 0.5); fx.energy -= 3; }
    else if (card.type === "empower") { fx.energy -= 4; }
    else if (card.type === "sacrifice") { fx.energy -= 5; fx.boundary -= 4; }
  }

  return { fx, ctxNote: ctx.note || "一般效果", roleTag };
}

export function prepareDlc2Turn(state, slot) {
  const { scene, npcId } = selectSceneAndNpc(state, slot);
  state.currentScene = scene;
  state.currentNpcId = npcId;
  state.usedSceneIds.add(scene.id);
  if (!state.dlc2Cooldowns) state.dlc2Cooldowns = {};

  // Separate funny filler cards vs normal strategy cards (respecting 3-turn cooldown)
  const allFillers = state.dlc2Deck.filter(c => c.type === "filler");
  const allNormals = state.dlc2Deck.filter(c => c.type !== "filler");
  const availFillers = allFillers.filter(c => !(state.dlc2Cooldowns[c.id] > 0));
  const availNormals = allNormals.filter(c => !(state.dlc2Cooldowns[c.id] > 0));

  // Guarantee 1 or 2 funny filler cards into EVERY 4-card hand!
  const wantFillers = Math.min(allFillers.length, Math.random() < 0.5 ? 1 : 2);
  let chosenFillers = [];
  if (availFillers.length >= wantFillers) {
    chosenFillers = shuffle(availFillers).slice(0, wantFillers);
  } else {
    const sortedFillers = [...allFillers].sort((a, b) => (state.dlc2Cooldowns[a.id] || 0) - (state.dlc2Cooldowns[b.id] || 0));
    chosenFillers = sortedFillers.slice(0, wantFillers);
  }

  const needNormals = Math.max(0, 4 - chosenFillers.length);
  let chosenNormals = [];
  if (availNormals.length >= needNormals) {
    chosenNormals = shuffle(availNormals).slice(0, needNormals);
  } else {
    const sortedNormals = [...allNormals].sort((a, b) => (state.dlc2Cooldowns[a.id] || 0) - (state.dlc2Cooldowns[b.id] || 0));
    chosenNormals = sortedNormals.slice(0, needNormals);
  }

  state.dlc2Hand = shuffle([...chosenFillers, ...chosenNormals]);
  state.phase = "dlc2_scene";
}

export function playDlc2Card(state, handIdx) {
  const card = state.dlc2Hand[handIdx];
  const scene = state.currentScene;
  const npc = NPCS[state.currentNpcId];
  const { fx, ctxNote, roleTag } = computeDlc2CardOutcome(card, scene.category, state.selectedRole);

  state.energy = clamp(state.energy + fx.energy);
  state.trust = clamp(state.trust + fx.trust);
  state.growth = clamp(state.growth + fx.growth);
  state.boundary = clamp(state.boundary + fx.boundary);
  state.lastDeltas = { ...fx };
  state.lastCardTriggers = roleTag ? [roleTag.text] : [];

  const nst = state.npcState[state.currentNpcId];
  nst.encounters += 1;
  nst.bond += fx.trust;

  if (card.type === "sacrifice") {
    state.depDebt += 2;
    nst.dep += 2;
    state.overhelpCount += 1;
    if (scene.category === "emotion") state.emoDrain += 2;
  } else if (card.type === "empower" || card.type === "cooperate") {
    nst.growth += 1;
    state.empowerCount += 1;
  } else if (card.type === "aigo" && scene.category === "emotion") {
    state.emoDrain += 1;
  } else if (card.type === "boundary") {
    state.refuseCount += 1;
  }
  if (state.energy <= 0) state.burnoutTriggered = true;

  const reactTypeMap = {
    empower: "empower",
    cooperate: "empower",
    aigo: "conditional",
    boundary: "refuse",
    sacrifice: "overhelp"
  };

  state.history.push({
    slot: state.slot,
    day: scene.day,
    npcName: npc.name,
    title: formatNpcText(scene.title, npc.name),
    playedCard: `${card.icon} ${getCardDisplayName(card)}`,
    ctxNote
  });

  // Decrement existing cooldowns by 1, then lock the played card for the next 3 rounds!
  if (!state.dlc2Cooldowns) state.dlc2Cooldowns = {};
  Object.keys(state.dlc2Cooldowns).forEach(cid => {
    state.dlc2Cooldowns[cid] = Math.max(0, state.dlc2Cooldowns[cid] - 1);
    if (state.dlc2Cooldowns[cid] === 0) delete state.dlc2Cooldowns[cid];
  });
  state.dlc2Cooldowns[card.id] = 3;

  state.lastFeedback = {
    npc,
    card,
    ctxNote,
    roleTag,
    npcReaction: formatNpcText(npc.reactions[reactTypeMap[card.type] || "conditional"] || "", npc.name),
    deltas: fx
  };
  state.phase = "dlc2_feedback";
}

export function playDlc2Fallback(state, mode) {
  const scene = state.currentScene;
  const npc = NPCS[state.currentNpcId];
  let fx, title, note, react;
  if (mode === "freeze") {
    fx = { energy: -4, trust: -5, growth: 0, boundary: 0 };
    title = "😵‍💫 腦袋當機放空一回合";
    note = "手牌跟現場完全對不上，你盯著訊息呆愣三秒什麼都沒說出口…";
    react = `${npc.name}滿臉問號地揮揮手：「欸你還好嗎？怎麼突然斷線了？」`;
  } else {
    fx = { energy: 2, trust: -8, growth: 0, boundary: 3 };
    title = "🤪 緊張到已讀亂回貼圖";
    note = "大腦一片空白，你手滑傳了一張超不搭嘎的搞笑迷因貼圖，場面瞬間社死！";
    react = `${npc.name}盯著你傳的貼圖沉默五秒：「……你現在是在敷衍我嗎？」`;
  }

  state.energy = clamp(state.energy + fx.energy);
  state.trust = clamp(state.trust + fx.trust);
  state.growth = clamp(state.growth + fx.growth);
  state.boundary = clamp(state.boundary + fx.boundary);
  const nst = state.npcState[state.currentNpcId];
  nst.encounters += 1;
  nst.bond += fx.trust;

  if (!state.dlc2Cooldowns) state.dlc2Cooldowns = {};
  Object.keys(state.dlc2Cooldowns).forEach(cid => {
    state.dlc2Cooldowns[cid] = Math.max(0, state.dlc2Cooldowns[cid] - 1);
    if (state.dlc2Cooldowns[cid] === 0) delete state.dlc2Cooldowns[cid];
  });

  state.history.push({
    slot: state.slot,
    day: scene.day,
    npcName: npc.name,
    title: formatNpcText(scene.title, npc.name),
    playedCard: title,
    ctxNote: note
  });

  state.lastFeedback = {
    npc,
    card: { icon: mode === "freeze" ? "😵‍💫" : "🤪", name: title, level: 1 },
    ctxNote: note,
    roleTag: null,
    npcReaction: react,
    deltas: fx
  };
  state.phase = "dlc2_feedback";
}

export function drawDlc2UpgradeChoices(state) {
  const upgradable = shuffle(state.dlc2Deck.filter(c => (c.level || 1) < 3)).slice(0, 2);
  const heldIds = new Set(state.dlc2Deck.map(c => c.id));
  const sealedType = state.selectedRole.dlc2.sealedType;
  const newCards = shuffle(
    DLC_DECK_CARDS.filter(c => !c.roleOnly && !heldIds.has(c.id) && c.type !== sealedType)
  ).slice(0, 2);
  return { upgradable, newCards };
}

export function finalizeDlc2Run(state) {
  const avgScore = Math.round((state.energy + state.trust + state.growth + state.boundary) / 4);
  const ending = evaluateEnding(state);
  let rank = "B｜穩健通關";
  if (avgScore >= 82) rank = "S｜策略卡牌大師！";
  else if (avgScore >= 70) rank = "A｜策略牌手！";
  else if (avgScore < 52) rank = "C｜翻車預警！";
  const metaReward = avgScore >= 80 ? 8 : (avgScore >= 65 ? 6 : 4);
  return { avgScore, rank, ending, metaReward };
}
