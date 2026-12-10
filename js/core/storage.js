const KEY_ENDINGS = "kindness_overload_unlocked_v8";
const KEY_ALL_UNLOCKED = "kindness_overload_all_unlocked_v8";
const KEY_ACHIEVEMENTS = "kindness_overload_achievements_v8";

export function getUnlockedEndings() {
  try {
    const raw = localStorage.getItem(KEY_ENDINGS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveUnlockedEnding(id) {
  if (!id) return getUnlockedEndings();
  const list = getUnlockedEndings();
  if (!list.includes(id)) {
    list.push(id);
    try { localStorage.setItem(KEY_ENDINGS, JSON.stringify(list)); } catch (e) {}
  }
  return list;
}

export function isAllEndingsUnlocked() {
  try {
    return localStorage.getItem(KEY_ALL_UNLOCKED) === "1";
  } catch (e) {
    return false;
  }
}

export function unlockAllEndingsPermanently(allEndingIds) {
  const unique = Array.from(new Set([...getUnlockedEndings(), ...allEndingIds]));
  try {
    localStorage.setItem(KEY_ENDINGS, JSON.stringify(unique));
    localStorage.setItem(KEY_ALL_UNLOCKED, "1");
  } catch (e) {}
  return unique;
}

export function getUnlockedAchievements() {
  try {
    const raw = localStorage.getItem(KEY_ACHIEVEMENTS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveUnlockedAchievement(id) {
  if (!id) return { list: getUnlockedAchievements(), isNew: false };
  const list = getUnlockedAchievements();
  if (!list.includes(id)) {
    list.push(id);
    try { localStorage.setItem(KEY_ACHIEVEMENTS, JSON.stringify(list)); } catch (e) {}
    return { list, isNew: true };
  }
  return { list, isNew: false };
}
