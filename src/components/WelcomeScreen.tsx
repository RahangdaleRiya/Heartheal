"use client";

import { Heart, MessageCircle, Shield, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { CONVERSATION_STARTERS, MOOD_OPTIONS, AFFIRMATIONS } from "@/lib/constants";
import { useEffect, useState } from "react";

interface WelcomeScreenProps {
  onStartChat: (message: string) => void;
  onSelectMood: (mood: string) => void;
}

export function WelcomeScreen({ onStartChat, onSelectMood }: WelcomeScreenProps) {
  const [affirmation, setAffirmation] = useState("");

  useEffect(() => {
    setAffirmation(AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]);
  }, []);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 via-rose-400 to-orange-300 shadow-lg animate-float">
            <Heart className="w-10 h-10 text-white" fill="white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">HeartHeal</h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
            A safe space to process your feelings, find comfort, and begin healing.
          </p>
        </motion.div>

        {/* Daily Affirmation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-gradient-to-r from-pink-50 to-orange-50 dark:from-pink-950/20 dark:to-orange-950/20 border border-pink-200/50 dark:border-pink-800/30 rounded-2xl p-5 text-center"
        >
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-primary mb-2">
            <Sparkles className="w-4 h-4" />
            Today&apos;s Affirmation
          </div>
          <p className="text-foreground/80 italic text-[15px]">&ldquo;{affirmation}&rdquo;</p>
        </motion.div>

        {/* How are you feeling? */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="space-y-3"
        >
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-center">
            How are you feeling right now?
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {MOOD_OPTIONS.map((mood) => (
              <button
                key={mood.value}
                onClick={() => {
                  onSelectMood(mood.value);
                  onStartChat(`I'm feeling ${mood.label.toLowerCase()} right now...`);
                }}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:bg-accent/50 transition-all group"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{mood.emoji}</span>
                <span className="text-[11px] text-muted-foreground group-hover:text-foreground transition-colors">{mood.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Conversation Starters */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-3"
        >
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-center">
            Or start with something like...
          </h2>
          <div className="grid gap-2">
            {CONVERSATION_STARTERS.map((starter, i) => (
              <button
                key={i}
                onClick={() => onStartChat(starter)}
                className="text-left px-4 py-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:bg-accent/30 text-[14px] text-muted-foreground hover:text-foreground transition-all flex items-center gap-3"
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0 text-primary/50" />
                {starter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex items-center justify-center gap-6 text-[12px] text-muted-foreground/60 pt-4"
        >
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            Private & Secure
          </div>
          <div className="flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5" />
            Judgment-Free Zone
          </div>
          <div className="flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5" />
            Available 24/7
          </div>
        </motion.div>
      </div>
    </div>
  );
}
