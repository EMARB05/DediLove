"use client";

import DocumentoLegal from "@/components/DocumentoLegal";

export default function CookiesPage() {
  const reabrirBannerCookies = () => {
    localStorage.removeItem("dedilove_cookie_consent");
    window.location.reload();
  };

  return (
    <DocumentoLegal
      titulo="Política de Cookies y Almacenamiento Local"
      actualizado="13 de diciembre de 2026"
    >
      <p>
        <strong>DediLove</strong> utiliza cookies y tecnologías de almacenamiento
        local en el navegador (<code>localStorage</code>,{" "}
        <code>sessionStorage</code> e <code>IndexedDB</code>) para garantizar
        el funcionamiento correcto y seguro de la plataforma.
      </p>

      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Técnicas o estrictamente necesarias:</strong> permiten
          mantener tu sesión iniciada mediante Firebase Authentication,
          gestionar el estado técnico interno de la aplicación y recordar tu
          elección sobre este aviso de privacidad. Están exentas de
          consentimiento previo según el artículo 22.2 de la LSSI-CE.
        </li>
        <li>
          <strong>De pago (PayPal):</strong> cuando inicias una suscripción
          Premium, PayPal puede utilizar cookies técnicas estrictamente
          necesarias para procesar la transacción de forma segura y prevenir el
          fraude.
        </li>
        <li>
          <strong>Analíticas o opcionales:</strong> únicamente se activan si
          pulsas «Aceptar» en nuestro banner de consentimiento para ayudarnos a
          medir el rendimiento general de la web.
        </li>
      </ul>

      <p>
        Puedes modificar o retirar tu consentimiento en cualquier momento{" "}
        <button
          type="button"
          onClick={reabrirBannerCookies}
          className="font-medium text-rose-600 underline hover:text-rose-700"
        >
          volviendo a abrir el panel de configuración de cookies
        </button>
        , o bien eliminarlas directamente desde los ajustes de tu navegador. Ten
        en cuenta que bloquear el almacenamiento técnico impedirá iniciar sesión
        o guardar dedicatorias.
      </p>
    </DocumentoLegal>
  );
}