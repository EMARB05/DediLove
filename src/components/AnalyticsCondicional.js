"use client";

import { useState, useEffect } from "react";
import Script from "next/script";

export default function AnalyticsCondicional() {
  const [permitido, setPermitido] = useState(false);

  useEffect(() => {
    const revisarConsentimiento = () => {
      const consent = localStorage.getItem("dedilove_cookie_consent");
      setPermitido(consent === "accepted");
    };

    revisarConsentimiento();
    window.addEventListener("storage", revisarConsentimiento);
    window.addEventListener("cookieConsentUpdated", revisarConsentimiento);

    return () => {
      window.removeEventListener("storage", revisarConsentimiento);
      window.removeEventListener("cookieConsentUpdated", revisarConsentimiento);
    };
  }, []);

  if (!permitido) return null;

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-TU_CODIGO"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-S6513TY5BZ');
        `}
      </Script>
    </>
  );
}