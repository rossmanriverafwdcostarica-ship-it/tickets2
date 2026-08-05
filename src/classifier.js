import { extractPeople, includesAny, limitWords, normalizeText } from "./utils.js";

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

export function detectPriority(text) {
  const people = extractPeople(text);
  const production = text.includes("produccion");
  const multiplePeople = (people !== null && people > 1)
    || includesAny(text, ["nadie", "todos los usuarios", "varios usuarios", "varias personas"]);
  const totalBlock = includesAny(text, ["no puedo", "no puede", "impide", "bloqueado", "no funciona"]);
  const dataRisk = includesAny(text, ["perdida de datos", "datos corruptos", "corrupcion de datos"]);
  const securityRisk = includesAny(text, ["ataque activo", "cuenta comprometida", "acceso no autorizado"]);

  if ((production && multiplePeople && totalBlock) || dataRisk || securityRisk) {
    return {
      priority: "critica",
      reason: "La evidencia describe impacto crítico por alcance, ambiente o riesgo explícito."
    };
  }

  const noWorkaround = includesAny(text, ["sin alternativa", "no hay alternativa", "no tenemos alternativa", "sin workaround"]);
  const deadline = includesAny(text, ["cierra manana", "cierre manana", "menos de 24 horas", "vence hoy"]);
  const billing = includesAny(text, CATEGORY_TERMS.facturacion);

  if ((totalBlock && noWorkaround) || (billing && deadline)) {
    return {
      priority: "alta",
      reason: "La evidencia describe un bloqueo sin alternativa o impacto financiero con plazo próximo."
    };
  }

  const workaround = includesAny(text, ["puedo seguir", "alternativa temporal", "mediante", "descarga csv", "workaround"]);
  const question = includesAny(text, ["como puedo", "consulta", "no hay ningun error", "sin errores"]);

  if (workaround || includesAny(text, ["lento", "lentitud", "tarda", "parcial"])) {
    return {
      priority: "media",
      reason: "Existe afectación parcial o una alternativa temporal."
    };
  }

  if (question) {
    return {
      priority: "baja",
      reason: "Es una consulta o solicitud sin interrupción confirmada."
    };
  }

  return {
    priority: "media",
    reason: "Existe una afectación, pero faltan datos para confirmar un impacto mayor."
  };
}

export function classifyTicket(ticketId, ticketText) {
  const text = normalizeText(ticketText);
  const priority = detectPriority(text);
  return {
    ticket_id: ticketId.trim(),
    categoria: detectCategory(text),
    prioridad: priority.priority,
    resumen: limitWords(ticketText, 30),
    motivo_clasificacion: priority.reason
  };
}
