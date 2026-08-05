import { includesAny, limitWords, normalizeText } from "./utils.js";

const CATEGORY_TERMS = {
  acceso: ["iniciar sesion", "login", "contrasena", "permiso", "acceso", "autenticacion"],
  facturacion: ["factura", "cobro", "pago", "reembolso", "suscripcion"],
  solicitud: ["como puedo", "solicito", "cambiar el idioma", "dar de alta"],
  tecnico: ["error", "lento", "lentitud", "no funciona", "caido", "503", "pantalla"]
};

export function detectCategory(text) {
  if (includesAny(text, CATEGORY_TERMS.facturacion)) return "facturacion";
  if (includesAny(text, CATEGORY_TERMS.acceso)) return "acceso";
  if (includesAny(text, CATEGORY_TERMS.solicitud)) return "solicitud";
  if (includesAny(text, CATEGORY_TERMS.tecnico)) return "tecnico";
  return "otro";
}

export function classifyTicket(ticketId, ticketText) {
  const text = normalizeText(ticketText);
  return {
    ticket_id: ticketId.trim(),
    categoria: detectCategory(text),
    prioridad: "media",
    resumen: limitWords(ticketText, 30)
  };
}
