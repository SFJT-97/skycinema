import { google } from "googleapis";
import { cache } from "react";
import type { CarteleraRow, PromoRow, ContactoRowInput } from "@/types/sheets";

const SHEETS_ID = process.env.GOOGLE_SHEETS_ID;
const PELIS_RANGE = "Pelis!A2:F";
const COMBOS_RANGE = "Combos!A2:D";
const CONTACTO_RANGE = "Contacto!A:D";

function getAuth() {
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  if (!key) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_KEY is not set");
  }
  const credentials = JSON.parse(key) as {
    client_email: string;
    private_key: string;
  };
  return new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

function mapCarteleraRow(row: string[]): CarteleraRow {
  return {
    Pelicula: row[0] ?? "",
    Fecha: row[1] ?? "",
    Hora: row[2] ?? "",
    Precio: row[3] ?? "",
    ImagenURL: row[4] ?? "",
    Estado: (row[5] === "Agotado" ? "Agotado" : "Disponible") as CarteleraRow["Estado"],
  };
}

function mapPromoRow(row: string[]): PromoRow {
  return {
    NombreCombo: row[0] ?? "",
    Descripcion: row[1] ?? "",
    Precio: row[2] ?? "",
    PdfLink: row[3] ?? "",
  };
}

/** Batch get Pelis + Combos in one API call; cached per request so getCartelera + getPromos share it. */
const getPelisAndCombosCached = cache(async (): Promise<{ pelis: string[][]; combos: string[][] }> => {
  // #region agent log
  fetch("http://127.0.0.1:7252/ingest/4356a3de-ad0e-46a2-ab1e-01f12a4de02e", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      location: "sheets.ts:getPelisAndCombosCached:entry",
      message: "Sheets fetch entry",
      data: { hasSheetsId: !!SHEETS_ID, sheetsIdLength: SHEETS_ID?.length ?? 0 },
      timestamp: Date.now(),
      hypothesisId: "H1",
    }),
  }).catch(() => {});
  // #endregion
  if (!SHEETS_ID) return { pelis: [], combos: [] };
  try {
    // #region agent log
    fetch("http://127.0.0.1:7252/ingest/4356a3de-ad0e-46a2-ab1e-01f12a4de02e", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "sheets.ts:before getAuth",
        message: "Attempting getAuth",
        data: { hasKey: !!process.env.GOOGLE_SERVICE_ACCOUNT_KEY, keyLength: process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.length ?? 0 },
        timestamp: Date.now(),
        hypothesisId: "H2",
      }),
    }).catch(() => {});
    // #endregion
    const auth = getAuth();
    const sheets = google.sheets({ version: "v4", auth });
    const res = await sheets.spreadsheets.values.batchGet({
      spreadsheetId: SHEETS_ID,
      ranges: [PELIS_RANGE, COMBOS_RANGE],
    });
    const valueRanges = res.data.valueRanges ?? [];
    const pelis = (valueRanges[0]?.values ?? []) as string[][];
    const combos = (valueRanges[1]?.values ?? []) as string[][];
    // #region agent log
    fetch("http://127.0.0.1:7252/ingest/4356a3de-ad0e-46a2-ab1e-01f12a4de02e", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "sheets.ts:after batchGet",
        message: "BatchGet success",
        data: {
          valueRangesLength: valueRanges.length,
          pelisRows: pelis.length,
          combosRows: combos.length,
          firstPelisRowLen: pelis[0]?.length ?? 0,
        },
        timestamp: Date.now(),
        hypothesisId: "H4",
        runId: "H5",
      }),
    }).catch(() => {});
    // #endregion
    return { pelis, combos };
  } catch (e) {
    // #region agent log
    const errMsg = e instanceof Error ? e.message : String(e);
    fetch("http://127.0.0.1:7252/ingest/4356a3de-ad0e-46a2-ab1e-01f12a4de02e", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "sheets.ts:catch",
        message: "Sheets batchGet error",
        data: { errorMessage: errMsg },
        timestamp: Date.now(),
        hypothesisId: "H3",
      }),
    }).catch(() => {});
    // #endregion
    return { pelis: [], combos: [] };
  }
});

export async function getCartelera(): Promise<CarteleraRow[]> {
  const { pelis } = await getPelisAndCombosCached();
  return pelis.filter((r) => r.length > 0).map(mapCarteleraRow);
}

export async function getPromos(): Promise<PromoRow[]> {
  const { combos } = await getPelisAndCombosCached();
  return combos.filter((r) => r.length > 0).map(mapPromoRow);
}

export async function appendContactoRow(row: ContactoRowInput): Promise<void> {
  if (!SHEETS_ID) throw new Error("GOOGLE_SHEETS_ID is not set");
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });
  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEETS_ID,
    range: CONTACTO_RANGE,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [[row.nombre, row.email, row.tipo, row.mensaje]],
    },
  });
}
