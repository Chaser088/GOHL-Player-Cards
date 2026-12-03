import PlayerList from "@/components/PlayerList";
import { getPlayers } from "@/lib/players";

export default function Home() {
  const players = getPlayers().map((p) => ({
    slug: p.slug,
    rank: p.rank,
    name: p.name,
    team: p.team,
    position: p.position,
    defense: p.ratings.defense,
    offense: p.ratings.offense,
    overall: p.ratings.overall,
  }));

  return (
    <>
      <h1 className="title">GOHL Player Cards</h1>
      <p className="subtitle">2026–27 season · {players.length} players · ranked by overall score</p>
      <PlayerList players={players} />
    </>
  );
}
