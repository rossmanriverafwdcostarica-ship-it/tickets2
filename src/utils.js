export function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function includesAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

export function extractPeople(text) {
  const match = text.match(/\b(\d{1,4})\s+(usuarios?|agentes?|personas?)\b/);
  return match ? Number(match[1]) : null;
}

export function limitWords(text, maximum) {
  const words = text.trim().replace(/\s+/g, " ").split(" ").filter(Boolean);
  return words.length > maximum ? `${words.slice(0, maximum).join(" ")}...` : words.join(" ");
}
