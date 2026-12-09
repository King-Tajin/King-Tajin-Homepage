import { getAverageColor } from "@/lib/color";

export interface Mod {
  name: string;
  description: string;
  color: string;
  link: string;
  iconUrl: string;
}

interface ModrinthUser {
  id: string;
}

interface ModrinthProject {
  title: string;
  slug: string;
  description?: string;
  icon_url?: string | null;
}

interface ModrinthMember {
  role: string;
  user?: { username?: string };
}

const API = "https://api.modrinth.com/v2";
const DEFAULT_COLOR = "#FFD700";
const RANDOM_PROJECT_COUNT = 20;

export const DEFAULT_USERNAME = "King_Tajin";

export const FALLBACK_MODS: Mod[] = [
  {
    name: "Block Explosion Damage",
    description:
      "Balances TNT so explosions will damage blocks, requiring multiple explosions to break.",
    color: DEFAULT_COLOR,
    link: "https://modrinth.com/mod/block-explosion-damage",
    iconUrl: "",
  },
  {
    name: "GTA Horse Logic",
    description:
      "Horses smoke when damaged based on health, then explode dramatically. Inspired by how cars behave in GTA.",
    color: "#9CA3AF",
    link: "https://modrinth.com/mod/gta-horse-logic",
    iconUrl: "",
  },
  {
    name: "R.E.P.O. Love Potion",
    description:
      'Adds the love potion and "I Love" song from the popular game: R.E.P.O, along with extra mechanics.',
    color: DEFAULT_COLOR,
    link: "https://modrinth.com/mod/repo-love-potion",
    iconUrl: "",
  },
  {
    name: "Winter Enchantments",
    description:
      "Embrace the cold with 12 winter enchantments, 3 unique structures, and a new villager profession.",
    color: "#9CA3AF",
    link: "https://modrinth.com/mod/winter-enchantments",
    iconUrl: "",
  },
];

export const comingSoonMod = (username: string): Mod => ({
  name: "Coming Soon",
  description: "Check back later for mods!",
  color: DEFAULT_COLOR,
  link: `https://modrinth.com/user/${username}`,
  iconUrl: "",
});

const getJson = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, init);
  if (!response.ok) throw new Error(`Modrinth request failed: ${url}`);
  return (await response.json()) as T;
};

export const fetchUserMods = async (username: string): Promise<Mod[]> => {
  const user = await getJson<ModrinthUser>(`${API}/user/${username}`);
  const projects = await getJson<ModrinthProject[]>(
    `${API}/user/${user.id}/projects`
  );

  return Promise.all(
    projects.map(async (project) => {
      const mod: Mod = {
        name: project.title,
        description: project.description || "No description available",
        color: DEFAULT_COLOR,
        link: `https://modrinth.com/mod/${project.slug}`,
        iconUrl: project.icon_url || "",
      };
      if (!mod.iconUrl) return mod;
      return { ...mod, color: await getAverageColor(mod.iconUrl) };
    })
  );
};

export const findRandomAuthor = async (
  currentUsername: string,
  recentAuthors: string[]
): Promise<string> => {
  const noCache: RequestInit = { cache: "no-store" };
  const projects = await getJson<ModrinthProject[]>(
    `${API}/projects_random?count=${RANDOM_PROJECT_COUNT}`,
    noCache
  );
  const shuffled = projects.toSorted(() => Math.random() - 0.5);
  const recent = new Set(recentAuthors);

  let chosen: string | null = null;
  for (const project of shuffled) {
    const membersResponse = await fetch(
      `${API}/project/${project.slug}/members`,
      noCache
    );
    if (!membersResponse.ok) continue;
    const members = (await membersResponse.json()) as ModrinthMember[];
    const owner = members.find((m) => m.role === "Owner") || members[0];
    const username = owner?.user?.username;
    if (!username || username === currentUsername) continue;
    chosen = username;
    if (!recent.has(username)) break;
  }

  if (!chosen) throw new Error("No owner found");
  return chosen;
};

export interface ModLoadResult {
  mods: Mod[];
  error: string | null;
  username: string | null;
}

export const loadUserMods = async (
  username: string
): Promise<ModLoadResult> => {
  try {
    const mods = await fetchUserMods(username);
    if (mods.length === 0) {
      return {
        mods: [comingSoonMod(username)],
        error: "No mods found",
        username,
      };
    }
    return { mods, error: null, username };
  } catch (err) {
    console.error("Error fetching mods:", err);
    return {
      mods: FALLBACK_MODS,
      error: "Failed to load mods",
      username: null,
    };
  }
};
