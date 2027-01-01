const SITE_ORIGIN = "https://alamin999bd.github.io";
const PRICE_BDT = 1000;
const APK_ASSET_NAME = "AIRA-AI.apk";
const GITHUB_API = "https://api.github.com";

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}

function corsHeaders(origin) {
  if (origin !== SITE_ORIGIN) return {};
  return {
    "access-control-allow-origin": SITE_ORIGIN,
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-allow-headers": "content-type,authorization",
    "vary": "Origin"
  };
}

async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return [...bytes].map(byte => byte.toString(16).padStart(2, "0")).join("");
}

async function validAdmin(request, env) {
  const supplied = request.headers.get("authorization") || "";
  const expected = env.ADMIN_TOKEN || "";
  if (expected.length < 32 || supplied.length !== expected.length + 7 || !supplied.startsWith("Bearer ")) return false;
  const left = new TextEncoder().encode(supplied.slice(7));
  const right = new TextEncoder().encode(expected);
  const a = new Uint8Array(await crypto.subtle.digest("SHA-256", left));
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", right));
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function githubHeaders(env, accept = "application/vnd.github+json") {
  return {
    "Authorization": "Bearer " + env.GITHUB_RELEASES_TOKEN,
    "Accept": accept,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "AIRA-Secure-Delivery"
  };
}

async function findPrivateApk(env) {
  if (!env.GITHUB_RELEASES_TOKEN || !env.GITHUB_OWNER || !env.GITHUB_REPO) {
    throw new Error("Private GitHub release source is not configured.");
  }
  const releaseUrl = GITHUB_API + "/repos/" +
    encodeURIComponent(env.GITHUB_OWNER) + "/" +
    encodeURIComponent(env.GITHUB_REPO) + "/releases/latest";
  const releaseResponse = await fetch(releaseUrl, { headers: githubHeaders(env) });
  if (!releaseResponse.ok) {
    throw new Error("Private GitHub release lookup failed (" + releaseResponse.status + ").");
  }
  const release = await releaseResponse.json();
  const asset = (release.assets || []).find(item =>
    item.name === APK_ASSET_NAME && item.state === "uploaded" && item.size > 0
  );
  if (!asset) throw new Error("The latest private GitHub release has no uploaded " + APK_ASSET_NAME + " asset.");
  return asset;
}

async function handle(request, env) {
  const url = new URL(request.url);
  const origin = request.headers.get("origin") || "";
  const cors = corsHeaders(origin);

  if (request.method === "OPTIONS") {
    if (origin && origin !== SITE_ORIGIN) return new Response(null, { status: 403 });
    return new Response(null, { status: 204, headers: cors });
  }

  if (url.pathname === "/health" && request.method === "GET") {
    return json({
      ok: true,
      service: "AIRA secure delivery",
      mode: "manual-approval",
      storage: "private-github-release"
    }, 200, cors);
  }

  if (url.pathname.startsWith("/admin/")) {
    if (!(await validAdmin(request, env))) return json({ error: "Unauthorized" }, 401, cors);

    if (url.pathname === "/admin/orders" && request.method === "GET") {
      const result = await env.DB.prepare(
        "SELECT id, status, price_bdt, created_at, expires_at, used_at FROM orders ORDER BY created_at DESC LIMIT 100"
      ).all();
      return json({ orders: result.results || [] }, 200, cors);
    }

    if (url.pathname === "/admin/orders" && request.method === "POST") {
      const id = crypto.randomUUID();
      await env.DB.prepare(
        "INSERT INTO orders (id, status, price_bdt, created_at) VALUES (?, 'pending', ?, ?)"
      ).bind(id, PRICE_BDT, new Date().toISOString()).run();
      return json({ id, status: "pending", price_bdt: PRICE_BDT }, 201, cors);
    }

    const reject = url.pathname.match(/^\/admin\/orders\/([0-9a-f-]+)\/reject$/i);
    if (reject && request.method === "POST") {
      const updated = await env.DB.prepare(
        "UPDATE orders SET status = 'rejected', token_hash = NULL, expires_at = NULL WHERE id = ? AND status = 'pending'"
      ).bind(reject[1]).run();
      if (!updated.meta || updated.meta.changes !== 1) return json({ error: "Order not found or no longer pending" }, 409, cors);
      return json({ id: reject[1], status: "rejected" }, 200, cors);
    }

    const approve = url.pathname.match(/^\/admin\/orders\/([0-9a-f-]+)\/approve$/i);
    if (approve && request.method === "POST") {
      const id = approve[1];
      const order = await env.DB.prepare(
        "SELECT id, status FROM orders WHERE id = ?"
      ).bind(id).first();
      if (!order) return json({ error: "Order not found" }, 404, cors);
      if (order.status !== "pending") return json({ error: "Only pending orders can be approved" }, 409, cors);

      // Do not approve an order unless the private APK release is actually available.
      try {
        await findPrivateApk(env);
      } catch (error) {
        return json({ error: error.message || "Private APK release is not ready." }, 503, cors);
      }

      const token = randomToken();
      const tokenHash = await sha256(token);
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      const updated = await env.DB.prepare(
        "UPDATE orders SET status = 'approved', token_hash = ?, expires_at = ? WHERE id = ? AND status = 'pending'"
      ).bind(tokenHash, expiresAt, id).run();
      if (!updated.meta || updated.meta.changes !== 1) {
        return json({ error: "Order changed; refresh and try again" }, 409, cors);
      }
      return json({
        id, status: "approved", expires_at: expiresAt,
        download_url: url.origin + "/download/" + token
      }, 200, cors);
    }
    return json({ error: "Not found" }, 404, cors);
  }

  const download = url.pathname.match(/^\/download\/([a-f0-9]{64})$/i);
  if (download && request.method === "GET") {
    const tokenHash = await sha256(download[1]);
    const order = await env.DB.prepare(
      "SELECT id, status, expires_at, used_at FROM orders WHERE token_hash = ?"
    ).bind(tokenHash).first();

    if (!order || order.status !== "approved" || order.used_at ||
        !order.expires_at || Date.parse(order.expires_at) <= Date.now()) {
      return new Response("This download link is invalid, expired, or already used.", {
        status: 410, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
      });
    }

    let asset;
    let apkResponse;
    try {
      asset = await findPrivateApk(env);
      apkResponse = await fetch(
        GITHUB_API + "/repos/" + encodeURIComponent(env.GITHUB_OWNER) + "/" +
        encodeURIComponent(env.GITHUB_REPO) + "/releases/assets/" + asset.id,
        { headers: githubHeaders(env, "application/octet-stream"), redirect: "follow" }
      );
      if (!apkResponse.ok || !apkResponse.body) {
        return new Response("The private APK could not be retrieved. Please contact the owner.", { status: 503 });
      }
    } catch {
      return new Response("The private APK service is temporarily unavailable.", { status: 503 });
    }

    const used = await env.DB.prepare(
      "UPDATE orders SET used_at = ? WHERE id = ? AND status = 'approved' AND used_at IS NULL AND expires_at > ?"
    ).bind(new Date().toISOString(), order.id, new Date().toISOString()).run();
    if (!used.meta || used.meta.changes !== 1) {
      await apkResponse.body.cancel();
      return new Response("This download link has already been used.", { status: 410 });
    }

    return new Response(apkResponse.body, {
      headers: {
        "content-type": "application/vnd.android.package-archive",
        "content-disposition": 'attachment; filename="AIRA-AI.apk"',
        "cache-control": "private, no-store, max-age=0",
        "x-content-type-options": "nosniff",
        "content-length": String(asset.size)
      }
    });
  }

  return json({ error: "Not found" }, 404, cors);
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch {
      return json({ error: "Internal server error" }, 500);
    }
  }
};
