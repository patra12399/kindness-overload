const STORAGE_KEY = "kindness_overload_v5_unlocked";
const META_KEY = "kindness_overload_v5_meta";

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

export function getMetaProfile() {
  try {
    const raw = localStorage.getItem(META_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        points: typeof parsed.points === "number" ? parsed.points : 12,
        cardMods: parsed.cardMods && typeof parsed.cardMods === "object" ? parsed.cardMods : {},
        runsCompleted: parsed.runsCompleted || 0
      };
    }
  } catch (e) {}
  return { points: 12, cardMods: {}, runsCompleted: 0 };
}

export function saveMetaProfile(profile) {
  try {
    localStorage.setItem(META_KEY, JSON.stringify(profile));
  } catch (e) {}
}

export function awardMetaPoints(amount) {
  const p = getMetaProfile();
  p.points += amount;
  p.runsCompleted = (p.runsCompleted || 0) + 1;
  saveMetaProfile(p);
  return p;
}
