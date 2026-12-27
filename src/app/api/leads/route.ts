import { saveLead } from "@/lib/db";
import { leadSchema, toFieldErrors } from "@/lib/leads";

const MAX_BODY_BYTES = 20_000;

export async function POST(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return Response.json({ error: "Cross-site requests are not allowed." }, { status: 403 });
  }

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    return Response.json({ error: "That message is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden field that people never see. Bots fill it in, so accept and drop the entry.
  if (body && typeof body === "object" && "nickname" in body && body.nickname) {
    return Response.json({ ok: true }, { status: 201 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Check the highlighted fields.", fields: toFieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  try {
    const result = await saveLead(parsed.data);
    if (result === "rate_limited") {
      return Response.json(
        { error: "You've sent several requests already. We'll reply to those soon." },
        { status: 429 },
      );
    }
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Could not save lead", error instanceof Error ? error.message : error);
    return Response.json({ error: "We couldn't save your request." }, { status: 503 });
  }
}
