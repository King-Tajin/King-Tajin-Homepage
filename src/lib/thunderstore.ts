import { loadAverageColor } from "@/lib/color";
import type { Mod, ModLoadResult } from "@/lib/modrinth";

interface ThunderstoreVersion {
  description?: string;
  icon?: string;
}

interface ThunderstorePackage {
  name: string;
  package_url: string;
  versions?: ThunderstoreVersion[];
}

export const THUNDERSTORE_COMMUNITY = "slots-and-daggers";

const COMMUNITY_URL = `https://thunderstore.io/c/${THUNDERSTORE_COMMUNITY}/`;
const PACKAGES_URL = `${COMMUNITY_URL}api/v1/package/`;
const IMAGE_CDN_URL = "https://images.weserv.nl/";
const DEFAULT_COLOR = "#FFD700";

const comingSoonMod = (): Mod => ({
  name: "Coming Soon",
  description: "Check back later for mods!",
  color: DEFAULT_COLOR,
  link: COMMUNITY_URL,
  iconUrl: "",
});

const resolveIconColor = async (iconUrl: string): Promise<string> => {
  const encoded = encodeURIComponent(iconUrl);
  const sources = [
    iconUrl,
    `${IMAGE_CDN_URL}?url=${encoded}&w=64&h=64&output=png`,
  ];
  for (const source of sources) {
    const color = await loadAverageColor(source);
    if (color) return color;
  }
  return DEFAULT_COLOR;
};

const toMod = async (pkg: ThunderstorePackage): Promise<Mod> => {
  const latest = pkg.versions?.[0];
  const iconUrl = latest?.icon || "";
  return {
    name: pkg.name.replaceAll("_", " "),
    description: latest?.description || "No description available",
    color: iconUrl ? await resolveIconColor(iconUrl) : DEFAULT_COLOR,
    link: pkg.package_url,
    iconUrl,
  };
};

export const fetchThunderstoreMods = async (): Promise<Mod[]> => {
  const response = await fetch(PACKAGES_URL, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Thunderstore request failed: ${response.status}`);
  }
  const packages = (await response.json()) as ThunderstorePackage[];
  const mods = await Promise.all(packages.map(toMod));
  return mods.toSorted((a, b) => a.name.localeCompare(b.name));
};

export const loadThunderstoreMods = async (): Promise<ModLoadResult> => {
  try {
    const mods = await fetchThunderstoreMods();
    if (mods.length === 0) {
      return {
        mods: [comingSoonMod()],
        error: "No mods found",
        username: null,
      };
    }
    return { mods, error: null, username: null };
  } catch (err) {
    console.error("Error fetching Thunderstore mods:", err);
    return {
      mods: [comingSoonMod()],
      error: "Failed to load mods",
      username: null,
    };
  }
};
