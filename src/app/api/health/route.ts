import { DatabaseNotConfiguredError, getPool } from "@/lib/db";

export async function GET() {
  try {
    await getPool().query("select 1 from leads limit 1");
    return Response.json({ database: "up" });
  } catch (error) {
    const database = error instanceof DatabaseNotConfiguredError ? "not_configured" : "down";
    return Response.json({ database }, { status: 503 });
  }
}
