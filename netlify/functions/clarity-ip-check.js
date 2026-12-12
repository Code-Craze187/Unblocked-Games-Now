const TARGET_ID = "1qx5kbf";

exports.handler = async (event) => {
  const cookieHeader = event.headers.cookie || "";
  const clckCookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("_clck="));

  if (!clckCookie) {
    return { statusCode: 204, body: "" };
  }

  let cookieValue;
  try {
    cookieValue = decodeURIComponent(clckCookie.slice("_clck=".length));
  } catch {
    return { statusCode: 204, body: "" };
  }

  // Clarity's cookie includes the visitor ID and other data.
  const visitorId = cookieValue.split(/[|^]/, 1)[0];

  if (visitorId === TARGET_ID) {
    const ip = event.headers["x-nf-client-connection-ip"] || "unavailable";

    console.log(JSON.stringify({
      event: "clarity-id-match",
      visitorId,
      ip,
      time: new Date().toISOString()
    }));
  }

  return { statusCode: 204, body: "" };
};
