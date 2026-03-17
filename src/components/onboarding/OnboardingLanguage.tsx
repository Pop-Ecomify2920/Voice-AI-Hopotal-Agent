import { motion } from "framer-motion";
import { LANGUAGES } from "@/lib/constants";
import { Check } from "lucide-react";
import cosmicBg from "@/assets/cosmic-bg.jpg";

interface Props {
  selected: string;
  onSelect: (code: string) => void;
  onNext: () => void;
}

export default function OnboardingLanguage({ selected, onSelect, onNext }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="fixed inset-0 z-50 flex flex-col"
    >
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${cosmicBg})` }} />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      <div className="relative z-10 flex-1 overflow-auto px-6 pt-16 pb-32">
        <h2 className="font-display text-3xl font-bold text-foreground mb-2">Choose your language</h2>
        <p className="text-muted-foreground mb-8">You can change this later in settings.</p>

        <div className="grid grid-cols-2 gap-3">
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              onClick={() => onSelect(lang.code)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all ${
                selected === lang.code
                  ? "glass border-primary/50 shadow-md glow-primary"
                  : "glass hover:bg-glass-hover"
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
              <span className="font-medium text-foreground">{lang.name}</span>
              {selected === lang.code && (
                <Check className="ml-auto h-5 w-5 text-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 glass-strong p-6 z-20">
        <button
          disabled={!selected}
          onClick={onNext}
          className="w-full rounded-full bg-gradient-to-r from-primary to-primary/80 py-4 font-display font-semibold text-primary-foreground shadow-lg glow-primary disabled:opacity-40 disabled:shadow-none transition-all"
        >
          Continue
        </button>
      </div>
    </motion.div>
  );
}
