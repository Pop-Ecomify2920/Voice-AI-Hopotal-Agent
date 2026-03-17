import { useState } from "react";
import { Trophy, ChevronRight, Crown } from "lucide-react";

const RANKINGS = [
  { rank: 1, name: "Jordan M.", subtitle: "Adventure Seeker", points: "198,000", avatar: "J" },
  { rank: 2, name: "Mia", subtitle: "127,450 points", points: "127,450", avatar: "M" },
  { rank: 3, name: "Alex", subtitle: "100,200 points", points: "100,200", avatar: "A" },
  { rank: 4, name: "Sophia", subtitle: "99,800 points", points: "99,800", avatar: "S" },
  { rank: 5, name: "Chris", subtitle: "86,300 points", points: "86,300", avatar: "C" },
];

const CROWN_COLORS = ["text-yellow-400", "text-gray-400", "text-amber-600"];

export default function RankingPanel() {
  const [tab, setTab] = useState<"global" | "weekly" | "friends">("global");

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-bold text-foreground">Global Ranking</h3>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-4">
        {(["global", "weekly", "friends"] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all ${
              tab === t
                ? "bg-foreground/10 text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
        <div className="flex-1" />
        <button className="text-xs text-primary font-medium">My Rank ↓</button>
      </div>

      {/* Rankings */}
      <div className="space-y-2">
        {RANKINGS.map((user, i) => (
          <div key={user.rank} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-foreground/5 transition-colors">
            <span className="w-5 text-xs font-bold text-muted-foreground">#{user.rank}</span>
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center text-sm font-bold text-foreground flex-shrink-0">
              {user.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
              <p className="text-[10px] text-muted-foreground">{user.subtitle}</p>
            </div>
            {i < 3 && <Crown className={`h-5 w-5 ${CROWN_COLORS[i]}`} />}
            <span className="text-xs font-bold text-primary">{user.points}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        ))}
      </div>

      {/* Your rank */}
      <div className="mt-3 pt-3 border-t border-border flex items-center gap-3">
        <Trophy className="h-5 w-5 text-primary" />
        <span className="text-sm font-bold text-foreground">268</span>
        <span className="text-xs text-muted-foreground">You</span>
        <span className="ml-auto text-xs font-bold text-primary">3,640 points</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  );
}
