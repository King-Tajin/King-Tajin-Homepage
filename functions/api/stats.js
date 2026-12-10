// noinspection JSUnusedGlobalSymbols
// noinspection JSUnresolvedVariable

const KV_KEYS = {
  curseforge: "curseforge_stats",
  modrinth: "modrinth_stats",
};

const jsonResponse = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });

export async function onRequestGet(context) {
  try {
    const url = new URL(context.request.url);
    const stats = url.searchParams.get("stats");

    if (!context.env.FEEDBACK_AND_STATS_KV) {
      return jsonResponse({ error: "KV not configured" }, 500);
    }

    const kvKey = Object.hasOwn(KV_KEYS, stats) ? KV_KEYS[stats] : null;

    if (!kvKey) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const statsStr = await context.env.FEEDBACK_AND_STATS_KV.get(kvKey);

    if (!statsStr) {
      return jsonResponse({ error: "Stats not found" }, 404);
    }

    return jsonResponse(JSON.parse(statsStr));
  } catch (error) {
    console.error("Error retrieving data:", error);
    return jsonResponse(
      { error: "Error retrieving data: " + error.message },
      500
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
