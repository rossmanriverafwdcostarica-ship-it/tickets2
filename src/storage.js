const STORAGE_KEY = "ticket-classifier-history-v1";

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveHistory(result) {
  const next = [{ ...result, procesado_en: new Date().toISOString() }, ...getHistory()].slice(0, 8);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}
