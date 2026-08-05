import { classifyTicket } from "./src/classifier.js";
import { buildPrompt } from "./src/prompt.js";
import { clearHistory, exportHistory, getHistory, saveHistory } from "./src/storage.js";

const form = document.getElementById("ticketForm");
const output = document.getElementById("jsonOutput");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const ticketId = document.getElementById("ticketId").value;
  const ticketText = document.getElementById("ticketText").value;
  const result = classifyTicket(ticketId, ticketText);
  output.textContent = JSON.stringify(result, null, 2);
  document.getElementById("resultBadges").hidden = false;
  document.getElementById("categoryBadge").textContent = `Categoría: ${result.categoria}`;
  document.getElementById("priorityBadge").textContent = `Prioridad: ${result.prioridad}`;
  document.getElementById("reviewBadge").textContent = result.requiere_revision_humana ? "Revisión humana" : "Validación estándar";
  const prompt = buildPrompt(ticketId, ticketText);
  output.dataset.prompt = prompt;
  document.getElementById("promptOutput").textContent = prompt;
  document.getElementById("copyJsonButton").disabled = false;
  document.getElementById("copyPromptButton").disabled = false;
  renderHistory(saveHistory(result));
});


document.getElementById("clearButton").addEventListener("click", () => {
  form.reset();
  document.getElementById("ticketId").value = "TCK-001";
  output.textContent = "Complete el formulario.";
  document.getElementById("resultBadges").hidden = true;
  document.getElementById("characterCount").textContent = "0 / 1500";
  document.getElementById("promptOutput").textContent = "Clasifique un ticket para visualizar el prompt.";
  document.getElementById("copyJsonButton").disabled = true;
  document.getElementById("copyPromptButton").disabled = true;
  document.getElementById("ticketText").focus();
});


const ticketTextInput = document.getElementById("ticketText");
ticketTextInput.addEventListener("input", () => {
  document.getElementById("characterCount").textContent = `${ticketTextInput.value.length} / 1500`;
});


document.getElementById("sampleButton").addEventListener("click", () => {
  document.getElementById("ticketId").value = "TCK-101";
  ticketTextInput.value = "Desde las 8:10 nadie puede entrar al portal de producción. Somos 43 agentes, aparece error 503 y no tenemos alternativa.";
  ticketTextInput.dispatchEvent(new Event("input"));
});


async function copyText(value) {
  await navigator.clipboard.writeText(value);
}

document.getElementById("copyJsonButton").addEventListener("click", () => copyText(output.textContent));
document.getElementById("copyPromptButton").addEventListener("click", () => copyText(document.getElementById("promptOutput").textContent));


function renderHistory(history = getHistory()) {
  const list = document.getElementById("historyList");
  if (history.length === 0) {
    list.innerHTML = "<li>No hay tickets guardados.</li>";
    return;
  }
  list.replaceChildren(...history.map((item) => {
    const row = document.createElement("li");
    row.textContent = `${item.ticket_id} · ${item.categoria} · ${item.prioridad}`;
    return row;
  }));
}

document.getElementById("clearHistoryButton").addEventListener("click", () => {
  clearHistory();
  renderHistory([]);
});
renderHistory();

document.getElementById("exportHistoryButton").addEventListener("click", () => exportHistory());
