const KEY = "examResults";

const readLocal = () => JSON.parse(localStorage.getItem(KEY) || "[]");

export function currentProfileId() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  return user?.username ?? null;
}

export async function saveResult(record) {
  const entry = { id: Date.now(), ...record, profileId: currentProfileId() };
  const all = readLocal();
  all.push(entry);
  localStorage.setItem(KEY, JSON.stringify(all));
  return entry;
}

export async function loadResults() {
  const profileId = currentProfileId();

  return readLocal()
    .filter((r) => r.profileId === profileId)
    .sort((a, b) => new Date(b.takenAt) - new Date(a.takenAt));
}