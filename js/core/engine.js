import { OPENING_EVENTS } from "../data/openings.js";
import { RANDOM_DEBUFFS, FUNNY_JOKES } from "../data/debuffs.js";
import { NPCS } from "../data/npcs.js";
import { SCENES } from "../data/scenes.js";
import { CARDS } from "../data/cards.js";
import { SPECIAL_EVENTS } from "../data/events.js";
import { ENDINGS } from "../data/endings.js";

export const TOTAL_TURNS = 7;

export function clamp(v, lo = 0, hi = 100) {
  return Math.max(lo, Math.min(hi, v));
}

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function formatNpcText(text, npcName) {
  if (!text) return "";
  return text.replace(/\{npc\}/g, npcName);
}

/** 75% -> 4 options; 15% -> 3 or 5 options (7.5% each); 10% -> 2 or 6 options (5% each) */
export function rollOptionCount() {
  const r = Math.random();
  if (r < 0.75) return 4;
  if (r < 0.825) return 3;
  if (r < 0.90) return 5;
  if (r < 0.95) return 2;
  return 6;
}

export function createInitialState() {
  // Randomly select 3 out of 6 NPCs for this run!
  const allNpcIds = shuffle(Object.keys(NPCS));
  const castIds = allNpcIds.slice(0, 3);
  const npcState = {};
  castIds.forEach(id => {
    npcState[id] = { bond: 0, dep: 0, growth: 0, encounters: 0 };
  });

  const opening = OPENING_EVENTS[Math.floor(Math.random() * OPENING_EVENTS.length)];
  return {
    phase: "cover", // cover | cast_reveal | draft | scene | feedback | result
    slot: 1,
    openingEvent: opening,
    energy: opening.stats.energy,
    trust: opening.stats.trust,
    growth: opening.stats.growth,
    boundary: opening.stats.boundary,
    depDebt: 0,
    emoDrain: 0,
    empowerCount: 0,
    refuseCount: 0,
    overhelpCount: 0,
    burnoutTriggered: false,
    castIds,
    npcState,
    extremeFlags: { pleaser: 0, cold: 0 },
    usedSceneIds: new Set(),
    heldCards: [],
    activeUses: {},
    armedCardId: null,
    probeActive: false,
    currentScene: null,
    currentNpcId: null,
    currentChoices: [],
    lockedChoiceIdx: null,
    isForcedOnly: false,
    activeSpecialEvent: null,
    rolledCount: 4,
    lastFeedback: null,
    history: [],
    draftOptions: [],
    draftTitle: "",
    draftSub: "",
    hudExpanded: false,
    earlyEndingId: null,
    earlyEndingDay: null,
    activeDebuffs: [],
    debuffsTriggeredCount: 0,
    newDebuffNotice: null,
    lastDeltas: null,
    lastCardTriggers: [],
    ending: null
  };
}

export function drawDraftOptions(state) {
  const heldIds = new Set(state.heldCards.map(c => c.id));
  const pool = shuffle(CARDS.filter(c => !heldIds.has(c.id)));
  return pool.slice(0, 3);
}

