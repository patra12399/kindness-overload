const KEY_ENDINGS = "kindness_overload_unlocked_v8";

export function getUnlockedEndings() {
  try {
    const raw = localStorage.getItem(KEY_ENDINGS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveUnlockedEnding(id) {
  const list = getUnlockedEndings();
  if (!list.includes(id)) {
    list.push(id);
    try { localStorage.setItem(KEY_ENDINGS, JSON.stringify(list)); } catch (e) {}
  }
  return list;
}
