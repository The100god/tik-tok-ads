const CLIENT_ID = process.env.NEXT_PUBLIC_TIKTOK_CLIENT_ID!;
const REDIRECT_URI = process.env.NEXT_PUBLIC_TIKTOK_REDIRECT_URI!;
const SCOPE = "ads.read ads.manage";

export function redirectToTikTokOAuth() {
  const url = `https://www.tiktok.com/v2/auth/authorize/?client_key=${CLIENT_ID}&response_type=code&scope=${SCOPE}&redirect_uri=${REDIRECT_URI}`;
  window.location.href = url;
}

export async function exchangeCodeForToken(code: string) {
  // real or mocked
  if (code === "invalid") {
    throw new Error("Invalid or expired authorization code.");
  }

  return {
    accessToken: "mock_access_token",
    expiresIn: 3600,
  };
}
