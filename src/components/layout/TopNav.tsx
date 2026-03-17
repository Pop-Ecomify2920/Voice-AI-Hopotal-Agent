import { Zap, User } from "lucide-react";
import logo from "@/assets/logo.jpg";

interface Props {
  activeTab: string;
  onNavigate: (tab: string) => void;
  username?: string;
}

const NAV_LINKS = [
  { id: "home", label: "Global" },
  { id: "search", label: "Weekly" },
  { id: "create", label: "Create" },
  { id: "profile", label: "Profile" },
];

export default function TopNav({ activeTab, onNavigate, username }: Props) {
  return (
    <header className="sticky top-0 z-40 glass-strong">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        {/* Logo */}
        <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-background/80 shadow-lg overflow-hidden">
            <img
              src={logo}
              alt="Compare & Talk logo"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-display text-lg font-bold text-foreground">
            Compare <span className="text-primary">&</span> Talk
          </span>
        </button>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                activeTab === link.id
                  ? "text-foreground bg-foreground/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* User avatar */}
          <button
            onClick={() => onNavigate("profile")}
            className="flex items-center gap-2 rounded-full glass px-3 py-1.5"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary/60 to-secondary/60">
              <User className="h-4 w-4 text-foreground" />
            </div>
            <span className="hidden sm:block text-sm font-medium text-foreground">
              {username || "Guest"}
            </span>
          </button>

          {/* Compare button */}
          <button
            onClick={() => onNavigate("create")}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary/80 px-5 py-2 text-sm font-semibold text-primary-foreground shadow-lg glow-primary transition-all hover:shadow-xl"
          >
            <Zap className="h-4 w-4" />
            <span className="hidden sm:block">Compare</span>
          </button>
        </div>
      </div>
    </header>
  );
}
