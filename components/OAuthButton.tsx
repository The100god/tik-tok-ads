"use client";

import { useRouter } from "next/navigation";

export default function OAuthButton() {
  const router = useRouter();

  function handleMockOAuth() {
    // Simulate redirect from TikTok OAuth
    router.push("/oauth/callback?code=mock_success");
  }

  return (
    <button
      onClick={handleMockOAuth}
      className="bg-black text-white px-4 py-2 rounded"
    >
      Connect TikTok Ads Account
    </button>
  );
}

