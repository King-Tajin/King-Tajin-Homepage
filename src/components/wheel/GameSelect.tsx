import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { GAMES, getGame, type GameId } from "@/lib/games";

interface GameSelectProps {
  game: GameId;
  onSelect: (game: GameId) => void;
  disabled?: boolean;
}

export default function GameSelect({
  game,
  onSelect,
  disabled = false,
}: GameSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = getGame(game);
  const isOpen = open && !disabled;

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className="relative z-30 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        disabled={disabled}
        className="pixel-border-sm flex items-center justify-between gap-1.5 lg:w-56 lg:gap-3 bg-obsidian-800 px-3 py-2 text-crown-gold transition-colors hover:bg-obsidian-700 disabled:cursor-not-allowed disabled:opacity-50 sm:px-5 sm:py-3"
        aria-expanded={isOpen}
        aria-label="Change game"
      >
        <span className="flex items-center gap-3">
          <img
            src={current.icon}
            alt=""
            className="h-5 w-5 shrink-0"
            style={{ imageRendering: "pixelated" }}
          />
          <span className="hidden font-pixel text-sm lg:inline">
            {current.label}
          </span>
        </span>
        <m.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-5 w-5 shrink-0" />
        </m.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <m.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="pixel-border absolute top-full left-1/2 mt-2 w-64 max-w-[calc(100vw-2rem)] -translate-x-1/2 bg-obsidian-800"
          >
            {GAMES.map((option) => {
              const selected = option.id === game;
              return (
                <li key={option.id}>
                  <button
                    type="button"
                    aria-current={selected}
                    onClick={() => {
                      setOpen(false);
                      onSelect(option.id);
                    }}
                    className={`flex w-full items-center justify-between gap-3 px-3 py-3 text-left transition-colors hover:bg-obsidian-700 sm:px-5 ${
                      selected ? "text-crown-gold" : "text-gray-400"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <img
                        src={option.icon}
                        alt=""
                        className="h-5 w-5 shrink-0"
                        style={{ imageRendering: "pixelated" }}
                      />
                      <span>
                        <span className="block font-pixel text-sm">
                          {option.label}
                        </span>
                        <span className="block font-code text-xs text-gray-500">
                          {option.source}
                        </span>
                      </span>
                    </span>
                    {selected && <Check className="h-5 w-5 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
