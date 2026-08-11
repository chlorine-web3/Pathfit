import type { RoleMatch } from "@/lib/pathFit";
import RoleCharacter from "./RoleCharacter";
import MatchBar from "./MatchBar";

export default function RoleCard({ match, delayMs }: { match: RoleMatch; delayMs?: number }) {
  return (
    <div className="role-card fade-in-up" style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}>
      <RoleCharacter archetypeKey={match.key} size={56} label={match.role} />
      <h4 className="role-card-title">{match.role}</h4>
      <p className="role-card-reason">{match.tagline}</p>
      <div className="role-card-match">
        <MatchBar percent={match.matchPercent} label={`${match.role} match: ${match.matchPercent}%`} />
        <span className="role-card-percent">{match.matchPercent}%</span>
      </div>
    </div>
  );
}
