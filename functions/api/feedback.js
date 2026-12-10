// noinspection JSUnusedGlobalSymbols
// noinspection JSUnresolvedVariable

export async function onRequestPost(context) {
  try {
    const feedbackData = await context.request.json();

    if (
      !feedbackData.sentiment ||
      !feedbackData.category ||
      !feedbackData.message
    ) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Missing required fields",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    if (feedbackData.email && feedbackData.email.length > 254) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Email exceeds maximum length",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (feedbackData.message.length > 15000) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Message exceeds maximum length",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const feedbackId = `feedback_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;

    const feedbackRecord = {
      id: feedbackId,
      sentiment: feedbackData.sentiment,
      category: feedbackData.category,
      email: feedbackData.email || "",
      message: feedbackData.message,
      submittedAt: feedbackData.timestamp || new Date().toISOString(),
      userAgent: context.request.headers.get("User-Agent") || "unknown",
      ip: context.request.headers.get("CF-Connecting-IP") || "unknown",
      completed: false,
      tags: [],
    };

    if (context.env.FEEDBACK_AND_STATS_KV) {
      await context.env.FEEDBACK_AND_STATS_KV.put(
        feedbackId,
        JSON.stringify(feedbackRecord),
        {
          metadata: {
            sentiment: feedbackData.sentiment,
            category: feedbackData.category,
            timestamp: feedbackRecord.submittedAt,
            completed: false,
          },
        }
      );

      const dateKey = new Date().toISOString().split("T")[0];
      const indexKey = `index:${dateKey}`;

      const existingIndexStr =
        await context.env.FEEDBACK_AND_STATS_KV.get(indexKey);
      const existingIndex = existingIndexStr
        ? JSON.parse(existingIndexStr)
        : [];
      existingIndex.push(feedbackId);

      await context.env.FEEDBACK_AND_STATS_KV.put(
        indexKey,
        JSON.stringify(existingIndex)
      );
    } else {
      return new Response(
        JSON.stringify({
          success: false,
          error:
            "Storage not configured. Please bind FEEDBACK_AND_STATS_KV in Cloudflare settings.",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Feedback received successfully",
        id: feedbackId,
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error) {
    console.error("Feedback error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: "Failed to process feedback: " + error.message,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function onRequestGet(context) {
  try {
    const url = new URL(context.request.url);
    const stats = url.searchParams.get("stats");

    if (!context.env.FEEDBACK_AND_STATS_KV) {
      return new Response(JSON.stringify({ error: "KV not configured" }), {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    if (stats === "curseforge") {
      const statsStr =
        await context.env.FEEDBACK_AND_STATS_KV.get("curseforge_stats");
      if (!statsStr) {
        return new Response(JSON.stringify({ error: "Stats not found" }), {
          status: 404,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        });
      }
      const statsData = JSON.parse(statsStr);
      return new Response(JSON.stringify(statsData), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    if (stats === "modrinth") {
      const statsStr =
        await context.env.FEEDBACK_AND_STATS_KV.get("modrinth_stats");
      if (!statsStr) {
        return new Response(JSON.stringify({ error: "Stats not found" }), {
          status: 404,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        });
      }
      const statsData = JSON.parse(statsStr);
      return new Response(JSON.stringify(statsData), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    console.error("Error retrieving data:", error);
    return new Response(
      JSON.stringify({ error: "Error retrieving data: " + error.message }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
}
