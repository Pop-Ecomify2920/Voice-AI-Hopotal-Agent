import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import cosmicBg from "@/assets/cosmic-bg.jpg";

export default function OnboardingSplash({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${cosmicBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/70" />

      {/* Content */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center gap-6 px-8 text-center"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg glow-primary">
          <Zap className="h-10 w-10 text-primary-foreground" />
        </div>

        <h1 className="font-display text-5xl font-bold tracking-tight text-foreground">
          Compare<span className="text-primary">&</span>Talk
        </h1>

        <p className="font-display text-2xl font-light tracking-wide text-foreground/80">
          Compare anything.<br />
          <span className="text-primary">Discuss everything.</span>
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="mt-8 rounded-full bg-gradient-to-r from-primary to-primary/80 px-10 py-4 font-display text-lg font-semibold text-primary-foreground shadow-xl glow-primary transition-all"
        >
          Get Started
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
