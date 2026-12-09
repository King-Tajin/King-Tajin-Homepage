import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import type { PlatformConfig, PlatformStats } from "@/lib/profileStats";

interface StatsCardProps {
  platform: PlatformConfig;
  stats: PlatformStats;
}

const formatNumber = (value: number) => value.toLocaleString();

const Divider = () => <div className="h-1 bg-obsidian-600" />;

export default function StatsCard({ platform, stats }: StatsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { accentTextClass } = platform;

  return (
    <motion.div
      className={`pixel-border-sm bg-obsidian-800 p-8 transition-all hover:shadow-lg ${platform.cardClass}`}
      whileHover={{ scale: 1.02 }}
    >
      <a
        href={stats.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group mb-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div
            className={`pixel-border-sm flex h-12 w-12 items-center justify-center ${platform.iconBoxClass}`}
          >
            <img src={platform.icon} alt={platform.label} className="h-7 w-7" />
          </div>
          <h3
            className={`font-pixel text-2xl ${accentTextClass} transition-opacity group-hover:opacity-80`}
          >
            {platform.label.toUpperCase()}
          </h3>
        </div>
        <ExternalLink
          className={`h-5 w-5 ${accentTextClass} opacity-70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100`}
        />
      </a>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-pixel text-base text-gray-400">PROJECTS</span>
          <span className="font-pixel text-4xl text-white">
            {stats.projects}
          </span>
        </div>
        <Divider />

        <div>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between"
          >
            <span className="font-pixel text-base text-gray-400">
              DOWNLOADS
            </span>
            <div className="flex items-center gap-2">
              <span className={`font-pixel text-4xl ${accentTextClass}`}>
                {formatNumber(stats.downloads)}
              </span>
              {stats.mods.length > 0 && (
                <motion.div
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className={`h-5 w-5 ${accentTextClass}`} />
                </motion.div>
              )}
            </div>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                key={`${platform.id}-mod-list`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pixel-border-sm mt-3 space-y-1 bg-obsidian-900/60 p-3">
                  {stats.mods.map((mod) => (
                    <a
                      key={mod.name}
                      href={mod.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/mod flex items-center justify-between px-2 py-1.5 transition-colors hover:bg-obsidian-700/50"
                    >
                      <span className="mr-4 truncate font-code text-sm text-gray-400 transition-colors group-hover/mod:text-white">
                        {mod.name}
                      </span>
                      <span
                        className={`font-pixel text-sm whitespace-nowrap ${accentTextClass}`}
                      >
                        {formatNumber(mod.downloads)}
                      </span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Divider />
        <div className="flex items-center justify-between">
          <span className="font-pixel text-base text-gray-400">
            {platform.secondaryLabel}
          </span>
          <span className="font-pixel text-3xl text-white">
            {formatNumber(stats.secondary)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
