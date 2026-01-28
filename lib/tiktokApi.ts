// lib/tiktokApi.ts

import { OAuthError } from "@/types/oauth";

/**
 * Simulate validating a music ID with TikTok Ads API
 */
export async function validateMusicId(musicId: string): Promise<void> {
  await delay(500);

  if (!musicId || musicId.startsWith("bad")) {
    throw {
      type: "UNKNOWN",
      message: "Invalid Music ID. Please check and try again.",
    } as OAuthError;
  }
}

/**
 * Simulate ad submission
 */
export async function submitAd(
  adData: any,
  accessToken: string
): Promise<void> {
  await delay(800);

  if (!accessToken) {
    throw {
      type: "TOKEN_EXPIRED",
      message: "Your TikTok session expired. Please reconnect.",
    } as OAuthError;
  }

  if (adData.campaignName === "fail") {
    throw {
      type: "UNKNOWN",
      message:
        "TikTok Ads API rejected this ad. Please review your inputs.",
    } as OAuthError;
  }
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
