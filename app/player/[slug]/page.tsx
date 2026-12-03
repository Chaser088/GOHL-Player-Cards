import Link from "next/link";
import { notFound } from "next/navigation";
import DownloadButton from "@/components/DownloadButton";
import Ring from "@/components/Ring";
import { getPlayer, getPlayers, type Stat } from "@/lib/players";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPlayers().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const player = getPlayer((await params).slug);
  return { title: player ? `${player.name} · GOHL Player Cards` : "Not found" };
}

function Rings({ stats }: { stats: Stat[] }) {
  return (
    <div className="rings">
      {stats.map((s) => (
        <Ring key={s.label} {...s} />
      ))}
    </div>
  );
}

export default async function PlayerPage({ params }: Props) {
  const player = getPlayer((await params).slug);
  if (!player) notFound();

  const initials = player.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  const info: [string, string | number][] = [
    ["DOB", player.dob],
    ["Team", player.team],
    ["Position", player.position],
    ["Number", player.number ? `#${player.number}` : "–"],
    ["League", "GOHL"],
    ["Games", player.gamesPlayed],
    ["TOI / game", player.toiPerGame],
    ["Goals", player.goals],
    ["Assists", player.assists],
    ["Points", player.points],
    ["Plus/minus", player.plusMinus > 0 ? `+${player.plusMinus}` : player.plusMinus],
  ];

  const ratings: [string, number][] = [
    ["Defense", player.ratings.defense],
    ["Offense", player.ratings.offense],
    ["Sleeper", player.ratings.sleeper],
    ["Overall", player.ratings.overall],
  ];

  return (
    <>
      <div className="card-actions">
        <Link href="/" className="back">
          ← All players
        </Link>
        <DownloadButton targetId="player-card" filename={`${player.slug}.png`} />
      </div>

      <article className="card" id="player-card">
        <header className="card-head">
          <div className="rank">{player.rank}</div>
          <div className="avatar">{initials}</div>
          <div className="ident">
            <h1>{player.name}</h1>
            <span className="team-chip">{player.team}</span>
          </div>
          <div className="ratings">
            {ratings.map(([label, value]) => (
              <div key={label} className="rating">
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </div>
        </header>

        <div className="card-body">
          <div className="sections">
            <section>
              <h2>
                <span>Defense</span>
              </h2>
              <Rings stats={player.defense} />
            </section>

            <section>
              <h2>
                <span>Offense</span>
              </h2>
              <div className="split">
                <div>
                  <h3>Shooting</h3>
                  <Rings stats={player.shooting} />
                </div>
                <div>
                  <h3>Playdriving</h3>
                  <Rings stats={player.playdriving} />
                </div>
              </div>
            </section>
          </div>

          <aside className="info">
            <div className="info-number">
              {player.number ? `#${player.number}` : initials}
            </div>
            <dl>
              {info.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </article>
      <p className="footnote">
        Circles show league percentiles (0–100) among all GOHL skaters.
      </p>
    </>
  );
}