export function selectSceneAndNpc(state, slot) {
  const activeSet = new Set(state.castIds);
  const avail = SCENES.filter(s => !state.usedSceneIds.has(s.id));
  const eligible = avail.filter(s => !s.exclusiveNpcId || activeSet.has(s.exclusiveNpcId));

  // Pick one of the 3 active cast NPCs (balanced screen time across the 7 turns)
  const minEnc = Math.min(...state.castIds.map(id => state.npcState[id].encounters));
  const leastSeen = state.castIds.filter(id => state.npcState[id].encounters === minEnc);
  const defaultNpcId = leastSeen[Math.floor(Math.random() * leastSeen.length)];

  // 1. Priority: Extreme Escalation Chain (Shared extreme chain OR active NPC's extreme crisis)
  const extPool = [];
  if (state.extremeFlags.pleaser > 0) {
    extPool.push(...eligible.filter(s => s.slot === slot && s.requiresExtreme === "pleaser"));
  }
  if (state.extremeFlags.cold > 0) {
    extPool.push(...eligible.filter(s => s.slot === slot && s.requiresExtreme === "cold"));
  }
  if (slot >= 3 && (state.depDebt >= 4 || state.extremeFlags.pleaser > 0 || state.extremeFlags.cold > 0)) {
    extPool.push(...eligible.filter(s => s.npcExtreme));
  }
  if (extPool.length > 0 && Math.random() < 0.70) {
    const sc = extPool[Math.floor(Math.random() * extPool.length)];
    return { scene: sc, npcId: sc.exclusiveNpcId || defaultNpcId };
  }

  // 2. Priority: Active NPC Exclusive Storylines (30% on Day 1, 42% on Days 2-7 -> guarantees all 60 exclusive scenes!)
  const exclPool = eligible.filter(s => Boolean(s.exclusiveNpcId));
  if (exclPool.length > 0 && Math.random() < (slot === 1 ? 0.30 : 0.42)) {
    const slotExcl = exclPool.filter(s => s.slot === slot);
    const pickPool = slotExcl.length > 0 ? slotExcl : exclPool;
    // Prefer least-seen NPC if present in pickPool
    const leastExcl = pickPool.filter(s => leastSeen.includes(s.exclusiveNpcId));
    const finalExcl = leastExcl.length > 0 ? leastExcl : pickPool;
    const sc = finalExcl[Math.floor(Math.random() * finalExcl.length)];
    return { scene: sc, npcId: sc.exclusiveNpcId };
  }

  // 3. Priority: Per-NPC Causal Chain (Shared chain scenes)
  const sharedSlot = eligible.filter(s => !s.exclusiveNpcId && s.slot === slot);
  const nst = state.npcState[defaultNpcId];
  const causalPool = [];
  if (nst.dep >= 1) causalPool.push(...sharedSlot.filter(s => s.requiresNpcDep));
  if (nst.growth >= 1) causalPool.push(...sharedSlot.filter(s => s.requiresNpcGrowth));
  if (causalPool.length > 0 && Math.random() < 0.72) {
    return { scene: causalPool[Math.floor(Math.random() * causalPool.length)], npcId: defaultNpcId };
  }

  // 4. Regular Shared Pool matching slot (fallback to any eligible)
  const reg = sharedSlot.filter(s => !s.requiresExtreme && !s.requiresNpcDep && !s.requiresNpcGrowth);
  const pool = reg.length > 0 ? reg : (sharedSlot.length > 0 ? sharedSlot : eligible);
  const sc = pool[Math.floor(Math.random() * pool.length)] || SCENES[0];
  return { scene: sc, npcId: sc.exclusiveNpcId || defaultNpcId };
}

export function prepareTurn(state, slot) {
  const { scene, npcId } = selectSceneAndNpc(state, slot);
  state.currentScene = scene;
  state.currentNpcId = npcId;
  state.usedSceneIds.add(scene.id);

  // Sample dynamic number of choices (2 to 6) from the 8-option pool
  const k = rollOptionCount();
  state.rolledCount = k;
  let choices = shuffle(scene.choices).slice(0, k);
  state.lockedChoiceIdx = null;
  state.isForcedOnly = false;
  state.activeSpecialEvent = null;

  // Special Condition Check (12% base chance, or 35% crisis chance when energy <= 25)
  const evProb = state.energy <= 25 ? 0.35 : 0.12;
  if (Math.random() < evProb) {
    let ev;
    if (state.energy <= 25 && Math.random() < 0.55) {
      ev = SPECIAL_EVENTS[0]; // forced blackout
    } else {
      ev = SPECIAL_EVENTS[Math.floor(Math.random() * SPECIAL_EVENTS.length)];
    }
    state.activeSpecialEvent = ev;

    if (ev.kind === "forced_only") {
      state.isForcedOnly = true;
      choices = ev.forcedChoices.slice();
    } else if (ev.kind === "lock_choice" && choices.length > 1) {
      state.lockedChoiceIdx = Math.floor(Math.random() * choices.length);
    } else if (ev.kind === "stat_debuff" || ev.kind === "stat_buff") {
      state.energy = clamp(state.energy + ev.fx.energy);
      state.trust = clamp(state.trust + ev.fx.trust);
      state.growth = clamp(state.growth + ev.fx.growth);
      state.boundary = clamp(state.boundary + ev.fx.boundary);
      if (state.energy <= 0) state.burnoutTriggered = true;
    } else if (ev.kind === "bonus_choice") {
      choices.push(ev.bonusChoice);
    }
  }

  // Tick existing temporary debuffs & occasionally roll 1 funny campus debuff (gentle rate, never frustrating)
  state.newDebuffNotice = null;
  state.activeDebuffs = (state.activeDebuffs || []).map(d => {
    if (d.remTurns > 0) return { ...d, remTurns: d.remTurns - 1 };
    return d;
  }).filter(d => d.remTurns === -1 || d.remTurns > 0);

  if (slot >= 2 && slot <= 6 && state.activeDebuffs.length === 0 && state.debuffsTriggeredCount < 2 && Math.random() < 0.22) {
    const pick = RANDOM_DEBUFFS[Math.floor(Math.random() * RANDOM_DEBUFFS.length)];
    state.activeDebuffs.push({ ...pick, remTurns: pick.duration });
    state.debuffsTriggeredCount += 1;
    state.newDebuffNotice = pick;
  }

  // Inject 0-1 hilarious useless joke response on normal turns (55% chance)
  if (!state.isForcedOnly && Math.random() < 0.55) {
    const joke = FUNNY_JOKES[Math.floor(Math.random() * FUNNY_JOKES.length)];
    choices = shuffle([...choices, { ...joke, isJoke: true }]);
  }

  state.currentChoices = choices;
  state.armedCardId = null;
  state.probeActive = false;
  state.phase = "scene";
}

