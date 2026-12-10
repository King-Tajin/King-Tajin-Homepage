import { m } from "framer-motion";
import { ArrowLeftRight, Dices, Volume2, VolumeX } from "lucide-react";
import BackButton from "@/components/wheel/BackButton";
import GameSelect from "@/components/wheel/GameSelect";
import type { GameId } from "@/lib/games";

interface WheelToolbarProps {
  onBack: () => void;
  showAuthorControls: boolean;
  game: GameId;
  onSelectGame: (game: GameId) => void;
  gameSelectDisabled: boolean;
  showUsernameInput: boolean;
  onToggleUsernameInput: () => void;
  onRandom: () => void;
  isLoadingRandom: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const TOOLBAR_BUTTON_CLASS =
  "flex items-center gap-1.5 px-3 sm:px-5 py-2 sm:py-3 bg-obsidian-800 pixel-border-sm transition-colors";
const TOOLTIP_CLASS =
  "mc-tooltip absolute right-0 top-full mt-2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30";

export default function WheelToolbar({
  onBack,
  showAuthorControls,
  game,
  onSelectGame,
  gameSelectDisabled,
  showUsernameInput,
  onToggleUsernameInput,
  onRandom,
  isLoadingRandom,
  soundEnabled,
  onToggleSound,
}: WheelToolbarProps) {
  return (
    <div className="relative mb-4 flex w-full items-center justify-between gap-2">
      <BackButton onBack={onBack} className="shrink-0" />

      <GameSelect
        game={game}
        onSelect={onSelectGame}
        disabled={gameSelectDisabled}
      />

      <div className="flex items-center gap-2">
        {showAuthorControls && (
          <>
            <div className="group relative">
              <m.button
                type="button"
                onClick={onToggleUsernameInput}
                className={`relative ${TOOLBAR_BUTTON_CLASS} ${
                  showUsernameInput
                    ? "text-crown-gold"
                    : "text-gray-400 hover:text-crown-gold"
                }`}
                aria-label="Change username"
                animate={{
                  boxShadow: showUsernameInput
                    ? "none"
                    : [
                        "0 0 0px rgba(255,215,0,0)",
                        "0 0 20px rgba(255,215,0,0.6)",
                        "0 0 0px rgba(255,215,0,0)",
                      ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowLeftRight className="h-5 w-5 shrink-0" />
                <span className="hidden font-pixel text-sm sm:inline">
                  Author
                </span>
                <m.div
                  className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border-2 border-obsidian-800 bg-crown-gold"
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </m.button>
              {!showUsernameInput && (
                <div className={TOOLTIP_CLASS}>
                  <p className="font-pixel text-sm text-white">Change Author</p>
                  <p className="mt-1 font-code text-xs text-gray-400">
                    Switch Modrinth user
                  </p>
                </div>
              )}
            </div>

            <div className="group relative">
              <m.button
                type="button"
                onClick={onRandom}
                disabled={isLoadingRandom}
                className={`${TOOLBAR_BUTTON_CLASS} text-gray-400 hover:text-tajin-lime disabled:cursor-not-allowed disabled:opacity-50`}
                aria-label="Random mod author"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isLoadingRandom ? (
                  <m.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Dices className="h-5 w-5 shrink-0 text-tajin-lime" />
                  </m.div>
                ) : (
                  <Dices className="h-5 w-5 shrink-0" />
                )}
                <span className="hidden font-pixel text-sm sm:inline">
                  Random
                </span>
              </m.button>
              <div className={TOOLTIP_CLASS}>
                <p className="font-pixel text-sm text-white">Random Author</p>
                <p className="mt-1 font-code text-xs text-gray-400">
                  Load a random Modrinth creator
                </p>
              </div>
            </div>
          </>
        )}

        <div className="group relative">
          <button
            type="button"
            onClick={onToggleSound}
            className={`${TOOLBAR_BUTTON_CLASS} text-gray-400 hover:text-tajin-red`}
            aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
          >
            {soundEnabled ? (
              <Volume2 className="h-5 w-5 shrink-0" />
            ) : (
              <VolumeX className="h-5 w-5 shrink-0" />
            )}
            <span className="hidden font-pixel text-sm sm:inline">Sound</span>
          </button>
          <div className={TOOLTIP_CLASS}>
            <p className="font-pixel text-sm text-white">
              {soundEnabled ? "Mute Sound" : "Enable Sound"}
            </p>
            <p className="mt-1 font-code text-xs text-gray-400">
              {soundEnabled
                ? "Turn off sound effects"
                : "Turn on sound effects"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
