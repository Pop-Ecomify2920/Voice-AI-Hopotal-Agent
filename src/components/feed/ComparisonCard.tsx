import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Bookmark, Share2, Check, X, Brain, Flame, MoreHorizontal } from "lucide-react";
import type { ComparisonCard as CardType } from "@/lib/constants";
import logo from "@/assets/logo.jpg";

interface Props {
  card: CardType;
}

export default function ComparisonCard({ card }: Props) {
  const [voted, setVoted] = useState<"A" | "B" | null>(null);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const currentA = voted ? card.votesA + (voted === "A" ? 1 : 0) : card.votesA;
  const currentB = voted ? card.votesB + (voted === "B" ? 1 : 0) : card.votesB;
  const currentTotal = currentA + currentB;
  const pctA = currentTotal > 0 ? Math.round((currentA / currentTotal) * 100) : 50;
  const pctB = 100 - pctA;

  const formatNum = (n: number) => {
    if (n >= 1000) return (n / 1000).toFixed(1) + "K";
    return n.toString();
  };

  return (
    <div className="glass rounded-2xl overflow-hidden transition-all hover:border-glass-border/60">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Opinion Duel logo"
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="text-sm font-bold text-foreground">{card.question}</span>
        </div>
        <button className="text-muted-foreground hover:text-foreground">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Duel images */}
      <div className="relative mx-3">
        <div className="relative rounded-xl overflow-hidden">
          <div className={`${card.layout === "horizontal" ? "flex" : "flex flex-col"} gap-0.5`}>
            {/* Option A */}
            <motion.button
              whileTap={!voted ? { scale: 0.98 } : {}}
              onClick={() => !voted && setVoted("A")}
              className={`relative flex-1 overflow-hidden transition-all ${
                voted === "B" ? "opacity-60" : ""
              }`}
              disabled={!!voted}
            >
              <div className={`${card.layout === "horizontal" ? "aspect-[4/5]" : "aspect-[21/7]"} relative`}>
                <img src={card.optionA.image} alt={card.optionA.label} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Vote result overlay */}
                {voted && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <span className="font-display text-4xl font-bold text-white drop-shadow-lg">{pctA}%</span>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="font-display text-lg font-bold text-white drop-shadow-md">{card.optionA.label}</p>
                  {card.optionA.description && (
                    <p className="text-xs text-white/70">{card.optionA.description}</p>
                  )}
                </div>

                {voted === "A" && (
                  <div className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-primary shadow-lg">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            </motion.button>

            {/* VS badge */}
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm font-display text-xs font-bold text-foreground shadow-xl ring-2 ring-border/50">
                VS
              </div>
            </div>

            {/* Option B */}
            <motion.button
              whileTap={!voted ? { scale: 0.98 } : {}}
              onClick={() => !voted && setVoted("B")}
              className={`relative flex-1 overflow-hidden transition-all ${
                voted === "A" ? "opacity-60" : ""
              }`}
              disabled={!!voted}
            >
              <div className={`${card.layout === "horizontal" ? "aspect-[4/5]" : "aspect-[21/7]"} relative`}>
                <img src={card.optionB.image} alt={card.optionB.label} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {voted && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <span className="font-display text-4xl font-bold text-white drop-shadow-lg">{pctB}%</span>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="font-display text-lg font-bold text-white drop-shadow-md">{card.optionB.label}</p>
                  {card.optionB.description && (
                    <p className="text-xs text-white/70">{card.optionB.description}</p>
                  )}
                </div>

                {voted === "B" && (
                  <div className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-duel-b shadow-lg">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Results bar */}
      <AnimatePresence>
        {voted && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="px-4 pt-3"
          >
            <div className="flex items-center gap-2 text-sm font-semibold mb-1">
              <span className="text-primary">{pctA}%</span>
              <span className="text-foreground/60 text-xs">{card.optionA.label}</span>
              <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden flex">
                <motion.div
                  initial={{ width: "50%" }}
                  animate={{ width: `${pctA}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
                />
                <motion.div
                  initial={{ width: "50%" }}
                  animate={{ width: `${pctB}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-duel-b/70 to-duel-b"
                />
              </div>
              <span className="text-foreground/60 text-xs">{card.optionB.label}</span>
              <span className="text-duel-b">{pctB}%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer actions */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <button onClick={() => setLiked(!liked)} className="flex items-center gap-1.5 text-sm group">
            <Heart className={`h-5 w-5 transition-all ${liked ? "fill-destructive text-destructive scale-110" : "text-muted-foreground group-hover:text-foreground"}`} />
            <span className="text-muted-foreground">{formatNum(card.votesA + card.votesB)}</span>
          </button>
          <button className="flex items-center gap-1.5 text-sm group">
            <MessageCircle className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            <span className="text-muted-foreground">{formatNum(card.totalComments)}</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setSaved(!saved)}>
            <Bookmark className={`h-5 w-5 transition-all ${saved ? "fill-primary text-primary" : "text-muted-foreground hover:text-foreground"}`} />
          </button>
          <button>
            <Share2 className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
          </button>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 px-4 pb-2">
        {card.tags.map(tag => (
          <span key={tag} className="text-xs text-primary/80 font-medium">#{tag}</span>
        ))}
      </div>

      {/* Top comment */}
      {card.topComment && (
        <div className="mx-4 mb-4 rounded-xl glass-subtle p-3">
          <div className="flex items-start gap-2">
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center text-xs font-bold text-foreground flex-shrink-0">
              {card.topComment.user[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-foreground">{card.topComment.user}</span>
                <span className="text-[10px] text-muted-foreground">5:31 PM</span>
              </div>
              <p className="text-sm text-foreground/80 mt-0.5">{card.topComment.text}</p>
              <div className="flex items-center gap-3 mt-2">
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-accent transition-colors">
                  <Check className="h-3.5 w-3.5" /> {card.topComment.approves}
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors">
                  <X className="h-3.5 w-3.5" />
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                  <Brain className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
