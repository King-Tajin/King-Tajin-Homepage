import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ExternalLink, Loader2, RefreshCw } from "lucide-react";
import BackButton from "@/components/wheel/BackButton";
import PixelConfetti from "@/components/wheel/PixelConfetti";
import SpinButton from "@/components/wheel/SpinButton";
import WheelDisc from "@/components/wheel/WheelDisc";
import WheelToolbar from "@/components/wheel/WheelToolbar";
import { createConfetti, type ConfettiPiece } from "@/lib/confetti";
import { playWheelSound, type WheelSound } from "@/lib/wheelAudio";
import { DEFAULT_GAME, getGame, type GameId } from "@/lib/games";
import { loadThunderstoreMods } from "@/lib/thunderstore";
import {
  DEFAULT_USERNAME,
  findRandomAuthor,
  loadUserMods,
  type Mod,
  type ModLoadResult,
} from "@/lib/modrinth";

interface ModWheelProps {
  onBack: () => void;
}

const RECENT_AUTHOR_LIMIT = 5;
const SPIN_DURATION_MS = 6000;
const CONFETTI_DURATION_MS = 5000;
const TICK_INTERVAL_DEGREES = 72;

export default function ModWheel({ onBack }: ModWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedMod, setSelectedMod] = useState<Mod | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mods, setMods] = useState<Mod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [showUsernameInput, setShowUsernameInput] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [currentUsername, setCurrentUsername] = useState(DEFAULT_USERNAME);
  const [isLoadingRandom, setIsLoadingRandom] = useState(false);
  const [wheelKey, setWheelKey] = useState(0);
  const [game, setGame] = useState<GameId>(DEFAULT_GAME);
  const wheelRef = useRef<HTMLDivElement>(null);
  const lastSegmentRef = useRef(-1);
  const soundEnabledRef = useRef(soundEnabled);
  const recentAuthorsRef = useRef<string[]>([]);
  const confettiTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const requestIdRef = useRef(0);

  const segmentAngle = mods.length > 0 ? 360 / mods.length : 0;
  const canSpin = !isSpinning && mods.length > 0;
  const currentGame = getGame(game);
  const isMinecraft = game === "minecraft";

  const playSound = useCallback((type: WheelSound) => {
    if (soundEnabledRef.current) playWheelSound(type);
  }, []);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const applyLoadResult = useCallback(
    (result: ModLoadResult, resetWheel = Boolean(result.username)) => {
      setMods(result.mods);
      setError(result.error);
      if (resetWheel) {
        setRotation(0);
        setWheelKey((key) => key + 1);
      }
      if (result.username) setCurrentUsername(result.username);
      setLoading(false);
    },
    []
  );

  const fetchMods = useCallback(
    async (username: string) => {
      const requestId = ++requestIdRef.current;
      setLoading(true);
      setError(null);
      const result = await loadUserMods(username);
      if (requestId !== requestIdRef.current) return;
      applyLoadResult(result);
    },
    [applyLoadResult]
  );

  const fetchThunderstoreMods = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);
    const result = await loadThunderstoreMods();
    if (requestId !== requestIdRef.current) return;
    applyLoadResult(result, true);
  }, [applyLoadResult]);

  const handleSelectGame = (next: GameId) => {
    if (next === game || isSpinning) return;
    setGame(next);
    setSelectedMod(null);
    clearTimeout(confettiTimeoutRef.current);
    setConfetti([]);
    setShowUsernameInput(false);
    if (next === "minecraft") {
      void fetchMods(currentUsername);
    } else {
      void fetchThunderstoreMods();
    }
  };

  const fetchRandomAuthor = async () => {
    setIsLoadingRandom(true);
    try {
      const username = await findRandomAuthor(
        currentUsername,
        recentAuthorsRef.current
      );
      recentAuthorsRef.current = [username, ...recentAuthorsRef.current].slice(
        0,
        RECENT_AUTHOR_LIMIT
      );
      await fetchMods(username);
      setUsernameInput("");
      setShowUsernameInput(false);
    } catch (err) {
      console.error("Random author error:", err);
      setError("Could not fetch random author");
    } finally {
      setIsLoadingRandom(false);
    }
  };

  useEffect(() => {
    const requestId = ++requestIdRef.current;
    void loadUserMods(DEFAULT_USERNAME).then((result) => {
      if (requestId === requestIdRef.current) applyLoadResult(result);
    });
  }, [applyLoadResult]);

  useEffect(() => () => clearTimeout(confettiTimeoutRef.current), []);

  const handleRefreshMods = () => {
    void fetchMods(usernameInput.trim() || DEFAULT_USERNAME);
    setShowUsernameInput(false);
  };

  useEffect(() => {
    if (!isSpinning || mods.length === 0) {
      lastSegmentRef.current = -1;
      return;
    }

    let animationId: number;
    const checkSegment = () => {
      if (wheelRef.current) {
        const matrix = window.getComputedStyle(wheelRef.current).transform;
        if (matrix && matrix !== "none") {
          const inner = matrix.slice(
            matrix.indexOf("(") + 1,
            matrix.lastIndexOf(")")
          );
          const [a = NaN, b = NaN] = inner
            .split(",")
            .map((value) => parseFloat(value));
          const currentRotation =
            ((((Math.atan2(b, a) * 180) / Math.PI) % 360) + 360) % 360;
          const section = Math.floor(currentRotation / TICK_INTERVAL_DEGREES);
          if (
            lastSegmentRef.current !== -1 &&
            section !== lastSegmentRef.current
          ) {
            playSound("tick");
          }
          lastSegmentRef.current = section;
        }
      }
      animationId = requestAnimationFrame(checkSegment);
    };

    checkSegment();
    return () => cancelAnimationFrame(animationId);
  }, [isSpinning, mods.length, playSound]);

  const spinWheel = () => {
    if (!canSpin) return;
    setIsSpinning(true);
    setSelectedMod(null);
    clearTimeout(confettiTimeoutRef.current);
    setConfetti([]);
    playSound("spin");
    const spins = 8 + Math.random() * 5;
    const randomAngle = Math.random() * 360;
    const totalRotation = rotation + spins * 360 + randomAngle;
    setRotation(totalRotation);
    setTimeout(() => {
      const normalizedRotation = totalRotation % 360;
      const selectedIndex =
        Math.floor((360 - normalizedRotation) / segmentAngle) % mods.length;
      setSelectedMod(mods[selectedIndex]);
      setIsSpinning(false);
      setConfetti(createConfetti());
      confettiTimeoutRef.current = setTimeout(
        () => setConfetti([]),
        CONFETTI_DURATION_MS
      );
      playSound("win");
    }, SPIN_DURATION_MS);
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100dvh-68px)] flex-col px-4 py-4">
        <div className="mb-6 flex items-center justify-between">
          <BackButton onBack={onBack} />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <Loader2 className="mx-auto mb-4 h-16 w-16 animate-spin text-crown-gold" />
          <h2 className="font-pixel text-2xl text-crown-gold">
            LOADING MODS...
          </h2>
          <p className="mt-2 font-code text-sm text-gray-400">
            Fetching from {currentGame.source} & calculating colors
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-68px)] flex-col items-center px-4 py-4">
      <PixelConfetti pieces={confetti} />

      <WheelToolbar
        onBack={onBack}
        showAuthorControls={isMinecraft}
        game={game}
        onSelectGame={handleSelectGame}
        gameSelectDisabled={isSpinning}
        showUsernameInput={showUsernameInput}
        onToggleUsernameInput={() => setShowUsernameInput(!showUsernameInput)}
        onRandom={() => void fetchRandomAuthor()}
        isLoadingRandom={isLoadingRandom}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
      />

      <AnimatePresence>
        {isMinecraft && showUsernameInput && (
          <m.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="pixel-border z-20 mb-4 w-full bg-obsidian-800 p-4"
          >
            <p className="mb-2 font-pixel text-xs text-gray-500">
              MODRINTH USERNAME
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder={DEFAULT_USERNAME}
                className="flex-1 border-2 border-obsidian-600 bg-obsidian-900 px-3 py-2 font-code text-sm text-white transition-colors outline-hidden placeholder:text-gray-600 placeholder:opacity-50 focus:border-crown-gold"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleRefreshMods();
                }}
              />
              <button
                type="button"
                onClick={handleRefreshMods}
                className="border-2 border-crown-gold bg-crown-gold/20 p-2 text-crown-gold transition-colors hover:bg-crown-gold/30"
                aria-label="Refresh mods"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 font-code text-xs text-gray-500">
              Current: {currentUsername}
            </p>
          </m.div>
        )}
      </AnimatePresence>

      <m.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="mb-2 font-pixel text-4xl text-crown-gold crown-glow md:text-5xl">
          MOD WHEEL
        </h1>
        <p className="font-code text-gray-400">
          {isMinecraft
            ? `Spin to discover a random mod by ${currentUsername}`
            : `Spin to discover a random ${currentGame.label} mod`}
        </p>
        {error && (
          <p className="mt-2 font-code text-xs text-tajin-red">
            {error} - Using fallback mods
          </p>
        )}
      </m.div>

      <WheelDisc
        mods={mods}
        selectedMod={selectedMod}
        isSpinning={isSpinning}
        rotation={rotation}
        wheelKey={wheelKey}
        wheelRef={wheelRef}
        segmentAngle={segmentAngle}
      />

      <SpinButton
        isSpinning={isSpinning}
        canSpin={canSpin}
        onSpin={spinWheel}
      />

      {selectedMod && (
        <m.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="pixel-border mt-8 w-full max-w-md bg-obsidian-800 p-6"
        >
          <div className="flex items-start gap-4">
            {selectedMod.iconUrl ? (
              <img
                src={selectedMod.iconUrl}
                alt={selectedMod.name}
                className="pixel-border-sm h-16 w-16 shrink-0"
                style={{ imageRendering: "pixelated" }}
              />
            ) : (
              <div
                className="pixel-border-sm h-16 w-16 shrink-0"
                style={{ backgroundColor: selectedMod.color }}
              />
            )}
            <div className="flex-1">
              <h3 className="mb-1 font-pixel text-2xl text-crown-gold">
                {selectedMod.name}
              </h3>
              <p className="mb-4 font-code text-sm text-gray-400">
                {selectedMod.description}
              </p>
              <a
                href={selectedMod.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-crown-gold bg-crown-gold/20 px-4 py-2 font-pixel text-sm text-crown-gold transition-colors hover:bg-crown-gold/30"
              >
                VIEW MOD
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </m.div>
      )}

      <div className="mx-auto mt-8 flex max-w-lg flex-wrap justify-center gap-2">
        {mods.map((mod) => (
          <div
            key={mod.name}
            className="pixel-border-sm relative h-8 w-8 shrink-0 cursor-help overflow-hidden"
            style={{ backgroundColor: mod.color }}
            title={mod.name}
          >
            {mod.iconUrl && (
              <img
                src={mod.iconUrl}
                alt={mod.name}
                className="h-full w-full object-cover"
                style={{ imageRendering: "pixelated" }}
              />
            )}
          </div>
        ))}
      </div>

      <p className="mt-6 text-center font-pixel text-xs text-gray-500">
        {mods.length} MODS LOADED FROM {currentGame.source.toUpperCase()}
      </p>
    </div>
  );
}
