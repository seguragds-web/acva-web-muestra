/* =====================================================================
   OBRAS — para agregar una obra:
     1) copiar las fotos en  img/obras/
     2) copiar un bloque { ... } de abajo, pegarlo arriba de todo y completar
   categoria: "vivienda" | "civil" | "refaccion"
   estado:    "en-obra"  | "terminada"
   fotos:     lista de archivos; la primera es la portada. Vacía = "Fotos próximamente"
   ===================================================================== */
window.OBRAS = [
  {
    titulo: "Edificio en hormigón visto",
    categoria: "civil",               // confirmar nombre, categoría y estado
    estado: "en-obra",
    lugar: "Patagonia",
    descripcion: "Volumen de hormigón a la vista y grandes aberturas, en etapa de terminaciones.",
    fotos: ["img/obras/edificio-hormigon.jpg"],
    video: "https://www.instagram.com/redes.acvadesarrollos/p/DgbLNu2xnbK/"
  },
  {
    titulo: "Salón",
    categoria: "civil",
    estado: "en-obra",
    lugar: "Patagonia",
    descripcion: "Avance de obra del salón, etapa por etapa.",
    fotos: [],
    video: "https://www.instagram.com/redes.acvadesarrollos/reel/DdhzPYbJdPj/"
  },
  {
    titulo: "Proyecto finalizado · mayo 2026",
    categoria: "vivienda",            // confirmar categoría
    estado: "terminada",
    lugar: "Patagonia",
    descripcion: "Cada etapa pensada para lograr un espacio funcional para quienes lo habitan.",
    fotos: [],
    video: "https://www.instagram.com/redes.acvadesarrollos/reel/DYnNTEWpP1u/"
  },
  {
    titulo: "Hormigonado en obra",
    categoria: "civil",
    estado: "en-obra",
    lugar: "Patagonia",
    descripcion: "Trabajo con bomba de hormigón y movimiento de suelo.",
    fotos: [],
    video: "https://www.instagram.com/redes.acvadesarrollos/p/DdtYU4BxaA5/"
  }
];
