/* =====================================================================
   CONFIGURACIÓN DE LA WEB DE ACVA — este es el archivo que se edita.
   Guardar y recargar la página. No hace falta tocar nada más.
   ===================================================================== */
window.ACVA = {
  contacto: {
    whatsapp: "",              // FALTA. Formato internacional sin + ni espacios: "549297XXXXXXX"
    telefono: "",              // FALTA. Como se quiere mostrar: "297 XXX-XXXX"
    email: "redes.acvadesarrollos@gmail.com",
    instagram: "https://www.instagram.com/redes.acvadesarrollos/",
    zona: "Comodoro Rivadavia · Patagonia Argentina"
  },

  // Publicidad: pegar solo el ID. Vacío = no se carga nada.
  marketing: {
    metaPixelId: "",           // ej "123456789012345"
    googleAnalyticsId: "",     // ej "G-XXXXXXXXXX"
    googleAdsId: "",           // ej "AW-XXXXXXXXX"
    googleAdsLabelLead: "",    // etiqueta de la conversión "consulta"
    // URL que recibe cada consulta (Google Apps Script, Formspree, Make…).
    // Vacío = la consulta sale por WhatsApp, o por email si no hay número.
    endpointLeads: ""
  },

  cotizador: {
    // Precio base en USD por m² final construido (dato de Gonza).
    baseUsdM2: 2200,
    minM2: 20,
    maxM2: 2000,
    inicialM2: 120,
    // Margen del rango que se muestra (0.10 = ±10 %).
    margen: 0.10,
    // LOS MULTIPLICADORES DE ABAJO SON DE EJEMPLO: confirmar con Acva.
    // 1 = precio base.
    esDeEjemplo: true,
    tipos: [
      { id: "vivienda",   nombre: "Vivienda",            factor: 1.00 },
      { id: "local",      nombre: "Local / comercial",   factor: 0.95 },
      { id: "salon",      nombre: "Salón / obra civil",  factor: 0.90 },
      { id: "ampliacion", nombre: "Ampliación",          factor: 1.05 },
      { id: "refaccion",  nombre: "Refacción integral",  factor: 0.55 }
    ],
    terminaciones: [
      { id: "estandar", nombre: "Estándar", factor: 1.00, detalle: "Materiales de calidad, terminaciones clásicas" },
      { id: "superior", nombre: "Superior", factor: 1.15, detalle: "Mejores revestimientos, aberturas y griferías" },
      { id: "premium",  nombre: "Premium",  factor: 1.35, detalle: "Diseño a medida y materiales de primera línea" }
    ],
    // Extras con monto fijo de ejemplo, en USD.
    extras: [
      { id: "proyecto", nombre: "Proyecto y planos",   usd: 4500 },
      { id: "quincho",  nombre: "Quincho con parrilla", usd: 18000 },
      { id: "cochera",  nombre: "Cochera cubierta",     usd: 12000 }
    ]
  }
};
