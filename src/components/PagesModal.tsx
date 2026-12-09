import { motion } from "framer-motion";
import {
  Compass,
  X,
  ArrowRight,
  Home,
  Loader,
  ShoppingBag,
  NewspaperIcon,
  Layers,
  ExternalLink,
} from "lucide-react";
import { useEffect } from "react";
import { IS_MAC, STORE_URL, type SitePage } from "@/lib/site";

interface PagesModalProps {
  currentPage: SitePage;
  onClose: () => void;
  onNavigate: (page: SitePage) => void;
}

interface PageEntry {
  id: string;
  label: string;
  description: string;
  icon: typeof Home;
  page?: SitePage;
  externalUrl?: string;
}

const PAGES: PageEntry[] = [
  {
    id: "home",
    label: "Home",
    description: "Mods, downloads and everything King-Tajin",
    icon: Home,
    page: "about",
  },
  {
    id: "wheel",
    label: "Mod Wheel",
    description: "Spin the wheel to pick a mod",
    icon: Loader,
    page: "wheel",
  },
  {
    id: "store",
    label: "Merch Store",
    description: "Opens in a new tab",
    icon: ShoppingBag,
    externalUrl: STORE_URL,
  },
  {
    id: "feedback",
    label: "Feedback Form",
    description: "Report a bug or share an idea",
    icon: NewspaperIcon,
    page: "feedback",
  },
  {
    id: "projects",
    label: "Other Projects",
    description: "Games, tools and experiments from Yellow Skipper Games",
    icon: Layers,
    page: "projects",
  },
];

export default function PagesModal({
  currentPage,
  onClose,
  onNavigate,
}: PagesModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSelect = (entry: PageEntry) => {
    if (entry.externalUrl) {
      window.open(entry.externalUrl, "_blank", "noopener,noreferrer");
    } else if (entry.page) {
      onNavigate(entry.page);
    }
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-obsidian-900/90 backdrop-blur-xs flex items-start justify-center pt-[15vh]"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Browse pages"
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className="w-full max-w-2xl mx-4 bg-obsidian-800 border-4 border-crown-gold shadow-crown overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 p-4 border-b-2 border-obsidian-600">
          <Compass className="w-5 h-5 text-crown-gold" />
          <h2 className="flex-1 font-pixel text-lg text-crown-gold tracking-wide">
            BROWSE PAGES
          </h2>
          <span className="text-xs text-gray-500 font-code">
            {PAGES.length} pages
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-obsidian-700 text-gray-400 hover:text-crown-gold transition-colors"
            aria-label="Close pages"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
          <div className="px-4 py-2">
            <p className="text-xs font-code text-gray-500 uppercase tracking-wider">
              Pages
            </p>
          </div>
          {PAGES.map((entry) => {
            const Icon = entry.icon;
            const isCurrent = entry.page === currentPage;
            return (
              <motion.button
                key={entry.id}
                type="button"
                onClick={() => handleSelect(entry)}
                className="w-full flex items-center gap-4 p-4 hover:bg-obsidian-700 text-left transition-colors group"
                whileHover={{ x: 4 }}
              >
                <div
                  className={`w-10 h-10 border-2 flex items-center justify-center shrink-0 ${
                    isCurrent
                      ? "bg-crown-gold/20 border-crown-gold"
                      : "bg-crown-gold/10 border-crown-gold/30"
                  }`}
                >
                  <Icon className="w-5 h-5 text-crown-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-code text-white group-hover:text-crown-gold transition-colors truncate">
                      {entry.label}
                    </p>
                    {isCurrent && (
                      <span className="px-1.5 py-0.5 bg-crown-gold text-obsidian-900 text-[9px] font-bold shrink-0">
                        CURRENT
                      </span>
                    )}
                  </div>
                  <p className="font-code text-xs text-gray-400 line-clamp-1">
                    {entry.description}
                  </p>
                </div>
                {entry.externalUrl ? (
                  <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-crown-gold transition-colors opacity-0 group-hover:opacity-100 shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-crown-gold transition-colors opacity-0 group-hover:opacity-100 shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center justify-between p-3 border-t-2 border-obsidian-600 bg-obsidian-900/50">
          <div className="flex items-center gap-4 text-xs text-gray-500 font-code">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-obsidian-700 border border-obsidian-500">
                esc
              </kbd>
              Close
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-crown-amber font-code">
            <kbd className="px-1.5 py-0.5 bg-obsidian-700 border border-obsidian-500 text-crown-gold">
              {IS_MAC ? "⌘" : "Ctrl"}+/
            </kbd>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
