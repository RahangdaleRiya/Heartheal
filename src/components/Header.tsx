"use client";

import { Heart, Moon, RotateCcw, Sun } from "lucide-react";
import { useEffect, useState } from "react";

interface HeaderProps {
  hasMessages: boolean;
  onClear: () => void;
  provider: "gemini" | "groq";
  onProviderChange: (provider: "gemini" | "groq") => void;
}

export function Header({ hasMessages, onClear, provider, onProviderChange }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(prefersDark);
    if (prefersDark) document.documentElement.classList.add("dark");
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-3xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-sm">
            <Heart className="w-4 h-4 text-white" fill="white" />
          </div>
          <div>
            <h1 className="text-base font-bold gradient-text leading-tight">HeartHeal</h1>
            <p className="text-[10px] text-muted-foreground leading-none">Your healing companion</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Provider Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-0.5 text-[11px]">
            <button
              onClick={() => onProviderChange("gemini")}
              className={`px-2.5 py-1.5 rounded-md transition-all font-medium ${
                provider === "gemini"
                  ? "bg-background shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Gemini
            </button>
            <button
              onClick={() => onProviderChange("groq")}
              className={`px-2.5 py-1.5 rounded-md transition-all font-medium ${
                provider === "groq"
                  ? "bg-background shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Llama 3
            </button>
          </div>

          {hasMessages && (
            <button
              onClick={onClear}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              title="New conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
