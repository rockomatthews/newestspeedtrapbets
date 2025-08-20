import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export async function POST(req: NextRequest) {
  try {
    const { username, publicKey } = await req.json();
    if (!username || !publicKey) {
      return NextResponse.json({ error: "username and publicKey required" }, { status: 400 });
    }

    const sql = neon(process.env.DATABASE_URL!);
    await sql`CREATE TABLE IF NOT EXISTS users (
      id text PRIMARY KEY DEFAULT gen_random_uuid(),
      public_key text UNIQUE NOT NULL,
      username text UNIQUE NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    )`;

    const rows = (await sql`
      INSERT INTO users (public_key, username)
      VALUES (${publicKey}, ${username})
      ON CONFLICT (public_key)
      DO UPDATE SET username = EXCLUDED.username, updated_at = now()
      RETURNING id
    `) as { id: string }[];

    return NextResponse.json({ id: rows[0]?.id });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
