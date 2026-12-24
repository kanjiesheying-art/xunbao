// Cloudflare Worker 计数后端（免费、无需自购服务器，全球可访问）
// 部署见 README 第六节。需要绑定一个 KV 命名空间，绑定变量名必须为 STORE。
export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return json({ error: "method not allowed" }, cors);

    let body;
    try { body = await req.json(); } catch (e) { return json({ error: "bad json" }, cors); }
    const { action, token, code } = body || {};
    if (action !== "scan" || !token || !code) return json({ error: "missing fields" }, cors);

    const ck = "code:" + code;          // 该码累计被发现次数
    const tk = "token:" + token;        // 该设备已扫过的码集合
    const tokenK = "tok:" + code + ":" + token; // 去重标记

    let count = parseInt((await env.STORE.get(ck)) || "0", 10);
    const already = await env.STORE.get(tokenK);
    let ordinal = count, added = false;

    if (!already) {
      count += 1;
      await env.STORE.put(ck, String(count));
      await env.STORE.put(tokenK, "1");
      added = true;
      ordinal = count;
    }
    const set = new Set(((await env.STORE.get(tk)) || "").split(",").filter(Boolean));
    if (added) { set.add(code); await env.STORE.put(tk, [...set].join(",")); }

    return json({ added, ordinal, distinct: set.size }, cors);
  }
};
function json(obj, headers) {
  return new Response(JSON.stringify(obj), { headers: Object.assign({ "Content-Type": "application/json" }, headers) });
}
