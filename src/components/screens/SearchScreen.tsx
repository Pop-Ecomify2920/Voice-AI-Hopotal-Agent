import { useState } from "react";
import { Search, TrendingUp, Flame, ArrowRight } from "lucide-react";
import { MOCK_COMPARISONS } from "@/lib/constants";
import ComparisonCard from "@/components/feed/ComparisonCard";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"trending" | "new" | "top">("trending");

  const filtered = query
    ? MOCK_COMPARISONS.filter(c =>
        c.tags.some(t => t.toLowerCase().includes(query.toLowerCase())) ||
        c.question.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase())
      )
    : MOCK_COMPARISONS;

  const sorted = [...filtered].sort((a, b) => (b.votesA + b.votesB) - (a.votesA + a.votesB));

  return (
    <div className="pb-24 md:pb-8">
      {/* Search bar */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search comparisons..."
            className="w-full rounded-xl border border-border bg-muted/50 pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
          />
        </div>
        <button className="rounded-xl bg-gradient-to-r from-primary to-primary/80 px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md whitespace-nowrap">
          Start Compare
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-5">
        {[
          { id: "trending" as const, label: "Trending", icon: Flame },
          { id: "new" as const, label: "New" },
          { id: "top" as const, label: "Top" },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
              filter === f.id
                ? "bg-primary text-primary-foreground shadow-md"
                : "glass text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Results list */}
      <div className="space-y-3">
        {sorted.map(card => (
          <div key={card.id} className="glass rounded-xl p-3 flex items-center gap-3 hover:bg-glass-hover transition-colors cursor-pointer group">
            {/* Thumbnails */}
            <div className="flex -space-x-3 flex-shrink-0">
              <img src={card.optionA.image} alt="" className="h-12 w-12 rounded-lg object-cover ring-2 ring-background" />
              <img src={card.optionB.image} alt="" className="h-12 w-12 rounded-lg object-cover ring-2 ring-background" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {card.optionA.label} vs {card.optionB.label}
              </p>
              <div className="flex items-center gap-3 mt-0.5">
                <span className="text-xs text-muted-foreground">
                  {((card.votesA + card.votesB) / 1000).toFixed(1)}K Votes
                </span>
                <span className="text-xs text-muted-foreground">
                  · {(card.totalComments / 1000).toFixed(1)}K comments
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {card.category === "Sports" && (
                <span className="flex items-center gap-1 rounded-full bg-destructive/20 px-2.5 py-1 text-[10px] font-semibold text-destructive">
                  <Flame className="h-3 w-3" /> Trending
                </span>
              )}
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {sorted.length === 0 && (
        <div className="py-20 text-center">
          <p className="font-display text-lg text-muted-foreground">No results found</p>
        </div>
      )}
    </div>
  );
}
