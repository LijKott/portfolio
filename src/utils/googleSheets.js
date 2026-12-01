// Paste the ID from your sheet's link here:
// https://docs.google.com/spreadsheets/d/<THIS PART>/edit
// The sheet has to be shared as "Anyone with the link can view"
export const SHEET_ID = "1RUH7z6QSkTpkkVqgoVlyP1wFa2Vb8OvFiHiwwWoQd_8";

// Turns CSV text into rows of cells (handles commas and quotes inside cells)
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c == '"' && text[i + 1] == '"') {
        cell += '"';
        i++;
      } else if (c == '"') {
        inQuotes = false;
      } else {
        cell += c;
      }
    } else if (c == '"') {
      inQuotes = true;
    } else if (c == ",") {
      row.push(cell);
      cell = "";
    } else if (c == "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c != "\r") {
      cell += c;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

// Gets one tab of the sheet as a list of objects, using the first row as the names
// Example: { "Award Name": "...", "Description": "...", ... }
export async function fetchSheet(tabName) {
  if (!SHEET_ID) return [];

  const url = "https://docs.google.com/spreadsheets/d/" + SHEET_ID +
    "/gviz/tq?tqx=out:csv&headers=1&sheet=" + encodeURIComponent(tabName);
  const res = await fetch(url);
  if (!res.ok) throw new Error("Google Sheets request failed");

  const [headers, ...rows] = parseCsv(await res.text());
  return rows
    .filter((row) => row.some((cell) => cell.trim()))
    .map((row) => Object.fromEntries(headers.map((header, i) => [header.trim(), (row[i] || "").trim()])));
}

// "Rust, Leadership" -> ["Rust", "Leadership"]
export function splitSkills(text) {
  if (!text) return [];
  return text.split(",").map((skill) => skill.trim()).filter(Boolean);
}
