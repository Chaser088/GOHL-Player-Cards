"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ringColor } from "./Ring";

export type ListPlayer = {
  slug: string;
  rank: number;
  name: string;
  team: string;
  position: string;
  defense: number;
  offense: number;
  overall: number;
};

export default function PlayerList({ players }: { players: ListPlayer[] }) {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("");
  const [position, setPosition] = useState("");

  const teams = useMemo(
    () => [...new Set(players.map((p) => p.team))].sort(),
    [players]
  );

  const q = query.trim().toLowerCase();
  const shown = players.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q)) &&
      (!team || p.team === team) &&
      (!position || p.position === position)
  );

  return (
    <>
      <div className="filters">
        <input
          type="search"
          placeholder="Search players…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search players"
        />
        <select value={team} onChange={(e) => setTeam(e.target.value)} aria-label="Team">
          <option value="">All teams</option>
          {teams.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          aria-label="Position"
        >
          <option value="">All positions</option>
          <option value="F">Forwards</option>
          <option value="D">Defense</option>
        </select>
      </div>

      <div className="list">
        <div className="list-row list-head">
          <span>#</span>
          <span>Player</span>
          <span className="hide-sm">Team</span>
          <span>Pos</span>
          <span className="hide-sm">DEF</span>
          <span className="hide-sm">OFF</span>
          <span>OVR</span>
        </div>
        {shown.map((p) => (
          <Link key={p.slug} href={`/player/${p.slug}`} className="list-row">
            <span className="muted">{p.rank}</span>
            <span className="name">{p.name}</span>
            <span className="hide-sm muted">{p.team}</span>
            <span className="muted">{p.position}</span>
            <span className="hide-sm">{p.defense}</span>
            <span className="hide-sm">{p.offense}</span>
            <span className="pill" style={{ background: ringColor(p.overall) }}>
              {p.overall}
            </span>
          </Link>
        ))}
        {shown.length === 0 && <p className="empty">No players match.</p>}
      </div>
    </>
  );
}
