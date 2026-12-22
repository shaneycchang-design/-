// 手機網頁 → 本函式（同網站）→ ntfy.sh
export default async (req) => {
  const topic = new URL(req.url).searchParams.get("topic") || "";
  if (req.method !== "POST" || !/^mvlog-[\w-]+$/.test(topic))
    return new Response("bad request", { status: 400 });
  const r = await fetch("https://ntfy.sh/" + topic, { method: "POST", body: await req.arrayBuffer() });
  return new Response(await r.text(), { status: r.status, headers: { "Content-Type": "application/json" } });
};
export const config = { path: "/relay" };
