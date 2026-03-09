// lib/tmdb.ts
const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

if (!API_KEY) {
  console.warn("⚠️ Thiếu NEXT_PUBLIC_TMDB_API_KEY trong .env.local");
}

function normalizePath(input: string) {
  if (!input) return "/";
  let p = input.startsWith("/") ? input : `/${input}`;

  // Nếu developer vô tình truyền "/movie/popular&page=1" (có & nhưng không có ?),
  // ta chuyển ký tự & đầu tiên thành ? để thành "/movie/popular?page=1"
  if (p.includes("&") && !p.includes("?")) {
    p = p.replace("&", "?");
  }

  // Loại bỏ các ? hoặc & đúp bất thường ở đầu (thận trọng)
  p = p.replace(/\?{2,}/g, "?").replace(/\&{2,}/g, "&");

  return p;
}

export async function getTMDB(path: string) {
  if (!API_KEY) {
    throw new Error("❌ Thiếu NEXT_PUBLIC_TMDB_API_KEY trong .env.local");
  }

  const safePath = normalizePath(path);
  const joinChar = safePath.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${safePath}${joinChar}api_key=${API_KEY}&language=en-US`;

  console.log("🔗 getTMDB fetch URL:", url);

  let res;
  try {
    res = await fetch(url, { cache: "no-store" });
  } catch (err) {
    console.error("🌐 Network error while fetching TMDB:", err);
    throw new Error("TMDB network error");
  }

  if (!res.ok) {
    let bodyText = "";
    try {
      bodyText = await res.text();
    } catch {
      bodyText = "<could not read response body>";
    }

    console.error("🚨 TMDB fetch error:", res.status, res.statusText, bodyText, "— URL:", url);

    // Nếu endpoint thực sự không tồn tại hoặc id invalid, trả null để component xử lý
    if (res.status === 404 || bodyText.includes("Invalid id")) {
      return null;
    }

    if (res.status === 401 || bodyText.includes("Invalid API key")) {
      throw new Error("❌ TMDB API key không hợp lệ hoặc đã hết hạn");
    }

    throw new Error(`TMDB fetch error: ${res.status} ${res.statusText} — ${bodyText}`);
  }

  try {
    return await res.json();
  } catch (err) {
    console.error("❌ Lỗi parse JSON TMDB:", err);
    throw new Error("TMDB JSON parse error");
  }
}
