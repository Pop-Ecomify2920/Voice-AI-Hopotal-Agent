import { motion } from "framer-motion";
import { useState } from "react";
import { User } from "lucide-react";
import cosmicBg from "@/assets/cosmic-bg.jpg";

interface Props {
  onNext: (username: string) => void;
}

export default function OnboardingUsername({ onNext }: Props) {
  const [name, setName] = useState("");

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
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 mb-6 ring-2 ring-primary/20">
          <User className="h-10 w-10 text-foreground" />
        </div>

        <h2 className="font-display text-3xl font-bold text-foreground mb-2">Choose a username</h2>
        <p className="text-muted-foreground mb-8 text-center">This is optional. You can set it later.</p>

        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your pseudo..."
          maxLength={20}
          className="w-full max-w-sm rounded-xl border border-border bg-muted/50 px-5 py-4 text-center text-lg font-medium text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
        />
      </div>

      <div className="relative z-10 p-6 flex gap-3">
        <button
          onClick={() => onNext("")}
          className="flex-1 rounded-full glass py-4 font-display font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip
        </button>
        <button
          onClick={() => onNext(name)}
          className="flex-1 rounded-full bg-gradient-to-r from-primary to-primary/80 py-4 font-display font-semibold text-primary-foreground shadow-lg glow-primary transition-all"
        >
          Continue
        </button>
      </div>
    </motion.div>
  );
}
