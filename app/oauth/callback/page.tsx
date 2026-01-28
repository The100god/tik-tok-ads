"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { OAuthError, OAuthToken } from "@/types/oauth";

export default function OAuthCallbackPage() {
  const params = useSearchParams();
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = params.get("code");
    const errorParam = params.get("error");

    if (errorParam) {
      setError("TikTok authorization was cancelled or denied.");
      return;
    }

    if (!code) {
      setError("Missing authorization code.");
      return;
    }

    exchangeCodeForToken(code)
      .then((token) => {
        localStorage.setItem("tiktok_token", JSON.stringify(token));
        router.push("/");
      })
      .catch((err: OAuthError) => {
        setError(err.message);
      });
  }, [params, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      {error ? (
        <div className="bg-red-100 text-red-700 p-4 rounded max-w-md">
          {error}
        </div>
      ) : (
        <p className="text-gray-600">
          Connecting your TikTok Ads account…
        </p>
      )}
    </div>
  );
}

/**
 * Mock OAuth token exchange
 */
async function exchangeCodeForToken(
  code: string
): Promise<OAuthToken> {
  await new Promise((r) => setTimeout(r, 800));

  if (code === "geo_blocked") {
    throw {
      type: "GEO_RESTRICTED",
      message:
        "TikTok Ads is not available in your region.",
    } as OAuthError;
  }

  if (code === "invalid") {
    throw {
      type: "INVALID_CLIENT",
      message:
        "Invalid app credentials. Please contact support.",
    } as OAuthError;
  }

  return {
    accessToken: "mock_tiktok_access_token",
    expiresIn: 3600,
  };
}
