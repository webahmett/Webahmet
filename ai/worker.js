const ALLOWED_ORIGINS = new Set([
  "https://webahmett.github.io",
  "http://localhost:8787",
  "http://127.0.0.1:8787"
]);

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const headers = {
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-WEBAHMET-TOKEN",
    "Access-Control-Max-Age": "86400"
  };
  if (ALLOWED_ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function json(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders(request),
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer"
    }
  });
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function readJson(request) {
  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > 12000) throw new Error("İstek çok büyük.");
  const raw = await request.text();
  if (raw.length > 12000) throw new Error("İstek çok büyük.");
  try { return JSON.parse(raw || "{}"); }
  catch { throw new Error("Geçersiz JSON isteği."); }
}

async function askGemini(message, env, history = []) {
  if (!env.GEMINI_API_KEY) throw new Error("Gemini API anahtarı Cloudflare Worker secret olarak eklenmemiş.");
  const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const safeHistory = (Array.isArray(history) ? history : []).slice(-10)
    .filter(item => item && (item.role === "user" || item.role === "assistant") && typeof item.text === "string")
    .map(item => ({ role: item.role, text: item.text.slice(0, 2000) }));
  const conversation = safeHistory.map(item =>
    (item.role === "user" ? "Kullanıcı" : "NOVA") + ": " + item.text
  ).join("\\n");
  const prompt = [
    "ZORUNLU DİL: Yalnızca Türkçe yanıt ver. Türkçe karakterleri doğru kullan.",
    "Sen NOVA adlı kişisel asistansın. Sakin, zeki, profesyonel ve doğal konuş. Gerektiğinde kısa yanıt ver.",
    "Önceki konuşma bağlamını dikkate al; kullanıcı aynı konuya devam ediyorsa tekrar baştan sorma.",
    "Gerçek cihazları, hesapları veya dış dünyayı kontrol ettiğini ancak ilgili entegrasyon gerçekten çalıştırılıp doğrulanmışsa söyle.",
    "Sağlık veya cihaz verisi uydurma. Sağlık konusunda tanı koyma.",
    "Kullanıcı mesaj taslağı isterse yalnızca taslak oluştur; gönderme.",
    "",
    conversation ? "Önceki konuşma:\\n" + conversation : "",
    "Kullanıcının güncel mesajı:",
    message
  ].filter(Boolean).join("\\n");

  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": env.GEMINI_API_KEY
    },
    body: JSON.stringify({ model, input: prompt, store: false })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data.error?.message || data.message || "Google Gemini isteği başarısız.";
    throw new Error(detail);
  }
  const output = data.output_text ||
    (Array.isArray(data.steps) ? data.steps.filter(step => step.type === "model_output")
      .flatMap(step => step.content || []).filter(part => part.type === "text")
      .map(part => part.text || "").join("\n") : "");
  if (!output) throw new Error("Gemini boş yanıt döndürdü.");
  return { reply: output, provider: "gemini", model: data.model || model };
}

async function smartThings(request, url, body, env) {
  if (!env.SMARTTHINGS_TOKEN) throw new Error("SmartThings erişim anahtarı henüz Worker secret olarak eklenmemiş.");
  const isStatus = url.pathname === "/api/smartthings/status";
  const deviceId = String(body.deviceId || "").trim();
  if (isStatus && !/^[a-f0-9-]{16,64}$/i.test(deviceId)) {
    return json(request, { error: "Geçersiz cihaz kimliği." }, 400);
  }
  const endpoint = isStatus
    ? "/v1/devices/" + encodeURIComponent(deviceId) + "/status"
    : "/v1/devices";
  const upstream = await fetch("https://api.smartthings.com" + endpoint, {
    headers: { "Authorization": "Bearer " + env.SMARTTHINGS_TOKEN, "Accept": "application/json" }
  });
  const result = await upstream.json().catch(() => ({}));
  if (!upstream.ok) return json(request, { error: result.message || "SmartThings isteği başarısız." }, upstream.status);
  return json(request, result);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (request.method === "GET" && url.pathname === "/api/health") {
      return json(request, {
        ok: true,
        service: "NOVA Cloud",
        model: env.GEMINI_MODEL || "gemini-3.5-flash-lite",
        providers: {
          gemini: Boolean(env.GEMINI_API_KEY),
          search: Boolean(env.BRAVE_SEARCH_API_KEY),
          smartthings: Boolean(env.SMARTTHINGS_TOKEN)
        }
      });
    }

    if (request.method !== "POST" || !url.pathname.startsWith("/api/")) {
      return json(request, { error: "API uç noktası bulunamadı." }, 404);
    }

    const supplied = request.headers.get("X-WEBAHMET-TOKEN") || "";
    if (!env.NOVA_ACCESS_CODE || !safeEqual(supplied, env.NOVA_ACCESS_CODE)) {
      return json(request, { error: "NOVA erişim kodu hatalı veya sunucuda tanımlı değil." }, 401);
    }

    try {
      const body = await readJson(request);

      if (url.pathname === "/api/smartthings/devices" || url.pathname === "/api/smartthings/status") {
        return await smartThings(request, url, body, env);
      }

      const message = String(body.message || "").trim();
      if (!message || message.length > 5000) {
        return json(request, { error: "Mesaj boş veya 5000 karakterden uzun." }, 400);
      }

      if (url.pathname === "/api/chat") {
        return json(request, await askGemini(message, env, body.history));
      }

      if (url.pathname === "/api/ask") {
        if (body.provider && body.provider !== "gemini") {
          return json(request, { error: "Bu bulut sürümünde yalnızca Gemini sağlayıcısı etkin." }, 400);
        }
        return json(request, await askGemini(message, env, body.history));
      }

      if (url.pathname === "/api/search") {
        if (!env.BRAVE_SEARCH_API_KEY) {
          return json(request, { error: "Web araması henüz etkin değil. İsteğe bağlı BRAVE_SEARCH_API_KEY secret gerekir." }, 503);
        }
        const searchUrl = "https://api.search.brave.com/res/v1/web/search?q=" + encodeURIComponent(message) + "&count=6";
        const upstream = await fetch(searchUrl, {
          headers: { "X-Subscription-Token": env.BRAVE_SEARCH_API_KEY, "Accept": "application/json" }
        });
        const data = await upstream.json().catch(() => ({}));
        if (!upstream.ok) return json(request, { error: data.message || "Web araması başarısız." }, upstream.status);
        const results = (data.web?.results || []).map(item => ({
          title: item.title, url: item.url, description: item.description
        }));
        return json(request, { results });
      }

      return json(request, { error: "API uç noktası bulunamadı." }, 404);
    } catch (error) {
      return json(request, { error: error?.message || "İşlem başarısız." }, 502);
    }
  }
};
