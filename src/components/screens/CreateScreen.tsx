import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImagePlus, Tag, Clock, Check, Zap } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

export default function CreateScreen() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [labelA, setLabelA] = useState("");
  const [labelB, setLabelB] = useState("");
  const [descA, setDescA] = useState("");
  const [descB, setDescB] = useState("");
  const [tags, setTags] = useState("");
  const [duration, setDuration] = useState("7");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = title && category && labelA && labelB && tags;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="pb-24 md:pb-8">
      <div className="glass rounded-2xl p-6">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">Create a Comparison</h1>
        <p className="text-sm text-muted-foreground mb-6">Launch a duel and let the world decide.</p>

        <div className="space-y-5">
          {/* Question */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Enter your question...
            </label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder='e.g., "Which is the best vacation spot?"'
              className="w-full rounded-xl border border-border bg-muted/50 px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>

          {/* Image upload areas */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <div className="aspect-[4/3] rounded-2xl border border-dashed border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary/60 hover:from-primary/15 transition-all group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                    <ImagePlus className="h-6 w-6 text-primary/60" />
                  </div>
                  <span className="text-xs font-medium text-primary/60">Add Photo</span>
                </div>
              </div>
              <input
                value={labelA}
                onChange={e => setLabelA(e.target.value)}
                placeholder="Label A"
                className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none transition-colors"
              />
              <input
                value={descA}
                onChange={e => setDescA(e.target.value)}
                placeholder="Description (optional)"
                className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <div className="aspect-[4/3] rounded-2xl border border-dashed border-duel-b/30 bg-gradient-to-br from-duel-b/10 to-duel-b/5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-duel-b/60 hover:from-duel-b/15 transition-all group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-duel-b/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-duel-b/20">
                    <ImagePlus className="h-6 w-6 text-duel-b/60" />
                  </div>
                  <span className="text-xs font-medium text-duel-b/60">Add Photo</span>
                </div>
              </div>
              <input
                value={labelB}
                onChange={e => setLabelB(e.target.value)}
                placeholder="Label B"
                className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-duel-b focus:outline-none transition-colors"
              />
              <input
                value={descB}
                onChange={e => setDescB(e.target.value)}
                placeholder="Description (optional)"
                className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/40 focus:border-duel-b focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Stats preview */}
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">❤️ 15.4k</span>
            <span className="flex items-center gap-1.5">💬 1.3k comments</span>
          </div>

          {/* Category */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.filter(c => c !== "All").map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    category === cat
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5" /> Tags
            </label>
            <input
              value={tags}
              onChange={e => setTags(e.target.value)}
              placeholder="#messi #ronaldo #football"
              className="w-full rounded-xl border border-border bg-muted/50 px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>

          {/* Duration */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> Duration
            </label>
            <div className="flex gap-2">
              {[
                { val: "3", label: "3 days" },
                { val: "7", label: "1 week" },
                { val: "14", label: "2 weeks" },
                { val: "30", label: "1 month" },
              ].map(d => (
                <button
                  key={d.val}
                  onClick={() => setDuration(d.val)}
                  className={`flex-1 rounded-xl py-2.5 text-xs font-medium transition-all ${
                    duration === d.val
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "glass text-muted-foreground"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full rounded-xl bg-gradient-to-r from-primary to-primary/80 py-4 font-display text-base font-semibold text-primary-foreground shadow-lg glow-primary disabled:opacity-40 disabled:shadow-none transition-all hover:shadow-xl"
          >
            Publish Comparison
          </button>
        </div>
      </div>

      {/* Success toast */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-4 right-4 z-50 flex items-center gap-3 rounded-2xl bg-accent p-4 text-accent-foreground shadow-xl glow-accent"
          >
            <Check className="h-6 w-6" />
            <span className="font-semibold text-sm">Your comparison has been submitted successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
