// noinspection JSUnusedGlobalSymbols
// noinspection JSUnresolvedVariable

const THUNDERSTORE_TEAM = "Yellow_Skipper_Games";
const THUNDERSTORE_COMMUNITIES = ["slots-and-daggers"];
const THUNDERSTORE_CACHE_KEY = "thunderstore_stats";
const THUNDERSTORE_STALE_KEY = "thunderstore_stats_stale";
const THUNDERSTORE_CACHE_TTL = 3600;

const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
};

async function loadThunderstoreStats() {
  const found = new Map();

  await Promise.all(
    THUNDERSTORE_COMMUNITIES.map(async (community) => {
      const response = await fetch(
        `https://thunderstore.io/c/${community}/api/v1/package/`,
        {
          headers: {
            Accept: "application/json",
            "User-Agent": "king-tajin-wiki",
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          `Thunderstore returned ${response.status} for ${community}`
        );
      }

      const packages = await response.json();

      for (const pkg of packages) {
        if (String(pkg.owner).toLowerCase() !== THUNDERSTORE_TEAM.toLowerCase())
          continue;
        if (found.has(pkg.full_name)) continue;
        found.set(pkg.full_name, { community, pkg });
      }
    })
  );

  const mods = [];
  let totalDownloads = 0;
  let totalLikes = 0;

  for (const { community, pkg } of found.values()) {
    const downloads = (pkg.versions || []).reduce(
      (sum, version) => sum + (version.downloads || 0),
      0
    );
    totalDownloads += downloads;
    totalLikes += pkg.rating_score || 0;
    mods.push({
      name: pkg.name,
      downloads,
      url: `https://thunderstore.io/c/${community}/p/${pkg.owner}/${pkg.name}/`,
    });
  }

  mods.sort((a, b) => b.downloads - a.downloads);

  const profileCommunity =
    found.size > 0
      ? found.values().next().value.community
      : THUNDERSTORE_COMMUNITIES[0];

  return {
    username: THUNDERSTORE_TEAM,
    project_count: mods.length,
    total_downloads: totalDownloads,
    likes: totalLikes,
    profile_url: `https://thunderstore.io/c/${profileCommunity}/p/${THUNDERSTORE_TEAM}/`,
    mods,
    updated_at: new Date().toISOString(),
  };
}

async function handleThunderstoreStats(env) {
  const kv = env.FEEDBACK_KV;

  if (kv) {
    const cached = await kv.get(THUNDERSTORE_CACHE_KEY);
    if (cached) {
      return new Response(cached, { headers: JSON_HEADERS });
    }
  }

  try {
    const body = JSON.stringify(await loadThunderstoreStats());

    if (kv) {
      await kv.put(THUNDERSTORE_CACHE_KEY, body, {
        expirationTtl: THUNDERSTORE_CACHE_TTL,
      });
      await kv.put(THUNDERSTORE_STALE_KEY, body);
    }

    return new Response(body, { headers: JSON_HEADERS });
  } catch (error) {
    console.error("Thunderstore stats error:", error);

    const stale = kv ? await kv.get(THUNDERSTORE_STALE_KEY) : null;
    if (stale) {
      return new Response(stale, { headers: JSON_HEADERS });
    }

    return new Response(
      JSON.stringify({ error: "Failed to load Thunderstore stats" }),
      { status: 502, headers: JSON_HEADERS }
    );
  }
}

export async function onRequestGet(context) {
  return handleThunderstoreStats(context.env);
}
