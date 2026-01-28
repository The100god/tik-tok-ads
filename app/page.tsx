"use client";

import { useEffect, useState } from "react";
import OAuthButton from "@/components/OAuthButton";
import AdForm from "@/components/AdForm";

export default function HomePage() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("tiktok_token");
    if (token) setConnected(true);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">
          TikTok Ads – Creative Flow
        </h1>

        {!connected ? (
          <OAuthButton />
        ) : (
          <>
            <div className="bg-green-100 text-green-700 p-3 rounded">
              TikTok Ads account connected
            </div>
            <AdForm />
          </>
        )}
      </div>
    </main>
  );
}
