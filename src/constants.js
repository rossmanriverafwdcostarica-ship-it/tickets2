export const CATEGORY_TERMS = {
  acceso: ["iniciar sesion", "login", "contrasena", "permiso", "acceso", "autenticacion"],
  facturacion: ["factura", "cobro", "pago", "reembolso", "suscripcion"],
  solicitud: ["como puedo", "solicito", "cambiar el idioma", "dar de alta"],
  tecnico: ["error", "lento", "lentitud", "no funciona", "caido", "503", "pantalla"]
};

export const ACTIONS_BY_CATEGORY = {
  acceso: "Solicitar el mensaje exacto y validar ambiente, alcance y alternativa.",
  facturacion: "Solicitar el identificador de la factura y validar el movimiento con Finanzas.",
  tecnico: "Confirmar ambiente, alcance y hora de inicio; luego recopilar evidencia técnica.",
  solicitud: "Compartir el procedimiento aprobado o dirigir la solicitud al equipo responsable.",
  otro: "Solicitar una descripción del problema, impacto, ambiente y resultado esperado."
};

export const VALID_CATEGORIES = ["acceso", "facturacion", "tecnico", "solicitud", "otro"];
export const VALID_PRIORITIES = ["critica", "alta", "media", "baja"];
