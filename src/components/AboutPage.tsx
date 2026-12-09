import { motion } from "framer-motion";
import {
  ChevronRight,
  Disc3,
  Flame,
  Layers,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import OrbitingLogos from "@/components/about/OrbitingLogos";
import StatsCard from "@/components/about/StatsCard";
import TajinRain from "@/components/about/TajinRain";
import { PLATFORMS, useProfileStats } from "@/lib/profileStats";

interface AboutPageProps {
  onOpenWheel: () => void;
  onOpenStore: () => void;
  onOpenProjects: () => void;
}

const SOCIALS = [
  {
    href: "https://youtube.com/@KingTajin",
    title: "YOUTUBE",
    description:
      "Watch trailers, mod showcases, and development updates on my channel.",
    iconPath:
      "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    iconClass: "text-tajin-red",
    boxClass: "bg-tajin-red/20 group-hover:bg-tajin-red/30",
  },
  {
    href: "https://discord.gg/sU2XRxK8EB",
    title: "DISCORD",
    description:
      "Join the community, get support, and chat with other modders.",
    iconPath:
      "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z",
    iconClass: "text-crown-gold",
    boxClass: "bg-crown-gold/20 group-hover:bg-crown-gold/30",
  },
  {
    href: "https://github.com/King-Tajin",
    title: "GITHUB",
    description:
      "View source code, contribute to projects, and track development.",
    iconPath:
      "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    iconClass: "text-tajin-lime",
    boxClass: "bg-tajin-lime/20 group-hover:bg-tajin-lime/30",
  },
];

export default function AboutPage({
  onOpenWheel,
  onOpenStore,
  onOpenProjects,
}: AboutPageProps) {
  const { stats, loading } = useProfileStats();

  return (
    <div className="relative flex min-h-[calc(100vh-68px)] flex-col overflow-hidden">
      <TajinRain />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl text-center"
        >
          <div className="mb-20 flex items-center justify-center gap-4">
            <div className="relative h-32 w-32">
              <OrbitingLogos />
              <div className="pixel-border-thick absolute top-1/2 left-1/2 z-10 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-obsidian-700">
                <img
                  src="/images/icons/king-tajin.svg"
                  alt=""
                  className="float-animation h-20 w-20"
                />
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute -top-3 -right-3 z-20"
              >
                <Flame className="h-10 w-10 text-tajin-red" />
              </motion.div>
              <div className="pixel-border-sm absolute -bottom-14 left-1/2 z-30 -translate-x-1/2 bg-obsidian-800 px-4 py-1 whitespace-nowrap">
                <p className="font-pixel text-sm tracking-widest text-tajin-lime">
                  Game & Mod Developer
                </p>
              </div>
            </div>
          </div>

          <h1 className="font-pixel crown-glow mt-16 mb-4 text-6xl font-bold tracking-wide text-crown-gold md:text-8xl">
            KING TAJIN
          </h1>

          <p className="pixel-border-sm mx-auto mb-12 max-w-2xl bg-obsidian-800/50 p-4 font-code text-lg leading-relaxed text-gray-400">
            <strong className="text-gray-200">Important Notice:</strong> My only
            official Discord account is{" "}
            <code className="rounded-xs bg-obsidian-900 px-1 py-0.5 text-crown-amber">
              king._.tajin
            </code>
            . I do not use alternate or secondary accounts.
            <br />
            <br />
            If you have suggestions, encounter issues, or want to help improve
            these mods, please use the feedback form linked on this site.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-3"
        >
          {SOCIALS.map((social) => (
            <a
              key={social.title}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group pixel-border-sm cursor-pointer bg-obsidian-800 p-6 transition-transform hover:-translate-y-1"
            >
              <div
                className={`pixel-border-sm mb-4 flex h-14 w-14 items-center justify-center transition-colors ${social.boxClass}`}
              >
                <svg
                  className={`h-7 w-7 ${social.iconClass}`}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={social.iconPath} />
                </svg>
              </div>
              <h3 className="mb-2 font-pixel text-xl text-crown-gold">
                {social.title}
              </h3>
              <p className="font-code text-sm text-gray-500">
                {social.description}
              </p>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.button
            onClick={onOpenWheel}
            className="group relative bg-crown-gold transition-colors hover:bg-crown-gold/90"
            style={{
              border: "4px solid",
              borderImageSlice: 1,
              borderImageSource:
                "linear-gradient(180deg, #ffd700 0%, #b8860b 100%)",
            }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 20px rgba(255, 215, 0, 0.4)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center justify-center gap-3 px-10 py-4 font-pixel text-xl tracking-wider text-obsidian-900">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Disc3 className="h-6 w-6" />
              </motion.div>
              SPIN THE MOD WHEEL
              <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-2" />
            </span>
          </motion.button>

          <motion.button
            onClick={onOpenStore}
            className="group relative bg-tajin-red transition-colors hover:bg-tajin-red/90"
            style={{
              border: "4px solid",
              borderImageSlice: 1,
              borderImageSource:
                "linear-gradient(180deg, #ff6b6b 0%, #c92a2a 100%)",
            }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 20px rgba(255, 107, 107, 0.4)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center justify-center gap-3 px-10 py-4 font-pixel text-xl tracking-wider text-white">
              <ShoppingBag className="h-6 w-6" />
              MERCH STORE
              <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-2" />
            </span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-20 w-full max-w-6xl"
        >
          <div className="mb-8 text-center">
            <h2 className="mb-2 font-pixel text-3xl text-crown-gold">
              STATISTICS
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-crown-gold" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PLATFORMS.map((platform) => {
                const platformStats = stats[platform.id];
                return (
                  platformStats && (
                    <StatsCard
                      key={platform.id}
                      platform={platform}
                      stats={platformStats}
                    />
                  )
                );
              })}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-12 flex justify-center"
        >
          <motion.button
            onClick={onOpenProjects}
            className="group relative bg-obsidian-800 transition-colors hover:bg-obsidian-700"
            style={{
              border: "4px solid",
              borderImageSlice: 1,
              borderImageSource:
                "linear-gradient(180deg, #5000aa 0%, #28007c 100%)",
            }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 20px rgba(80, 0, 170, 0.4)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center justify-center gap-3 px-10 py-4 font-pixel text-xl tracking-wider text-crown-gold">
              <Layers className="h-6 w-6" />
              OTHER PROJECTS
              <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-2" />
            </span>
          </motion.button>
        </motion.div>
      </div>

      <footer className="relative z-10 border-t-4 border-obsidian-700 bg-obsidian-900/80 py-6">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="font-pixel text-sm text-gray-500">
            HOSTED WITH CLOUDFLARE
          </p>
        </div>
      </footer>
    </div>
  );
}
