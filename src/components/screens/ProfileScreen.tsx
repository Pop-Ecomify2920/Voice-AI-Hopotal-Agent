import { useState } from "react";
import { User, Settings, BarChart3, Award, Heart, MessageCircle, Calendar, Sun, Moon, Globe, LogOut, Crown, ChevronRight, Flame } from "lucide-react";
import { useUsername, useThemeMode } from "@/hooks/useOnboarding";
import { MOCK_COMPARISONS } from "@/lib/constants";

export default function ProfileScreen() {
  const { username } = useUsername();
  const { mode, toggle } = useThemeMode();
  const [showSettings, setShowSettings] = useState(false);

  const stats = [
    { label: "Followers", value: "12.5K" },
    { label: "Comparisons", value: "230" },
    { label: "Votes", value: "68K" },
  ];

  return (
    <div className="pb-24 md:pb-8">
      {/* Profile card */}
      <div className="glass rounded-2xl p-6 mb-5">
        <div className="flex items-start gap-4">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center flex-shrink-0 ring-2 ring-primary/30">
            <User className="h-10 w-10 text-foreground" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-xl font-bold text-foreground">
                {username || "Jordan M."}
              </h1>
              <span className="text-lg">🇫🇷</span>
            </div>
            <p className="text-sm text-muted-foreground">Adventure Seeker</p>

            {/* Stats row */}
            <div className="flex items-center gap-6 mt-4">
              {stats.map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-lg font-bold text-foreground">{stat.value}</p>
                  <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* My Comparisons */}
      <div className="mb-5">
        <h3 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          My Comparisons
        </h3>
        <div className="space-y-2">
          {MOCK_COMPARISONS.slice(0, 2).map(card => (
            <div key={card.id} className="glass rounded-xl p-3 flex items-center gap-3 cursor-pointer group">
              <div className="flex -space-x-2 flex-shrink-0">
                <img src={card.optionA.image} alt="" className="h-10 w-10 rounded-lg object-cover ring-2 ring-background" />
                <img src={card.optionB.image} alt="" className="h-10 w-10 rounded-lg object-cover ring-2 ring-background" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {card.optionA.label} - {card.optionB.label}
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-destructive/20 px-2 py-1 text-[10px] font-semibold text-destructive">
                <Flame className="h-3 w-3" /> Trending
              </span>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-5">
        <h3 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Statistics
        </h3>
        <div className="glass rounded-xl divide-y divide-border">
          {[
            { icon: Calendar, label: "Member since", value: "Mar 2026" },
            { icon: BarChart3, label: "Comparisons created", value: "230" },
            { icon: Heart, label: "Total votes", value: "68K" },
            { icon: MessageCircle, label: "Approved comments", value: "1.2K" },
            { icon: Award, label: "Reputation score", value: "4.7 ⭐" },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{stat.label}</span>
                </div>
                <span className="font-display text-sm font-bold text-foreground">{stat.value}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Settings */}
      <div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex w-full items-center justify-between glass rounded-xl p-4 mb-3"
        >
          <div className="flex items-center gap-3">
            <Settings className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground">Settings</span>
          </div>
          <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform ${showSettings ? "rotate-90" : ""}`} />
        </button>

        {showSettings && (
          <div className="space-y-2 animate-fade-in">
            <button
              onClick={toggle}
              className="flex w-full items-center justify-between glass rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                {mode === "light" ? <Sun className="h-4 w-4 text-primary" /> : <Moon className="h-4 w-4 text-primary" />}
                <span className="text-sm text-foreground">Theme</span>
              </div>
              <span className="text-xs text-muted-foreground capitalize">{mode}</span>
            </button>

            <div className="flex w-full items-center justify-between glass rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">Language</span>
              </div>
              <span className="text-xs text-muted-foreground">English</span>
            </div>

            <button className="flex w-full items-center gap-3 glass rounded-xl p-4 border-destructive/20 text-destructive hover:bg-destructive/10 transition-colors">
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-medium">Log out</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
