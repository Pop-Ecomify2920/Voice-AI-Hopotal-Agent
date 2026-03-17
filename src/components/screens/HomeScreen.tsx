import { useState } from "react";
import { Flame, TrendingUp, Sparkles } from "lucide-react";
import { CATEGORIES, MOCK_COMPARISONS } from "@/lib/constants";
import ComparisonCard from "@/components/feed/ComparisonCard";

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? MOCK_COMPARISONS
    : MOCK_COMPARISONS.filter(c => c.category === activeCategory);

  return (
    <div className="pb-24 md:pb-8">
      {/* Hero section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="font-display text-xl font-bold text-foreground">For You</h2>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-md glow-primary"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Trending bar */}
      <div className="glass rounded-xl p-3 mb-6 flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-primary">
          <Flame className="h-4 w-4" />
          <span className="text-xs font-semibold">Trending</span>
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="flex-1 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-3">
            {MOCK_COMPARISONS.slice(0, 3).map(c => (
              <span key={c.id} className="whitespace-nowrap text-xs text-muted-foreground">
                {c.optionA.label} vs {c.optionB.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-5">
        {filtered.map(card => (
          <ComparisonCard key={card.id} card={card} />
        ))}
        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-display text-lg text-muted-foreground">No comparisons in this category yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
