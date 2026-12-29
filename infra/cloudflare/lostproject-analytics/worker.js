const ALLOWED_ORIGIN = "https://madmandd.github.io";
const MAX_BODY_BYTES = 4096;
const MAX_PAGE_PATH_LENGTH = 512;
const MAX_PAGE_TITLE_LENGTH = 180;

const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin",
};

function response(body, status = 200, extraHeaders = {}) {
  return new Response(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function json(body, status = 200, withCors = true) {
  return response(JSON.stringify(body), status, {
    "Content-Type": "application/json; charset=utf-8",
    ...(withCors ? corsHeaders : {}),
  });
}

function validOrigin(request) {
  return request.headers.get("Origin") === ALLOWED_ORIGIN;
}

function constantTimeEqual(candidate, expected) {
  const left = new TextEncoder().encode(String(candidate || ""));
  const right = new TextEncoder().encode(String(expected || ""));
  let difference = left.length ^ right.length;
  const length = Math.max(left.length, right.length);
  for (let index = 0; index < length; index += 1) {
    difference |= (left[index] || 0) ^ (right[index] || 0);
  }
  return difference === 0;
}

function normalizePagePath(value) {
  if (typeof value !== "string") return null;
  const candidate = value.trim();

  if (
    !candidate ||
    candidate.length > MAX_PAGE_PATH_LENGTH ||
    !candidate.startsWith("/") ||
    candidate.startsWith("//") ||
    candidate.includes("?") ||
    candidate.includes("#") ||
    candidate.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(candidate)
  ) {
    return null;
  }

  let parsed;
  try {
    parsed = new URL(candidate, ALLOWED_ORIGIN);
  } catch {
    return null;
  }

  if (
    parsed.origin !== ALLOWED_ORIGIN ||
    parsed.pathname !== candidate ||
    candidate === "/lostproject" ||
    candidate.startsWith("/lostproject/")
  ) {
    return null;
  }

  return candidate;
}

function normalizeReferrerHost(value) {
  if (typeof value !== "string") return "direct";
  const host = value.trim().toLowerCase().replace(/\.$/, "");
  if (host === "direct" || host === "internal") return host;
  if (host.length > 253 || !/^(?=.{1,253}$)[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(host)) {
    return "direct";
  }
  return host;
}

function normalizeTitle(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_PAGE_TITLE_LENGTH);
}

function vietnamDay(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return values.year + "-" + values.month + "-" + values.day;
}

function vietnamDayOffset(day, offset) {
  const date = new Date(day + "T00:00:00+07:00");
  date.setUTCDate(date.getUTCDate() - offset);
  return vietnamDay(date);
}

async function adminSummary(request, env) {
  if (!validOrigin(request)) {
    return json({ error: "origin_not_allowed" }, 403, false);
  }

  if (request.method !== "GET") {
    return json({ error: "method_not_allowed" }, 405);
  }

  const expectedToken = env.ANALYTICS_ADMIN_TOKEN;
  if (typeof expectedToken !== "string" || expectedToken.length < 32) {
    return json({ error: "admin_auth_not_configured" }, 503);
  }

  const authorization = request.headers.get("Authorization") || "";
  const suppliedToken = authorization.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : "";
  if (!constantTimeEqual(suppliedToken, expectedToken)) {
    return json({ error: "unauthorized" }, 401);
  }

  const url = new URL(request.url);
  const requestedDays = Number.parseInt(url.searchParams.get("days") || "30", 10);
  const allowedDays = new Set([7, 30, 90, 365]);
  const days = allowedDays.has(requestedDays) ? requestedDays : 30;
  const today = vietnamDay(new Date());
  const from = vietnamDayOffset(today, days - 1);

  try {
    const [totalsResult, dailyResult, pagesResult, referrersResult] = await Promise.all([
      env.DB.prepare(
        "SELECT COALESCE(SUM(views), 0) AS total_views, COUNT(DISTINCT page_path) AS unique_pages, COUNT(DISTINCT day_vn) AS active_days FROM page_view_daily WHERE day_vn BETWEEN ? AND ?"
      ).bind(from, today).first(),
      env.DB.prepare(
        "SELECT day_vn AS day, SUM(views) AS views FROM page_view_daily WHERE day_vn BETWEEN ? AND ? GROUP BY day_vn ORDER BY day_vn ASC"
      ).bind(from, today).all(),
      env.DB.prepare(
        "SELECT page_path AS page_path, MAX(page_title) AS page_title, SUM(views) AS views FROM page_view_daily WHERE day_vn BETWEEN ? AND ? GROUP BY page_path ORDER BY views DESC, page_path ASC LIMIT 20"
      ).bind(from, today).all(),
      env.DB.prepare(
        "SELECT referrer_host AS referrer_host, SUM(views) AS views FROM page_view_daily WHERE day_vn BETWEEN ? AND ? GROUP BY referrer_host ORDER BY views DESC, referrer_host ASC LIMIT 20"
      ).bind(from, today).all(),
    ]);

    return json({
      range: { days, from, to: today },
      totals: {
        pageViews: Number(totalsResult?.total_views || 0),
        pages: Number(totalsResult?.unique_pages || 0),
        activeDays: Number(totalsResult?.active_days || 0),
      },
      daily: dailyResult.results || [],
      topPages: pagesResult.results || [],
      referrers: referrersResult.results || [],
    });
  } catch {
    return json({ error: "analytics_read_failed" }, 503);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health" && request.method === "GET") {
      try {
        await env.DB.prepare("SELECT 1 AS ok").first();
        return json({ ok: true, service: "lostproject-analytics", database: "available" }, 200, false);
      } catch {
        return json({ ok: false, service: "lostproject-analytics", database: "unavailable" }, 503, false);
      }
    }

    const supportedPaths = new Set(["/v1/page-view", "/v1/admin/summary"]);
    if (!supportedPaths.has(url.pathname)) {
      return json({ error: "not_found" }, 404, validOrigin(request));
    }

    if (request.method === "OPTIONS") {
      if (!validOrigin(request)) return response(null, 403);
      return response(null, 204, corsHeaders);
    }

    if (url.pathname === "/v1/admin/summary") {
      return adminSummary(request, env);
    }

    if (request.method !== "POST") {
      return json({ error: "method_not_allowed" }, 405, validOrigin(request));
    }

    if (!validOrigin(request)) {
      return json({ error: "origin_not_allowed" }, 403, false);
    }

    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return json({ error: "payload_too_large" }, 413);
    }

    const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
    if (
      !contentType.startsWith("text/plain") &&
      !contentType.startsWith("application/json")
    ) {
      return json({ error: "unsupported_media_type" }, 415);
    }

    let payload;
    try {
      const rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
        return json({ error: "payload_too_large" }, 413);
      }
      payload = JSON.parse(rawBody);
    } catch {
      return json({ error: "invalid_payload" }, 400);
    }

    const pagePath = normalizePagePath(payload?.pagePath);
    if (!pagePath) {
      return json({ error: "invalid_page_path" }, 400);
    }

    const pageTitle = normalizeTitle(payload?.pageTitle);
    const referrerHost = normalizeReferrerHost(payload?.referrerHost);
    const now = new Date();
    const day = vietnamDay(now);
    const lastSeenAt = now.toISOString();

    try {
      const statement = [
        "INSERT INTO page_view_daily (day_vn, page_path, page_title, referrer_host, views, last_seen_at)",
        "VALUES (?, ?, ?, ?, 1, ?)",
        "ON CONFLICT (day_vn, page_path, referrer_host)",
        "DO UPDATE SET page_title = excluded.page_title,",
        "views = page_view_daily.views + 1,",
        "last_seen_at = excluded.last_seen_at"
      ].join(" ");
      await env.DB.prepare(statement)
        .bind(day, pagePath, pageTitle, referrerHost, lastSeenAt)
        .run();

      return response(null, 204, corsHeaders);
    } catch {
      return json({ error: "write_failed" }, 503);
    }
  },
};
