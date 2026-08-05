import { VALID_CATEGORIES, VALID_PRIORITIES } from "./src/constants.js";
import { classifyTicket } from "./src/classifier.js";

const cases = [
  {
    name: "Detectar acceso",
    text: "No puedo iniciar sesión en el portal.",
    expectedCategory: "acceso"
  },
  {
    name: "Detectar facturación",
    text: "La factura tiene un cobro duplicado.",
    expectedCategory: "facturacion"
  },
  {
    name: "Detectar problema técnico",
    text: "La pantalla muestra error 503.",
    expectedCategory: "tecnico"
  },
  {
    name: "Detectar solicitud",
    text: "¿Cómo puedo cambiar el idioma del portal?",
    expectedCategory: "solicitud"
  },
  {
    name: "Prioridad crítica",
    text: "Producción no funciona para 43 agentes y no hay alternativa.",
    expectedCategory: "tecnico",
    expectedPriority: "critica"
  },
  {
    name: "Prioridad alta",
    text: "No puedo pagar la factura, vence hoy y no hay alternativa.",
    expectedCategory: "facturacion",
    expectedPriority: "alta"
  },
  {
    name: "Prioridad media",
    text: "La pantalla está lenta, pero puedo seguir mediante descarga CSV.",
    expectedCategory: "tecnico",
    expectedPriority: "media"
  },
  {
    name: "Urgente no aumenta prioridad",
    text: "URGENTE. La pantalla tarda 40 segundos, pero puedo seguir mediante descarga CSV.",
    expectedCategory: "tecnico",
    expectedPriority: "media"
  },
  {
    name: "Prioridad baja",
    text: "Consulta: ¿cómo puedo cambiar el idioma? No hay ningún error.",
    expectedCategory: "solicitud",
    expectedPriority: "baja"
  }
];

export function runAutomatedTests() {
  return cases.map((testCase, index) => {
    const result = classifyTicket(`TEST-${index + 1}`, testCase.text);
    const validSummary = result.resumen.split(/\s+/).filter(Boolean).length <= 30;
    const validStructure = typeof result.ticket_id === "string"
      && Array.isArray(result.datos_faltantes)
      && typeof result.requiere_revision_humana === "boolean";
    const passed = validSummary
      && validStructure
      && VALID_CATEGORIES.includes(result.categoria)
      && VALID_PRIORITIES.includes(result.prioridad)
      && result.categoria === testCase.expectedCategory
      && (!testCase.expectedPriority || result.prioridad === testCase.expectedPriority);
    return { name: testCase.name, passed, result };
  });
}

if (typeof document === "undefined") {
  const results = runAutomatedTests();
  results.forEach((item) => console.log(`${item.passed ? "✓" : "✗"} ${item.name}`));
  if (results.some((item) => !item.passed)) process.exitCode = 1;
}


function renderBrowserTests() {
  const results = runAutomatedTests();
  const passed = results.filter((item) => item.passed).length;
  document.getElementById("testSummary").textContent = `${passed} de ${results.length} pruebas aprobadas.`;
  document.getElementById("testResults").replaceChildren(...results.map((item) => {
    const row = document.createElement("li");
    row.textContent = `${item.passed ? "APROBADA" : "FALLIDA"} · ${item.name}`;
    return row;
  }));
}

if (typeof document !== "undefined") {
  document.getElementById("runTestsButton").addEventListener("click", renderBrowserTests);
}
