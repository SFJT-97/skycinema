export interface CarteleraRow {
  Pelicula: string;
  Fecha: string;
  Hora: string;
  Precio: string;
  ImagenURL: string;
  Estado: "Disponible" | "Agotado";
}

export interface PromoRow {
  NombreCombo: string;
  Descripcion: string;
  Precio: string;
  PdfLink: string;
}

export interface FeedbackRow {
  Fecha: string;
  Tipo: "Sugerencia" | "Consulta";
  Nombre: string;
  Mensaje: string;
  origen?: "web" | "chatbot";
  email?: string;
}

/** Input for appending a row to the Contacto sheet (columns A–D: Nombre, Email, Tipo, Mensaje). */
export interface ContactoRowInput {
  nombre: string;
  email: string;
  tipo: "Sugerencia" | "Consulta";
  mensaje: string;
}
