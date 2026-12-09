import { motion, AnimatePresence } from "framer-motion";
import { Compass, Info } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { IS_MAC } from "@/lib/site";

interface HeaderProps {
  onLogoClick?: () => void;
  onPagesOpen: () => void;
}

export default function Header({ onLogoClick, onPagesOpen }: HeaderProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!infoOpen) return;
    const handler = (e: MouseEvent) => {
      if (infoRef.current && !infoRef.current.contains(e.target as Node)) {
        setInfoOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [infoOpen]);

  return (
    <header className="sticky top-0 z-50 bg-obsidian-900/95 backdrop-blur-xs border-b-4 border-crown-gold">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4 w-full">
            <motion.button
              className="flex items-center gap-3 ml-16"
              whileHover={{ scale: 1.02 }}
              onClick={onLogoClick}
            >
              <img src="/images/icons/crown.svg" alt="" className="w-10 h-10" />
              <div>
                <h1 className="font-royal text-xl font-bold text-crown-gold crown-glow tracking-wider">
                  King-Tajin
                </h1>
              </div>
            </motion.button>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              onClick={onPagesOpen}
              className="flex items-center gap-2 px-3 py-2 bg-obsidian-700 border-2 border-obsidian-500 hover:border-crown-gold text-gray-400 hover:text-crown-gold transition-all min-h-[44px] min-w-[44px] sm:w-auto md:w-64 lg:w-80"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Browse pages"
            >
              <Compass className="w-4 h-4" />
              <span className="hidden sm:inline font-code text-sm">
                Browse pages...
              </span>
              <kbd className="hidden lg:inline ml-auto px-2 py-0.5 bg-obsidian-900 text-xs font-code border border-obsidian-500">
                {IS_MAC ? "⌘/" : "Ctrl+/"}
              </kbd>
            </motion.button>

            <a
              href="https://github.com/King-Tajin"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-obsidian-700 text-gray-400 hover:text-crown-gold transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="GitHub"
            >
              <span
                className="block w-5 h-5 bg-current"
                aria-hidden="true"
                style={{
                  maskImage: "url(/images/icons/github.svg)",
                  WebkitMaskImage: "url(/images/icons/github.svg)",
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                }}
              />
            </a>

            <div ref={infoRef} className="relative">
              <button
                onClick={() => setInfoOpen((o) => !o)}
                className={`p-2 hover:bg-obsidian-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                  infoOpen
                    ? "text-crown-gold bg-obsidian-700"
                    : "text-gray-400 hover:text-crown-gold"
                }`}
                aria-label="Legal information"
                aria-expanded={infoOpen}
              >
                <Info className="w-5 h-5" />
              </button>

              <AnimatePresence>
                {infoOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-2 w-52 bg-obsidian-800 z-50"
                    style={{
                      border: "2px solid",
                      borderImageSlice: 1,
                      borderImageSource:
                        "linear-gradient(180deg, #5000aa 0%, #28007c 100%)",
                    }}
                  >
                    <div className="px-4 py-2.5 border-b-2 border-obsidian-700">
                      <p className="font-pixel text-[9px] text-gray-500 tracking-widest">
                        LEGAL
                      </p>
                    </div>
                    <div className="p-1.5 flex flex-col gap-0.5">
                      <a
                        href="/privacy_policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setInfoOpen(false)}
                        className="flex items-center px-3 py-2.5 hover:bg-obsidian-700 text-gray-400 hover:text-crown-gold transition-colors font-code text-sm"
                      >
                        Privacy Policy
                      </a>
                      <a
                        href="/terms_of_service"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setInfoOpen(false)}
                        className="flex items-center px-3 py-2.5 hover:bg-obsidian-700 text-gray-400 hover:text-crown-gold transition-colors font-code text-sm"
                      >
                        Terms of Service
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div className="h-1 tajin-accent" />
    </header>
  );
}
