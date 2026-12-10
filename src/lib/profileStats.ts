import { useEffect, useState } from "react";

export type PlatformId = "modrinth" | "curseforge" | "thunderstore";

export interface ModStat {
  name: string;
  downloads: number;
  url: string;
}

export interface PlatformStats {
  username: string;
  projects: number;
  downloads: number;
  secondary: number;
  profileUrl: string;
  mods: ModStat[];
}

interface StatsResponse {
  username?: string;
  project_count?: number;
  total_downloads?: number;
  followers?: number;
  likes?: number;
  profile_url?: string;
  mods?: ModStat[];
}

export interface PlatformConfig {
  id: PlatformId;
  label: string;
  icon: string;
  endpoint: string;
  defaultUsername: string;
  secondaryLabel: string;
  profileUrl: (data: StatsResponse, username: string) => string;
  secondaryValue: (data: StatsResponse) => number;
  cardClass: string;
  iconBoxClass: string;
  accentTextClass: string;
}

export const PLATFORMS: PlatformConfig[] = [
  {
    id: "modrinth",
    label: "Modrinth",
    icon: "/images/icons/modrinth.svg",
    endpoint: "/api/stats?stats=modrinth",
    defaultUsername: "King_Tajin",
    secondaryLabel: "FOLLOWERS",
    profileUrl: (_data, username) => `https://modrinth.com/user/${username}`,
    secondaryValue: (data) => data.followers || 0,
    cardClass: "hover:shadow-tajin-lime/20",
    iconBoxClass: "bg-tajin-lime/20",
    accentTextClass: "text-tajin-lime",
  },
  {
    id: "curseforge",
    label: "CurseForge",
    icon: "/images/icons/curseforge_icon.svg",
    endpoint: "/api/stats?stats=curseforge",
    defaultUsername: "king_tajin",
    secondaryLabel: "FOLLOWERS",
    profileUrl: (_data, username) =>
        `https://www.curseforge.com/members/${username}/projects`,
    secondaryValue: (data) => data.followers || 0,
    cardClass: "hover:shadow-tajin-red/20",
    iconBoxClass: "bg-tajin-red/20",
    accentTextClass: "text-tajin-red",
  },
  {
    id: "thunderstore",
    label: "Thunderstore",
    icon: "/images/icons/thunderstore.svg",
    endpoint: "/api/thunderstore",
    defaultUsername: "Yellow_Skipper_Games",
    secondaryLabel: "LIKES",
    profileUrl: (data, username) =>
        data.profile_url ||
        `https://thunderstore.io/c/slots-and-daggers/p/${username}/`,
    secondaryValue: (data) => data.likes || 0,
    cardClass: "hover:shadow-[#23FFB0]/20 md:col-span-2 lg:col-span-1",
    iconBoxClass: "bg-[#23FFB0]/20",
    accentTextClass: "text-[#23FFB0]",
  },
];

const fetchPlatformStats = async (
    platform: PlatformConfig
): Promise<PlatformStats> => {
  const response = await fetch(platform.endpoint);
  if (!response.ok) throw new Error(`Failed to fetch ${platform.label} stats`);
  const data = (await response.json()) as StatsResponse;
  const username = data.username || platform.defaultUsername;
  return {
    username,
    projects: data.project_count || 0,
    downloads: data.total_downloads || 0,
    secondary: platform.secondaryValue(data),
    profileUrl: platform.profileUrl(data, username),
    mods: data.mods || [],
  };
};

const statsRequests = new Map<PlatformId, Promise<PlatformStats>>();

const loadPlatformStats = (
    platform: PlatformConfig
): Promise<PlatformStats> => {
  const cached = statsRequests.get(platform.id);
  if (cached) return cached;
  const request = fetchPlatformStats(platform);
  statsRequests.set(platform.id, request);
  request.catch(() => statsRequests.delete(platform.id));
  return request;
};

export function useProfileStats() {
  const [stats, setStats] = useState<
      Partial<Record<PlatformId, PlatformStats>>
  >({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      await Promise.all(
          PLATFORMS.map(async (platform) => {
            try {
              const result = await loadPlatformStats(platform);
              if (active) {
                setStats((prev) => ({ ...prev, [platform.id]: result }));
              }
            } catch (error) {
              console.error(`Error fetching ${platform.label} data:`, error);
            }
          })
      );
      if (active) setLoading(false);
    };

    void load();
    return () => {
      active = false;
    };
  }, []);

  return { stats, loading };
}