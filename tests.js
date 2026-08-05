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
  }
];

export function runAutomatedTests() {
  return cases.map((testCase, index) => {
    const result = classifyTicket(`TEST-${index + 1}`, testCase.text);
    const passed = VALID_CATEGORIES.includes(result.categoria)
      && VALID_PRIORITIES.includes(result.prioridad)
      && result.categoria === testCase.expectedCategory;
    return { name: testCase.name, passed, result };
  });
}

if (typeof document === "undefined") {
  const results = runAutomatedTests();
  results.forEach((item) => console.log(`${item.passed ? "✓" : "✗"} ${item.name}`));
  if (results.some((item) => !item.passed)) process.exitCode = 1;
}
