// simple in-memory state used for poll-based communication
let lastWatered = null;

export async function GET(req) {
  // allow ESP32 to poll for commands or status
  const now = Date.now();
  // if lastWatered was within 1 minute, indicate watering
  const shouldWater = lastWatered && now - lastWatered < 60000;
  return new Response(JSON.stringify({ shouldWater }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(req) {
  // triggered by web dashboard click
  lastWatered = Date.now();

  // if an ESP32 url is configured, forward the request
  const espUrl = process.env.ESP32_URL;
  if (espUrl) {
    try {
      await fetch(espUrl, { method: "POST" });
    } catch (err) {
      console.error("failed to reach ESP32 at", espUrl, err);
    }
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
