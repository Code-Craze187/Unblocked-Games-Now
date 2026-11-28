export default async (req, context) => {
  const url = new URL(req.url);
  const cid = url.searchParams.get("cid");
  if (cid) {
    console.log("BANNED_USER_IP:", context.ip, "CLARITY_ID:", cid, "UA:", req.headers.get("user-agent"));
  }
  return new Response("", { status: 204 });
};
