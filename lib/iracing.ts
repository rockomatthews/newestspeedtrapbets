import axios, { AxiosInstance } from "axios";

type TokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
};

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 60_000) {
    return cachedToken.token;
  }
  const clientId = process.env.IRACING_CLIENT_ID!;
  const clientSecret = process.env.IRACING_CLIENT_SECRET!;
  const audience = process.env.IRACING_AUDIENCE || "data-server";
  const tokenUrl = process.env.IRACING_TOKEN_URL || "https://oauth.iracing.com/oauth2/token";

  const body = new URLSearchParams({ grant_type: "client_credentials", audience });
  const resp = await axios.post<TokenResponse>(tokenUrl, body.toString(), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    auth: { username: clientId, password: clientSecret },
  });
  const token = resp.data.access_token;
  const expiresAt = now + (resp.data.expires_in - 60) * 1000;
  cachedToken = { token, expiresAt };
  return token;
}

export async function iracingGet(path: string, params?: Record<string, string | number | boolean | undefined>) {
  const base = process.env.IRACING_DATA_BASE || "https://members-ng.iracing.com";
  const token = await getAccessToken();
  const client: AxiosInstance = axios.create({
    baseURL: base,
    headers: { Authorization: `Bearer ${token}` },
  });

  // Many iRacing endpoints return { link: downloadUrl } and require a second GET
  const first = await client.get(path, { params });
  if (first.data && typeof first.data === "object" && (first.data as Record<string, unknown>).hasOwnProperty("link")) {
    const link = (first.data as { link: string }).link;
    const second = await axios.get(link);
    return second.data;
  }
  return first.data;
}