export function rerollChoices(state) {
  if (state.isForcedOnly || !state.currentScene) return false;
  state.currentChoices = shuffle(state.currentScene.choices).slice(0, 4);
  state.lockedChoiceIdx = null;
  state.rolledCount = 4;
  return true;
}

export function resolveChoice(state, choiceIdx) {
  const choice = state.currentChoices[choiceIdx];
  const scene = state.currentScene;
  const npc = NPCS[state.currentNpcId];
  const mult = npc.multipliers[choice.type] || { energy: 1, trust: 1, growth: 1, boundary: 1, depBonus: 0 };

  // 7-turn punchy scaling (x1.12)
  let de = Math.round(choice.fx.energy * mult.energy * 1.12);
  let dt = Math.round(choice.fx.trust * mult.trust * 1.12);
  const rawG = choice.type === "deflect" ? Math.min(1, choice.fx.growth) : choice.fx.growth;
  let dg = Math.round(rawG * mult.growth * 1.12);
  const rawB = choice.fx.boundary > 0 ? Math.round(choice.fx.boundary * 0.78) : choice.fx.boundary;
  let db = Math.round(rawB * mult.boundary * 1.12);
  let depDelta = (choice.dep || 0) + ((choice.type === "overhelp" || choice.type === "extreme_overhelp") ? (mult.depBonus || 0) : 0);
  const emoDelta = choice.emoDrain || 0;

  const heldIds = new Set(state.heldCards.map(c => c.id));
  const cardTriggers = [];

  if (heldIds.has("card_golden_20") && choice.type === "empower") {
    if (de < 0) de = Math.min(0, de + 3);
    dg += 4;
    cardTriggers.push("⏱️ 20 分鐘速成教學生效");
  }
  if (heldIds.has("card_gentle_no") && ["refuse", "extreme_refuse", "deflect", "conditional"].includes(choice.type)) {
    if (dt < 0) dt = Math.min(0, dt + 4);
    db += 3;
    cardTriggers.push("🛡️ 高情商拒絕話術生效");
  }
  if (heldIds.has("card_three_wheels") && ["overhelp", "extreme_overhelp", "empower"].includes(choice.type)) {
    de += 4;
    cardTriggers.push("🍃 幫完就放手回血 +4");
  }
  if (heldIds.has("card_co_design") && (scene.category === "report" || scene.category === "club")) {
    dg += 4;
    dt += 2;
    cardTriggers.push("🤝 分工拆解達人生效");
  }
  if (heldIds.has("card_emo_filter") && scene.category === "emotion") {
    if (de < 0) de = Math.min(0, de + 5);
    db += 4;
    cardTriggers.push("🎧 情緒降噪耳機生效");
  }
  if (heldIds.has("card_low_power") && state.energy < 45 && de < 0) {
    de = Math.trunc(de * 0.65);
    cardTriggers.push("🔋 省電模式減耗");
  }

  const armed = state.armedCardId;
  if (armed && (state.activeUses[armed] || 0) > 0) {
    state.activeUses[armed] -= 1;
    if (armed === "card_breathe_pause") {
      de += 18;
      cardTriggers.push("☕ 冰美式續命：精力 +18");
    } else if (armed === "card_shared_pact") {
      if (de < 0) de = Math.trunc(de * 0.5);
      dg += 9;
      depDelta -= 1;
      cardTriggers.push("📜 白紙黑字分工表：減耗且成長 +9");
    } else if (armed === "card_kind_translator") {
      if (dt < 0) dt = 0;
      dt += 4;
      cardTriggers.push("💬 語氣柔焦濾鏡：不扣信任還 +4");
    } else if (armed === "card_declutter_debt") {
      depDelta -= 2;
      de += 10;
      db += 7;
      cardTriggers.push("✂️ 人情債大掃除：消債並回血");
    }
  }

  // Apply any active funny campus debuffs
  const fxObj = { energy: de, trust: dt, growth: dg, boundary: db };
  (state.activeDebuffs || []).forEach(db => {
    const def = RANDOM_DEBUFFS.find(x => x.id === db.id);
    if (def && def.apply) {
      const msg = def.apply(fxObj, choice.type);
      if (msg) cardTriggers.push(msg);
    }
  });
  de = fxObj.energy; dt = fxObj.trust; dg = fxObj.growth; db = fxObj.boundary;

  state.energy = clamp(state.energy + de);
  state.trust = clamp(state.trust + dt);
  state.growth = clamp(state.growth + dg);
  state.boundary = clamp(state.boundary + db);
  state.lastDeltas = { energy: de, trust: dt, growth: dg, boundary: db };
  state.lastCardTriggers = cardTriggers.slice();
  state.depDebt = Math.max(0, state.depDebt + depDelta);
  state.emoDrain += emoDelta;

  const nst = state.npcState[state.currentNpcId];
  nst.encounters += 1;
  nst.bond += dt;

  let extremeWarning = "";
  if (choice.type === "extreme_overhelp") {
    nst.dep += 2;
    state.extremeFlags.pleaser += 1;
    state.overhelpCount += 1;
    extremeWarning = "🔥 極端代勞警報：你無底線扛下這一切，接下來可能引爆「依賴雪崩」連鎖事件！";
  } else if (choice.type === "overhelp") {
    nst.dep += 1;
    state.overhelpCount += 1;
  } else if (choice.type === "empower" || choice.type === "conditional") {
    nst.growth += 1;
    if (choice.type === "empower") state.empowerCount += 1;
  } else if (choice.type === "extreme_refuse") {
    state.extremeFlags.cold += 1;
    state.refuseCount += 1;
    extremeWarning = "❄️ 極端衝突警報：你的超硬開嗆殺傷力十足，接下來可能觸發「關係結冰」連鎖事件！";
  } else if (choice.type === "refuse" || choice.type === "deflect") {
    state.refuseCount += 1;
  }

  if (state.energy <= 0) state.burnoutTriggered = true;

  state.history.push({
    slot: state.slot,
    day: scene.day,
    npcName: npc.name,
    npcAvatar: npc.avatar,
    title: formatNpcText(scene.title, npc.name),
    isExtremeChain: Boolean(scene.requiresExtreme),
    isChain: Boolean(scene.requiresNpcDep || scene.requiresNpcGrowth),
    hadSpecialEvent: Boolean(state.activeSpecialEvent)
  });

  let earlyEndWarning = null;
  if (choice.earlyEnd) {
    state.earlyEndingId = choice.earlyEnd;
    state.earlyEndingDay = state.slot;
    earlyEndWarning = "⚡ 觸發極端提前結局！你的這個關鍵決定直接翻轉了本週走向，這趟旅程將提前結算！";
  }

  state.lastFeedback = {
    npc,
    npcReaction: choice.type === "joke" ? `${npc.name}愣了三秒忍不住笑出來：「你認真的嗎？算了我自己想辦法啦哈哈哈！」` : formatNpcText(npc.reactions[choice.type] || "", npc.name),
    short: formatNpcText(choice.short, npc.name),
    long: formatNpcText(choice.long, npc.name),
    extremeWarning,
    earlyEndWarning,
    deltas: { energy: de, trust: dt, growth: dg, boundary: db },
    cardTriggers
  };
  state.armedCardId = null;
  state.phase = "feedback";
}

