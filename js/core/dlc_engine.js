// v8.1 進階角色扮演挑戰引擎（12 選 3 ＋ 拉大分差五級 S / A / B / C / D 評分制）
import { DLC_ROLES } from "../data/dlc_roles.js";
import { shuffle } from "./engine.js";

export function drawThreeRoles() {
  return shuffle(DLC_ROLES).slice(0, 3);
}

const D_RANK_COMMENTS = [
  "太神啦！要在 7 天內完美閃過所有正確劇本、連一題都不小心演對都沒有，這比拿 S 級還難十倍，拜託收下我的膝蓋！",
  "恭喜解鎖隱藏成就！一般人亂滑都會不小心蒙對幾題，你竟然能精準踩雷到最後一天，這份反向天賦建議直接保送戲劇系！",
  "全場起立鼓掌！編劇寫了一整週的劇本被你完美反著演完，要拿到 D 級比拿 S 級還需要純粹的叛逆，你是真正的反骨奇才！"
];

function axisPenalty(actual, tgt) {
  // 高標型指標（目標 >= 68）：達標或超標零扣分
  if (tgt >= 68) return actual >= tgt ? 0 : (tgt - actual);
  // 低標型指標（目標 <= 28）：達標或更低零扣分
  if (tgt <= 28) return actual <= tgt ? 0 : (actual - tgt);
  // 中間區間指標：±3 內視為精準命中不扣分
  return Math.max(0, Math.abs(actual - tgt) - 3);
}

export function computeRoleplaySync(role, finalState, reachedEndingId, choiceTypesTaken) {
  const tgt = role.target;
  const dist = (
    axisPenalty(finalState.energy, tgt.energy) +
    axisPenalty(finalState.trust, tgt.trust) +
    axisPenalty(finalState.growth, tgt.growth) +
    axisPenalty(finalState.boundary, tgt.boundary)
  ) / 4;

  // 四維貼合度（最高 56 分，收緊分母讓高分更具含金量）
  const statScore = Math.max(0, 56 * (1 - dist / 42));

  // 行為慣性命中率（最高 30 分，1.35 次方放大完美演繹與破功之間的差距）
  const prefs = new Set(role.preferredChoices);
  const total = choiceTypesTaken.length;
  const hits = total > 0 ? choiceTypesTaken.filter(c => prefs.has(c)).length : 0;
  const misses = Math.max(0, total - hits);
  const hitRatio = total > 0 ? hits / total : 0;
  const behavScore = 30 * Math.pow(hitRatio, 1.35);

  // 結局精準對中獎勵（+14 分）
  const endedOnTarget = reachedEndingId === role.id;
  const endBonus = endedOnTarget ? 14 : 0;

  // 連續破功懲罰（容錯 1 題，第 2 題起每演歪 1 題扣 3 分）
  const oocPenalty = Math.max(0, misses - 1) * 3.0;

  const pct = Math.round(Math.max(1, Math.min(100, statScore + behavScore + endBonus - oocPenalty)));

  let tier = "D";
  let grade = "D｜史詩級反骨影帝（反向奇蹟！）";
  let badgeTag = "👑 稀有度直逼 S 級的反向神人";
  let comment = D_RANK_COMMENTS[(finalState.energy + finalState.trust + pct) % D_RANK_COMMENTS.length];

  if (pct >= 90) {
    tier = "S";
    grade = "S｜金馬影帝級神還原！";
    badgeTag = "🏆 傳說級稀缺成就";
    comment = "太扯了！從行為慣性到四維結局全部零破綻，你是把劇本直接吞進肚子裡了嗎？";
  } else if (pct >= 76) {
    tier = "A";
    grade = "A｜超入戲實力派！";
    badgeTag = "🎬 導演想簽你";
    comment = "絕大多數關鍵時刻都演得維妙維肖，只差臨門一腳就能登頂封神！";
  } else if (pct >= 50) {
    tier = "B";
    grade = "B｜差點破功的雙面演員";
    badgeTag = "🎭 大學生日常標準演技";
    comment = "有努力照劇本走，但遇到某些熟人或突發鳥事還是忍不住手滑破功啦！";
  } else if (pct >= 28) {
    tier = "C";
    grade = "C｜本能戰勝劇本！";
    badgeTag = "🌀 劇本？那是什麼能吃嗎";
    comment = "你大概只有第一天記得自己在演戲，後面直接放棄治療變回原本的自己！";
  }

  return { pct, tier, grade, badgeTag, comment, target: tgt, hits, total, endedOnTarget };
}
