import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { TUTORIAL_SLIDES } from "@/lib/constants";
import { Vote, MessageCircle, PlusCircle, Search } from "lucide-react";
import cosmicBg from "@/assets/cosmic-bg.jpg";

const ICONS = {
  vote: Vote,
  comment: MessageCircle,
  create: PlusCircle,
  explore: Search,
};

const GRADIENT_CLASSES = [
  "from-primary to-primary/60",
  "from-secondary to-secondary/60",
  "from-accent to-accent/60",
  "from-primary to-secondary",
];

export default function OnboardingTutorial({ onNext }: { onNext: () => void }) {
  const [current, setCurrent] = useState(0);
  const slide = TUTORIAL_SLIDES[current];
  const Icon = ICONS[slide.icon];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col"
    >
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${cosmicBg})` }} />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="flex flex-col items-center text-center"
          >
            <div className={`flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${GRADIENT_CLASSES[current]} mb-8 shadow-xl`}>
              <Icon className="h-12 w-12 text-primary-foreground" />
            </div>
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">{slide.title}</h2>
            <p className="text-lg text-muted-foreground max-w-xs">{slide.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="relative z-10 flex justify-center gap-2 mb-6">
        {TUTORIAL_SLIDES.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-8 bg-primary glow-primary" : "w-2 bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 p-6">
        <button
          onClick={() => {
            if (current < TUTORIAL_SLIDES.length - 1) setCurrent(c => c + 1);
            else onNext();
          }}
          className="w-full rounded-full bg-gradient-to-r from-primary to-primary/80 py-4 font-display font-semibold text-primary-foreground shadow-lg glow-primary transition-all"
        >
          {current < TUTORIAL_SLIDES.length - 1 ? "Next" : "Let's Go!"}
        </button>
      </div>
    </motion.div>
  );
}
