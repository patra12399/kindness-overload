const STORAGE_KEY = "kindness_overload_v3_unlocked";

export function getUnlockedEndings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveUnlockedEnding(endingId) {
  try {
    const list = getUnlockedEndings();
    if (!list.includes(endingId)) {
      list.push(endingId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {}
}
