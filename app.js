import { classifyTicket } from "./src/classifier.js";
import { buildPrompt } from "./src/prompt.js";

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
  output.dataset.prompt = buildPrompt(ticketId, ticketText);
});


document.getElementById("clearButton").addEventListener("click", () => {
  form.reset();
  document.getElementById("ticketId").value = "TCK-001";
  output.textContent = "Complete el formulario.";
  document.getElementById("resultBadges").hidden = true;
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