export function evaluateEnding(st) {
  if (st.earlyEndingId) {
    const forced = ENDINGS.find(item => item.id === st.earlyEndingId);
    if (forced) return forced;
  }
  const { energy: e, trust: t, growth: g, boundary: b, depDebt: dep, emoDrain: emo, empowerCount: emp, refuseCount: ref, burnoutTriggered: burn } = st;
  let id = "kindness_wanderer";
  if (e <= 22 || (burn && e < 32)) id = "burnout_firefighter";
  else if (emo >= 2 && e <= 62 && b <= 48) id = "emotional_sponge";
  else if (t >= 72 && e <= 48 && b <= 42) id = "saint_mode";
  else if (((dep >= 5 && g <= 26) || (dep >= 4 && g <= 20)) && t >= 42) id = "omnipotent_tool";
  else if (dep >= 3 && g <= 40 && e <= 66) id = "anxious_babysitter";
  else if (e >= 50 && t >= 66 && g >= 62 && b >= 52 && dep <= 1) id = "mature_collaborator";
  else if (g >= 56 && emp >= 3) id = "growth_catalyst";
  else if (e >= 68 && b >= 52 && t <= 36) id = "hands_off_boss";
  else if (e >= 64 && g <= 40 && t <= 54 && ref >= 3) id = "invisible_drifter";
  else if (b >= 58 && e >= 60 && t >= 54 && g >= 40) id = "gentle_architect";
  else if (e >= 58 && t >= 52 && b >= 46) id = "social_energy_master";
  return ENDINGS.find(item => item.id === id) || ENDINGS[ENDINGS.length - 1];
}
