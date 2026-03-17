import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import cosmicBg from "@/assets/cosmic-bg.jpg";

interface Props {
  mode: "light" | "dark";
  onSelect: (mode: "light" | "dark") => void;
  onNext: () => void;
}

export default function OnboardingTheme({ mode, onSelect, onNext }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="fixed inset-0 z-50 flex flex-col"
    >
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${cosmicBg})` }} />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8">
        <h2 className="font-display text-3xl font-bold text-foreground mb-2">Choose your vibe</h2>
        <p className="text-muted-foreground mb-10">You can change this later in settings.</p>

        <div className="flex gap-6">
          <button
            onClick={() => onSelect("light")}
            className={`flex flex-col items-center gap-4 rounded-2xl p-8 transition-all ${
              mode === "light"
                ? "glass border-primary/50 shadow-lg glow-primary"
                : "glass hover:bg-glass-hover"
            }`}
          >
            <Sun className={`h-14 w-14 ${mode === "light" ? "text-primary" : "text-muted-foreground"}`} />
            <span className="font-display font-semibold text-foreground">Light</span>
          </button>

          <button
            onClick={() => onSelect("dark")}
            className={`flex flex-col items-center gap-4 rounded-2xl p-8 transition-all ${
              mode === "dark"
                ? "glass border-primary/50 shadow-lg glow-primary"
                : "glass hover:bg-glass-hover"
            }`}
          >
            <Moon className={`h-14 w-14 ${mode === "dark" ? "text-primary" : "text-muted-foreground"}`} />
            <span className="font-display font-semibold text-foreground">Dark</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 p-6">
        <button
          onClick={onNext}
          className="w-full rounded-full bg-gradient-to-r from-primary to-primary/80 py-4 font-display font-semibold text-primary-foreground shadow-lg glow-primary transition-all"
        >
          Start Exploring
        </button>
      </div>
    </motion.div>
  );
}
