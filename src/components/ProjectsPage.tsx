import { m } from "framer-motion";
import { ArrowLeft, ExternalLink, Gamepad2 } from "lucide-react";

interface ChildProject {
  id: string;
  title: string;
  description: string;
  url: string;
  tag: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  accentColor: string;
  tag: string;
  children?: ChildProject[];
}

const PROJECTS: Project[] = [
  {
    id: "vagudle",
    title: "Vagudle",
    description:
      "A Wordle-inspired word-guessing game with manual cell painting, variable word lengths, hard mode, and auto-assist tools.",
    image: "/images/icons/vagudle.svg",
    url: "https://vagudle.king-tajin.dev",
    accentColor: "#22C55E",
    tag: "WORD GAME",
    children: [
      {
        id: "vagudle-android",
        title: "Vagudle for Android",
        description: "Play Vagudle on your phone with the Google Play app.",
        url: "https://play.google.com/store/apps/details?id=com.yellowskippergames.vagudle&hl=en_US",
        tag: "ANDROID APP",
      },
    ],
  },
  {
    id: "drumsync",
    title: "Drumsync Studio",
    description:
      "A simple MIDI-to-drum light mapper. Intended for personal use only.",
    image: "/images/icons/drumsync.svg",
    url: "https://drums.king-tajin.dev",
    accentColor: "#FFB13D",
    tag: "MIDI EDITOR",
  },
];

interface ProjectsPageProps {
  onBack: () => void;
}

export default function ProjectsPage({ onBack }: ProjectsPageProps) {
  return (
    <div className="min-h-[calc(100dvh-68px)] bg-obsidian-900 block-pattern">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <m.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-crown-gold transition-colors mb-10 font-code text-sm"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="flex items-center gap-4 mb-2">
            <div className="w-36 h-36 bg-obsidian-800 pixel-border-sm flex items-center justify-center shrink-0">
              <img
                src="/images/icons/yellow-skipper-games.svg"
                alt="Yellow Skipper Games"
                className="w-28 h-28"
              />
            </div>
            <div>
              <h1 className="font-pixel text-4xl text-crown-gold crown-glow tracking-wide">
                YELLOW SKIPPER GAMES
              </h1>
              <p className="font-code text-sm text-gray-500 mt-1">
                Games, tools, and experiments from Yellow Skipper Games
              </p>
            </div>
          </div>

          <div className="h-1 bg-linear-to-r from-crown-gold via-crown-amber to-transparent mb-10 mt-6" />
        </m.div>

        <div className="space-y-4">
          {PROJECTS.map((project, i) => {
            const children = project.children ?? [];
            return (
              <m.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <m.a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-stretch gap-0 bg-obsidian-800 pixel-border-sm hover:shadow-lg transition-shadow group block overflow-hidden"
                  whileHover={{
                    scale: 1.01,
                    boxShadow: `0 0 24px ${project.accentColor}33`,
                  }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div
                    className="w-1.5 shrink-0 origin-left scale-x-[0.667] transition-transform group-hover:scale-x-100"
                    style={{ background: project.accentColor }}
                  />

                  <div className="w-28 h-28 sm:w-36 sm:h-36 shrink-0 bg-obsidian-900 overflow-hidden flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <div className="flex flex-col justify-between flex-1 px-5 py-4 min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <h2
                            className="font-pixel text-xl tracking-wide truncate"
                            style={{ color: project.accentColor }}
                          >
                            {project.title}
                          </h2>
                          <span
                            className="font-pixel text-[9px] tracking-widest px-2 py-0.5 shrink-0 hidden sm:block"
                            style={{
                              background: `${project.accentColor}18`,
                              border: `1px solid ${project.accentColor}44`,
                              color: project.accentColor,
                            }}
                          >
                            {project.tag}
                          </span>
                        </div>
                        <ExternalLink
                          className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity mt-0.5"
                          style={{ color: project.accentColor }}
                        />
                      </div>
                      <p className="font-code text-sm text-gray-400 leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 mt-3">
                      <Gamepad2 className="w-3 h-3 text-gray-600" />
                      <span className="font-code text-xs text-gray-600 truncate">
                        {project.url.replace("https://", "")}
                      </span>
                    </div>
                  </div>
                </m.a>

                {children.length > 0 && (
                  <div className="ml-4 sm:ml-6">
                    {children.map((child, childIndex) => {
                      const isLast = childIndex === children.length - 1;
                      return (
                        <div
                          key={child.id}
                          className="relative pl-5 sm:pl-7 py-1.5"
                        >
                          <div
                            className="absolute left-0 top-0 w-1"
                            style={{
                              background: project.accentColor,
                              bottom: isLast ? "50%" : 0,
                            }}
                          />
                          <div
                            className="absolute left-0 top-1/2 h-1 w-5 sm:w-7 -translate-y-1/2"
                            style={{ background: project.accentColor }}
                          />
                          <m.a
                            href={child.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 bg-obsidian-800 pixel-border-sm px-4 py-2.5 group block"
                            whileHover={{
                              scale: 1.01,
                              boxShadow: `0 0 18px ${project.accentColor}33`,
                            }}
                            whileTap={{ scale: 0.99 }}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <h3
                                  className="font-pixel text-sm tracking-wide truncate"
                                  style={{ color: project.accentColor }}
                                >
                                  {child.title}
                                </h3>
                                <span
                                  className="font-pixel text-[8px] tracking-widest px-1.5 py-0.5 shrink-0 hidden sm:block"
                                  style={{
                                    background: `${project.accentColor}18`,
                                    border: `1px solid ${project.accentColor}44`,
                                    color: project.accentColor,
                                  }}
                                >
                                  {child.tag}
                                </span>
                              </div>
                              <p className="font-code text-xs text-gray-500 line-clamp-1 mt-0.5">
                                {child.description}
                              </p>
                            </div>
                            <ExternalLink
                              className="w-3.5 h-3.5 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity"
                              style={{ color: project.accentColor }}
                            />
                          </m.a>
                        </div>
                      );
                    })}
                  </div>
                )}
              </m.div>
            );
          })}
        </div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="font-pixel text-xs text-gray-600 tracking-widest">
            MORE PROJECTS COMING SOON
          </p>
        </m.div>
      </div>
    </div>
  );
}
