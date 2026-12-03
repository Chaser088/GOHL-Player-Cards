import fs from "fs";
import path from "path";

// The sheet export the whole site is built from. Replace this file (or point
// this constant at a new export) and redeploy to update the cards.
const CSV_PATH = path.join(
  process.cwd(),
  "Desktop",
  "GOHL-Player-Cards",
  "GOHL Data 2026_27 - Sheet2 (1).csv"
);

export type Stat = { label: string; value: number };

export type Player = {
  slug: string;
  rank: number;
  name: string;
  team: string;
  number: string;
  position: string;
  dob: string;
  gamesPlayed: number;
  toiPerGame: string;
  goals: number;
  assists: number;
  points: number;
  plusMinus: number;
  ratings: { defense: number; offense: number; sleeper: number; overall: number };
  defense: Stat[];
  shooting: Stat[];
  playdriving: Stat[];
};

// [card label, CSV percentile column]
const DEFENSE: [string, string][] = [
  ["Hits", "Hits/60 P"],
  ["Net xG", "NetxG/60 P"],
  ["Corsi", "Corsi For% P"],
  ["Fenwick", "Fenwick For % P"],
  ["Shot Blocks", "ShotB/60 P"],
  ["xG Against", "OxG/60 P"],
  ["Discipline", "Pen/60 P"],
  ["Plus/Minus", "Plus/Minus P"],
];

const SHOOTING: [string, string][] = [
  ["Goals", "G/60 P"],
  ["Shots", "S/60 P"],
  ["On Goal", "SOG/60 P"],
  ["xG", "xG/60 P"],
  ["Chances", "SC/60 P"],
  ["Finishing", "Finishing P"],
  ["Shooting %", "Shooting % P"],
  ["Goals vs xG", "FAE P"],
];

const PLAYDRIVING: [string, string][] = [
  ["Points", "P/60 P"],
  ["Primarys", "Primarys/60 P"],
  ["1st Assists", "First Assist P"],
  ["Pen. Drawn", "PenD/60 P"],
  ["Ice Time", "TOI P"],
];

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c !== "\r") cell += c;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

// Handles "55%", "-", "" and plain numbers.
function num(v: string | undefined): number {
  const n = parseFloat((v ?? "").replace("%", ""));
  return Number.isFinite(n) ? n : 0;
}

const pct = (v: string | undefined) =>
  Math.max(0, Math.min(100, Math.round(num(v))));

// Sheet stores total ice time as "minutes:seconds:00".
function toiPerGame(total: string, games: number): string {
  const [m, s] = total.split(":").map(Number);
  if (!games || !Number.isFinite(m)) return "–";
  const secs = Math.round((m * 60 + (s || 0)) / games);
  return `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
}

function formatDob(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso || "–";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

let cache: Player[] | null = null;

export function getPlayers(): Player[] {
  if (cache) return cache;

  const [header, ...rows] = parseCsv(
    fs.readFileSync(CSV_PATH, "utf8").replace(/^﻿/, "")
  );
  const col = new Map(header.map((h, i) => [h.trim(), i]));
  const records = rows
    .filter((r) => r[col.get("Player")!]?.trim())
    .map((r) => (name: string) => r[col.get(name)!]?.trim() ?? "");

  const stats = (get: (n: string) => string, defs: [string, string][]) =>
    defs.map(([label, column]) => ({ label, value: pct(get(column)) }));

  const seen = new Map<string, number>();
  const players = records
    .sort((a, b) => num(b("OVR")) - num(a("OVR")))
    .map((get, i): Player => {
      let slug = slugify(get("Player"));
      const n = seen.get(slug) ?? 0;
      seen.set(slug, n + 1);
      if (n) slug = `${slug}-${slugify(get("Team"))}`;
      const games = num(get("Games played"));
      return {
        slug,
        rank: i + 1,
        name: get("Player"),
        team: get("Team"),
        number: get("Shirt number"),
        position: get("Position"),
        dob: formatDob(get("Date of birth")),
        gamesPlayed: games,
        toiPerGame: toiPerGame(get("Time on ice"), games),
        goals: num(get("Goals")),
        assists: num(get("First Assist")) + num(get("Second assist")),
        points: num(get("Points")),
        plusMinus: num(get("Plus/minus")),
        ratings: {
          defense: pct(get("Defensive P")),
          offense: pct(get("Offensive P")),
          sleeper: pct(get("Sleeper P")),
          overall: pct(get("OVR P")),
        },
        defense: stats(get, DEFENSE),
        shooting: stats(get, SHOOTING),
        playdriving: stats(get, PLAYDRIVING),
      };
    });

  cache = players;
  return players;
}

export function getPlayer(slug: string): Player | undefined {
  return getPlayers().find((p) => p.slug === slug);
}
