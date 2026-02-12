export const CINEBOT_GREETING =
  "¡Buenas! ¿Cómo te ayudo hoy? Puedo contarte sobre horarios, películas de la semana, promociones o ubicación. Si querés dejar una sugerencia o consulta, decime y te paso el formulario.";

export const CINEBOT_SUGGESTION_PROMPT =
  "¡Dale! Para dejar tu sugerencia o consulta necesito tu nombre y el mensaje. Escribí tu nombre primero y después tu mensaje, o decime «quiero dejar sugerencia» y te guío.";

export const CINEBOT_OUT_OF_SCOPE =
  "Solo puedo ayudarte con horarios, películas de la semana, promociones y ubicación. Si querés dejar una sugerencia o consulta, decime y te guío.";

export type Intent =
  | "horarios"
  | "peliculas"
  | "precios"
  | "promociones"
  | "ubicacion"
  | "sugerencia"
  | "chiste"
  | "curiosidad"
  | "unknown";

const HORARIOS_KEYWORDS = ["horario", "horarios", "hora", "cuándo", "cuando", "día", "dias"];
const PELICULAS_KEYWORDS = ["película", "pelicula", "películas", "peliculas", "cartelera", "estrenos"];
const PRECIOS_KEYWORDS = ["precio", "precios", "entrada", "cuesta", "valor"];
const PROMOCIONES_KEYWORDS = ["promo", "promos", "promoción", "promocion", "combo", "combos"];
const UBICACION_KEYWORDS = ["ubicación", "ubicacion", "dirección", "direccion", "dónde", "donde", "lugar", "san juan"];
const SUGERENCIA_KEYWORDS = ["sugerencia", "sugerencias", "consulta", "consultas", "escribir", "dejar mensaje", "contacto"];
const CHISTE_KEYWORDS = ["chiste", "chistes", "reíte", "reir", "broma", "gracioso", "contame un chiste"];
const CURIOSIDAD_KEYWORDS = ["curiosidad", "curiosidades", "dato", "datos", "sabías", "sabias", "curioso", "curioso de cine"];

const CHISTES_CINE: string[] = [
  "¿Por qué la película de terror se fue al psicólogo? Porque tenía muchas secuelas.",
  "¿Cuál es el colmo de un actor? Tener un papel secundario en una película de papel.",
  "¿Qué le dice una película a otra? Con permiso, voy a pasar al baño... ¡por la ventana! (por la ventana de la sala).",
  "¿Por qué los actores no usan GPS? Porque siempre están buscando su ubicación.",
  "¿Qué hace un director de cine en el desierto? ¡Corta!",
  "¿Cuál es la bebida favorita del cine? Pop-cola.",
  "¿Por qué el pochoclo fue al cine? Para ver una película de acción... ¡y explotar de emoción!",
  "¿Qué le dice una butaca a otra? ¿Ves la misma función que yo?",
];

const CURIOSIDADES_CINE: string[] = [
  "En «Titanic», la escena del beso en la proa se filmó con Leo y Kate resfriados: hacía tanto frío que el vapor que sale de sus bocas es real.",
  "La frase «¡Que la fuerza te acompañe!» de Star Wars fue rechazada en el primer doblaje al español; al final la dejaron y se volvió icónica.",
  "En «Psicosis», el grito de Janet Leigh se usó en muchas películas después: es uno de los sonidos más reutilizados del cine.",
  "«E.T.» y «Poltergeist» se filmaron al mismo tiempo; por eso la misma casa aparece en ambas (y Spielberg dirigió una y produjo la otra).",
  "El actor que hace a Darth Vader (James Earl Jones) y el que se pone el traje (David Prowse) son personas distintas; la voz se grabó aparte.",
  "En «El Resplandor», Kubrick hizo repetir la escena de la puerta más de 100 veces a Shelley Duvall hasta que el llanto fuera «real».",
  "La máscara de «Scream» está inspirada en «El grito» de Munch y en la cara de la madre del asesino de la vida real que inspiró la historia.",
  "En «Jurassic Park», el rugido del T-Rex es una mezcla de sonido de elefante, tigre, cocodrilo y hasta de un perro jugando con un hueso.",
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function matchIntent(text: string): Intent {
  const lower = text.toLowerCase().trim();
  if (HORARIOS_KEYWORDS.some((k) => lower.includes(k))) return "horarios";
  if (PELICULAS_KEYWORDS.some((k) => lower.includes(k))) return "peliculas";
  if (PRECIOS_KEYWORDS.some((k) => lower.includes(k))) return "precios";
  if (PROMOCIONES_KEYWORDS.some((k) => lower.includes(k))) return "promociones";
  if (UBICACION_KEYWORDS.some((k) => lower.includes(k))) return "ubicacion";
  if (SUGERENCIA_KEYWORDS.some((k) => lower.includes(k))) return "sugerencia";
  if (CHISTE_KEYWORDS.some((k) => lower.includes(k))) return "chiste";
  if (CURIOSIDAD_KEYWORDS.some((k) => lower.includes(k))) return "curiosidad";
  return "unknown";
}

export type GetResponseResult = { text: string; showMap?: boolean };

export function getResponse(
  message: string,
  context: { carteleraSummary?: string; promosSummary?: string }
): GetResponseResult {
  const intent = matchIntent(message);

  switch (intent) {
    case "horarios":
      return { text: "Los horarios dependen de cada función. Mirá la sección «Cartelera» en esta misma página que tiene fecha y hora de cada peli. Si querés, hacé scroll y la ves al toque." };
    case "peliculas":
      return {
        text: context.carteleraSummary
          ? `Esta semana tenemos: ${context.carteleraSummary} Mirá la cartelera más abajo en la página para ver fechas y horarios.`
          : "Las pelis de la semana están en la sección «Cartelera» en esta página. Bajá un poco y las ves con fecha y hora.",
      };
    case "precios":
      return { text: "La entrada es gratis. Los combos y promos están en la sección «Combos para compartir»; si querés el menú en PDF, entrá a Promos en la página." };
    case "promociones":
      return {
        text: context.promosSummary
          ? `Tenemos combos para compartir: ${context.promosSummary} Bajate el menú desde la sección «Promos» en esta misma página.`
          : "Tenemos combos para compartir. En la sección «Promos» de esta página vas a ver los precios y un link para bajarte el menú en PDF.",
      };
    case "ubicacion":
      return {
        text: "Estamos en San Juan, Argentina. Acá te dejo el mapa para que veas cómo llegar.",
        showMap: true,
      };
    case "sugerencia":
      return { text: CINEBOT_SUGGESTION_PROMPT };
    case "chiste":
      return { text: pickRandom(CHISTES_CINE) };
    case "curiosidad":
      return { text: pickRandom(CURIOSIDADES_CINE) };
    default:
      return { text: CINEBOT_OUT_OF_SCOPE };
  }
}

export { matchIntent };
