"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor;

    // iOS detection
    if (/iPad|iPhone|iPod/.test(userAgent)) {
      window.location.href =
        "https://apps.apple.com/iq/app/%D9%86%D9%88%D9%86-%D8%A8%D8%B1%D8%A7%D9%86%D8%AF/id1580474195";
      return;
    }

    // Android detection
    if (/android/i.test(userAgent)) {
      window.location.href =
        "https://play.google.com/store/apps/details?id=com.dijlahstore.app&pcampaignid=web_share";
      return;
    }

    // For other devices, you can redirect to a default option or show a message
    // For now, redirecting to iOS App Store as fallback
    window.location.href =
      "https://apps.apple.com/iq/app/%D9%86%D9%88%D9%86-%D8%A8%D8%B1%D8%A7%D9%86%D8%AF/id1580474195";
  }, []);

  return (
    <div className="font-sans flex items-center justify-center min-h-screen p-8">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to app...</p>
      </div>
    </div>
  );
}
