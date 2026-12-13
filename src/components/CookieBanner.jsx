"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("dedilove_cookie_consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleDecision = (choice) => {
    localStorage.setItem("dedilove_cookie_consent", choice);
    setVisible(false);
    window.dispatchEvent(new Event("cookieConsentUpdated"));
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de privacidad y cookies"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-white/95 p-5 shadow-xl backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-zinc-700 dark:text-zinc-300">
          <p className="font-semibold text-zinc-900 dark:text-white">
            Privacidad y almacenamiento técnico
          </p>
          <p className="mt-1 leading-relaxed">
            Usamos almacenamiento técnico esencial para tu sesión y seguridad, además de cookies opcionales para mejorar la experiencia. Consulta nuestra{" "}
            <Link href="/legal/cookies" className="underline hover:text-rose-600">
              Política de Cookies
            </Link>
            .
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => handleDecision("rejected")}
            className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => handleDecision("accepted")}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}