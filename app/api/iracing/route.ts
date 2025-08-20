import { NextRequest, NextResponse } from "next/server";
import { iracingGet } from "@/lib/iracing";

export async function GET(req: NextRequest) {
  try {
    const apiKey = process.env.IRACING_CLIENT_ID;
    const apiSecret = process.env.IRACING_CLIENT_SECRET;
    if (!apiKey || !apiSecret) {
      return NextResponse.json({ error: "Missing iRacing credentials" }, { status: 500 });
    }

    const { searchParams } = new URL(req.url);
    const path = searchParams.get("path") || "/data/doc";
    const params: Record<string, string> = {};
    searchParams.forEach((v, k) => {
      if (k !== "path") params[k] = v;
    });
    const data = await iracingGet(path, params);
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
